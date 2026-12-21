import type { GPU } from "./gpu";
import type { Point, Scene } from "./renderer";

const vertex = `
layout(location=0) in vec4 point;
uniform vec2 size;
uniform float ratio;
out float opacity;
void main() {
  gl_Position = vec4(point.xy / size * 2.0 - 1.0, 0., 1.);
  gl_PointSize = point.z * ratio;
  opacity = point.w;
}`;

const fragment = `
in float opacity;
out vec4 outputColor;
void main() {
  float d = 2.0 * length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.08, 1.0, d)) * opacity;
  outputColor = vec4(vec3(1.0, 0.86, 0.62) * a, a);
}`;

type Particle = Point & {
  dx: number;
  dy: number;
  size: number;
  phase: number;
  life: number;
};

export function champagne(gpu: GPU): Scene {
  const { gl } = gpu;
  const shader = gpu.program(fragment, vertex);
  const buffer = gl.createBuffer();
  const vao = gl.createVertexArray();
  gpu.own(() => {
    gl.bindVertexArray(null);
    gl.deleteVertexArray(vao);
    gl.deleteBuffer(buffer);
  });

  const max = 650;
  const data = new Float32Array(4 * max);
  const particles: Particle[] = [];
  let width: number,
    height: number,
    time = 0;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  function spawn(x: number, y: number, speed: number) {
    const phase = Math.random() * Math.PI * 2;
    particles.push({
      x,
      y,
      phase,
      size: 2 + Math.random() * 6,
      dx: Math.cos(phase) * speed,
      dy: Math.sin(phase) * speed,
      life: speed > 0 ? 0.6 + Math.random() : Infinity,
    });
  }

  return {
    resize(w, h) {
      width = w;
      height = h;
      particles.length = 0;
      const density = Math.min(max / 2, (w * h) / 5300);
      for (let i = 0; i < density; i++) spawn(Math.random() * w, Math.random() * h, 0);
    },
    stir({ x, y }, from, pressed) {
      for (const p of particles) {
        const dx = p.x - x,
          dy = p.y - y;
        const force = Math.exp(-(dx * dx + dy * dy) / 7500) * (pressed ? 4 : 0.13);
        p.dx += (dx + x - from.x) * force;
        p.dy += (dy + y - from.y) * force;
      }
      const count = pressed ? 65 : Math.min(4, Math.hypot(x - from.x, y - from.y) / 18);
      for (let i = 0; i < count && particles.length < max; i++) {
        spawn(x, y, (pressed ? 390 : 112) * (0.15 + Math.random()));
      }
    },
    frame(dt) {
      time += dt;
      let n = 0;
      const drag = Math.exp(-1.8 * dt);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.dx *= drag;
        p.dy *= drag;
        p.x = (p.x + dt * (p.dx + 4 * Math.sin(p.phase + time)) + width) % width;
        p.y = (p.y + dt * (p.dy + p.size * 1.65) + height) % height;
        const light = Math.sin(p.phase + time * 1.9);
        const alpha = Number.isFinite(p.life) ? Math.min(p.life, 0.86) : 0.28 + 0.21 * light;
        data[n++] = p.x;
        data[n++] = p.y;
        data[n++] = p.size;
        data[n++] = alpha;
      }
      gpu.clear();
      shader.use();
      gl.uniform2f(shader.uniform("size"), width, height);
      gl.uniform1f(shader.uniform("ratio"), gl.drawingBufferWidth / width);
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n);
      gl.drawArrays(gl.POINTS, 0, n / 4);
      return true;
    },
  };
}
