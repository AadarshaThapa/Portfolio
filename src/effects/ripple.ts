import type { GPU } from "./gpu";
import type { Point, Scene } from "./renderer";

const count = 9;

// Each sample is a damped wave packet. Only displaced pixels cover the native
// image, so typography and fine details stay sharp outside the moving front.
const refraction = `
in vec2 uv;
out vec4 outputColor;
uniform sampler2D photo;
uniform vec2 size;
uniform vec2 cover;
uniform vec4 waves[${count}];
void main() {
  vec2 offset = vec2(0.0);
  float strength = 0.;
  for (int i = 0; i < ${count}; i++) {
    vec4 wave = waves[i];
    if (wave.w <= 0.) continue;
    vec2 q = uv * size - wave.xy;
    float d = length(q);
    float r = d - 159. * wave.z;
    if (abs(r) > 92.) continue;
    float envelope = exp(-r * r * 0.00065) * wave.w;
    float slope = sin(r * 0.145) * envelope;
    offset += q / max(1., d) * slope;
    strength += envelope;
  }
  vec2 coord = (uv - 0.5 + offset * 9. / size) * cover + 0.5;
  vec4 pixel = texture(photo, coord);
  pixel.rgb += dot(offset, vec2(0.035, -0.047));
  float alpha = pixel.a * smoothstep(0.0, 0.085, strength);
  outputColor = vec4(pixel.rgb * alpha, alpha);
}`;

export function ripple(gpu: GPU, canvas: HTMLCanvasElement, src: string, wake: () => void): Scene {
  const { gl } = gpu;
  const shader = gpu.program(refraction);
  const texture = gpu.texture();
  // Reuse the active next/image's decoded responsive source. Fetch the original
  // only when the effect is mounted without an associated preview.
  const preview = canvas.parentElement?.querySelector<HTMLImageElement>('img[data-active="true"]');
  const image = preview ?? new Image();
  const waves = new Float32Array(count * 4);
  let width: number, height: number;
  let cursor = 0,
    delay = 0,
    ready = false;
  let sample: Point | undefined;

  function upload() {
    if (!image.naturalWidth || gl.isContextLost()) return;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    ready = true;
    wake();
  }
  image.addEventListener("load", upload);
  if (!preview) image.src = src;
  if (image.complete) upload();
  gpu.own(() => {
    image.removeEventListener("load", upload);
    gl.deleteTexture(texture);
  });

  return {
    resize(w, h) {
      width = w;
      height = h;
      waves.fill(0);
      sample = undefined;
    },
    stir(point, from, pressed) {
      const distance = sample ? Math.hypot(point.x - sample.x, point.y - sample.y) : Infinity;
      if (!pressed && (delay > 0 || distance < 10)) return;
      sample = point;
      const speed = Math.hypot(point.x - from.x, point.y - from.y);
      waves.set([point.x, point.y, 0, pressed ? 1.5 : Math.min(1.1, 0.72 + speed / 90)], cursor);
      cursor = (cursor + 4) % waves.length;
      delay = 0.074;
    },
    frame(dt) {
      if (!ready) return false;
      delay -= dt;
      let active = false;
      for (let i = 0; i < waves.length; i += 4) {
        if (waves[i + 3] <= 0) continue;
        waves[i + 2] += dt;
        waves[i + 3] *= Math.exp(-3.25 * dt);
        if (waves[i + 2] > 1.36) waves[i + 3] = 0;
        else active = true;
      }
      if (!active) {
        sample = undefined;
        gpu.clear();
        return false;
      }
      const ratio = width / height / (image.naturalWidth / image.naturalHeight);
      shader.use();
      shader.sample("photo", texture);
      gl.uniform2f(shader.uniform("size"), width, height);
      gl.uniform2f(shader.uniform("cover"), Math.min(ratio, 1), Math.min(1 / ratio, 1));
      gl.uniform4fv(shader.uniform("waves[0]"), waves);
      shader.draw();
      return true;
    },
  };
}
