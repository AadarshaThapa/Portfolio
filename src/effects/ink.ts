import type { GPU } from "./gpu";
import type { Point, Scene } from "./renderer";

const field = `
in vec2 uv;
out vec2 result;
uniform sampler2D flow;
uniform vec2 size;
uniform float dt;
uniform vec4 stroke;
uniform vec2 impulse;
uniform float radius;

// Project a fragment onto the entire pointer segment, including fast swipes.
vec2 relative(vec2 p) {
  vec2 delta = stroke.zw - stroke.xy;
  float t = clamp(dot(p - stroke.xy, delta) / max(0.001, dot(delta, delta)), 0., 1.);
  return p - (stroke.xy + delta * t);
}
vec2 backtrace() {
  vec2 velocity = texture(flow, uv).xy;
  vec2 middle = uv - velocity * (0.5 * dt) / size;
  return uv - texture(flow, middle).xy * dt / size;
}
`;

const advection =
  field +
  `
void main() {
  vec2 velocity = texture(flow, backtrace()).xy * exp(-dt * 0.78);
  if (radius > 0.) {
    vec2 p = relative(uv * size) / (radius * 1.24);
    float weight = exp(-dot(p, p) * 0.8);
    vec2 spin = vec2(p.y, -p.x) * length(impulse) * 0.56;
    velocity += (impulse + spin) * weight;
  }
  result = clamp(velocity, vec2(-540.), vec2(540.));
}`;

const differences =
  field +
  `
void main() {
  vec2 dx = textureOffset(flow, uv, ivec2(1,0)).xy -
            textureOffset(flow, uv, ivec2(-1,0)).xy;
  vec2 dy = textureOffset(flow, uv, ivec2(0,1)).xy -
            textureOffset(flow, uv, ivec2(0,-1)).xy;
  result = vec2(dx.x + dy.y, dx.y - dy.x) * 0.5;
}`;

const poisson = `
in vec2 uv;
out float pressure;
uniform sampler2D divergence;
uniform sampler2D p;
uniform float decay;
void main() {
  float sum = textureOffset(p, uv, ivec2(1,0)).x + textureOffset(p, uv, ivec2(-1,0)).x
            + textureOffset(p, uv, ivec2(0,1)).x + textureOffset(p, uv, ivec2(0,-1)).x;
  pressure = (sum * decay - texture(divergence, uv).x) * 0.25;
}`;

const projection =
  field +
  `
uniform sampler2D p;
uniform sampler2D curl;
void main() {
  vec2 gradient = 0.5 * vec2(
    textureOffset(p, uv, ivec2(1,0)).x - textureOffset(p, uv, ivec2(-1,0)).x,
    textureOffset(p, uv, ivec2(0,1)).x - textureOffset(p, uv, ivec2(0,-1)).x);
  vec2 spin = vec2(
    abs(textureOffset(curl, uv, ivec2(0,1)).y) - abs(textureOffset(curl, uv, ivec2(0,-1)).y),
    abs(textureOffset(curl, uv, ivec2(-1,0)).y) - abs(textureOffset(curl, uv, ivec2(1,0)).y));
  spin *= texture(curl, uv).y / (length(spin) + 0.02);
  result = texture(flow, uv).xy - gradient + spin * (dt * 4.5);
}`;

const pigment =
  field +
  `
uniform sampler2D dye;
uniform vec4 bloom;
uniform float life;
uniform float density;
uniform float phase;
void main() {
  // A fresh drop expands through its own pigment. Slow the current briefly
  // at impact so a fast flick cannot sweep the entire drop away in one step.
  vec2 offset = (uv * size - bloom.xy) / bloom.z;
  float dilution = exp(-dot(offset, offset));
  vec2 q = mix(backtrace(), uv, dilution * clamp(0.27 * bloom.w, 0., 0.92));
  q -= offset * bloom.z / size * dilution * (1. - exp(-bloom.w * dt));
  vec2 color = texture(dye, q).xy;
  color.y = max(-8. * color.x, color.y - dt * color.x);
  color *= 1.0 - smoothstep(0., 0.75, -color.y) * dt * 0.26;

  if (radius > 0.) {
    vec2 p = relative(uv * size) / radius;
    float angle = atan(p.y, p.x) + phase;
    float edge = 1.0 + 0.18 * sin(3. * angle) + 0.12 * cos(5. * angle + phase)
                      + 0.07 * sin(8. * angle);
    float d = length(p) / edge;
    float drop = density * (1.0 - smoothstep(0.29, 1.15, d));
    color = vec2(drop, drop * life) + color * (1.0 - drop);
  }
  result = color;
}`;

const composite = `
in vec2 uv;
out vec4 outputColor;
uniform sampler2D dye;
void main() {
  vec2 ink = texture(dye, uv).xy;
  float life = ink.y / max(0.0001, ink.x);
  float opacity = smoothstep(0.14, 1.67, life) * 0.974 + smoothstep(-8., -3., life) * 0.026;
  float alpha = smoothstep(0.005, 0.96, ink.x) * opacity;
  outputColor = vec4(vec3(0.074, 0.074, 0.083) * alpha, alpha);
}`;

function buffers(gpu: GPU, width: number, height: number) {
  const length = Math.max(width, height);
  const scale = Math.min(0.24, 208 / length);
  const w = Math.max(2, Math.round(width * scale)),
    h = Math.max(2, Math.round(height * scale));
  const flow = gpu.pair(w, h, 2);
  const pressure = gpu.pair(w, h, 1);
  const derivatives = gpu.target(w, h, 2);
  const dye = gpu.pair(w * 3, h * 3, 2);
  return {
    flow,
    pressure,
    derivatives,
    dye,
    dispose() {
      flow.dispose();
      pressure.dispose();
      derivatives.dispose();
      dye.dispose();
    },
  };
}

type Drop = { start: Point; end: Point; radius: number; life: number; density: number; force: Point };

export function ink(gpu: GPU): Scene {
  const { gl } = gpu;
  if (!gl.getExtension("EXT_color_buffer_float")) throw new Error("Ink unavailable");
  const advect = gpu.program(advection);
  const derive = gpu.program(differences);
  const solve = gpu.program(poisson);
  const project = gpu.program(projection);
  const transport = gpu.program(pigment);
  const finish = gpu.program(composite);
  let fields: ReturnType<typeof buffers>;
  let width: number, height: number;
  let drop: Drop | undefined;
  let center: Point;
  let radius = 0,
    rate = 0,
    phase = 0,
    idle = 0;

  function burst(at: Point, kind: "load" | "click" | "idle") {
    center = at;
    const small = kind === "idle",
      first = kind === "load";
    const phone = width < 600;
    const scale = Math.min(1.2, Math.max(0.78, height / 936)) * (first && phone ? 0.75 : 1);
    const r = (small ? 29 : first ? 38 : 56) * scale;
    radius = (small ? 128 : first ? 220 : 372) * scale;
    rate = small ? 2.85 : first ? 3.05 : 4.95;
    phase = first ? (phone ? 0.94 : 2.54) : Math.random() * Math.PI * 2;
    drop = {
      start: at,
      end: at,
      radius: r,
      life: small ? 2.4 : first ? 3.8 : 3.15,
      // Keep automatic drops translucent. Pointer input still uses full-strength ink.
      density: kind === "click" ? 1 : phone ? 0.26 : 0.32,
      force: { x: -18 * Math.sin(phase), y: 14 * Math.cos(phase) },
    };
    idle = first ? 4.45 : small ? 2.15 : 2.75;
  }

  function stroke(shader: typeof advect, dt: number) {
    gl.uniform2f(shader.uniform("size"), width, height);
    gl.uniform1f(shader.uniform("dt"), dt);
    gl.uniform1f(shader.uniform("radius"), drop?.radius ?? 0);
    if (drop) {
      const { start, end, force } = drop;
      gl.uniform4f(shader.uniform("stroke"), start.x, start.y, end.x, end.y);
      gl.uniform2f(shader.uniform("impulse"), force.x, force.y);
    }
  }

  return {
    resize(w, h) {
      width = w;
      height = h;
      fields?.dispose();
      fields = buffers(gpu, width, height);
      burst({ x: width * 0.65, y: height * (width < 1100 ? 0.63 : 0.55) }, "load");
    },
    stir(end, previous, click) {
      idle = 2.75;
      if (click) return burst(end, "click");
      if (drop && drop.life > 2.5) return;
      const start = drop?.start ?? previous;
      const dx = end.x - start.x,
        dy = end.y - start.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.5) return;
      const factor = Math.min(3.55, 115 / distance);
      drop = {
        start,
        end,
        radius: 28 + Math.min(distance, 35) * 0.58,
        life: 2.15,
        density: 1,
        force: { x: dx * factor, y: dy * factor },
      };
    },
    frame(dt) {
      const { flow, pressure, derivatives, dye } = fields;
      if ((idle -= dt) <= 0) {
        burst({ x: width * (0.27 + 0.46 * Math.random()), y: height * (0.35 + 0.3 * Math.random()) }, "idle");
      }
      advect.use();
      stroke(advect, dt);
      advect.sample("flow", flow.texture);
      advect.draw(flow.destination);
      flow.swap();

      derive.use();
      derive.sample("flow", flow.texture);
      derive.draw(derivatives);

      solve.use();
      solve.sample("divergence", derivatives.texture, 1);
      for (let i = 0; i < 8; i++) {
        solve.sample("p", pressure.texture);
        gl.uniform1f(solve.uniform("decay"), i === 0 ? 0.74 : 1);
        solve.draw(pressure.destination);
        pressure.swap();
      }

      project.use();
      project.sample("flow", flow.texture);
      project.sample("p", pressure.texture, 1);
      project.sample("curl", derivatives.texture, 2);
      gl.uniform1f(project.uniform("dt"), dt);
      project.draw(flow.destination);
      flow.swap();

      transport.use();
      stroke(transport, dt);
      transport.sample("flow", flow.texture);
      transport.sample("dye", dye.texture, 1);
      gl.uniform1f(transport.uniform("life"), drop?.life ?? 0);
      gl.uniform1f(transport.uniform("density"), drop?.density ?? 0);
      gl.uniform1f(transport.uniform("phase"), phase);
      gl.uniform4f(transport.uniform("bloom"), center.x, center.y, radius, rate);
      transport.draw(dye.destination);
      dye.swap();
      rate *= Math.exp(-2.5 * dt);
      drop = undefined;

      finish.use();
      finish.sample("dye", dye.texture);
      finish.draw();
      return true;
    },
  };
}
