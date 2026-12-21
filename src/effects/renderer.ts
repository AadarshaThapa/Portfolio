import { gsap } from "gsap";
import { GPU } from "./gpu";
import { ink } from "./ink";
import { champagne } from "./champagne";
import { ripple } from "./ripple";

export type Effect = "ink" | "champagne" | "ripple";
export type Point = { x: number; y: number };

// Coordinates are CSS pixels, measured from the bottom left.
export type Scene = {
  resize: (width: number, height: number) => void;
  stir: (point: Point, previous: Point, pressed: boolean) => void;
  frame: (seconds: number) => boolean;
};

export function attach(canvas: HTMLCanvasElement, kind: Effect, src?: string) {
  const host = canvas.parentElement;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: "low-power",
  });
  if (!host || !gl) return;
  gsap.ticker.lagSmoothing(0);

  let gpu: GPU | undefined;
  let scene: Scene | undefined;
  let visible = false;
  let running = false;
  let lastFrame = 0;
  let previous: Point | undefined;
  let lastMove = 0;

  function stop() {
    gsap.ticker.remove(tick);
    running = false;
  }
  function tick(time: number) {
    if (!scene) return stop();
    const elapsed = time - lastFrame;
    if (elapsed < 1 / 75) return;
    lastFrame = time;
    if (!scene.frame(Math.min(elapsed, 0.1))) stop();
  }
  function wake() {
    if (!scene || running || !visible || document.hidden) return;
    running = true;
    lastFrame = gsap.ticker.time - 1 / 60;
    gsap.ticker.add(tick);
  }
  function visibility() {
    if (visible && !document.hidden) wake();
    else {
      previous = undefined;
      stop();
    }
  }
  function release() {
    stop();
    gpu?.dispose();
    gpu = undefined;
    scene = undefined;
  }
  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height || !scene) return;
    // The pigment field is soft and only 624 cells across. Capping the final
    // pass at ~1.1 MP saves fill rate on wide displays without scaling text.
    const fillLimit = kind === "ink" ? Math.sqrt(1_100_000 / (width * height)) : 1.5;
    const ratio = Math.min(window.devicePixelRatio, 1.5, fillLimit, 1920 / Math.max(width, height));
    const w = Math.round(width * ratio),
      h = Math.round(height * ratio);
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    try {
      scene.resize(width, height);
      wake();
    } catch {
      release();
    }
  }
  function start() {
    if (!gl || gl.isContextLost()) return;
    gpu = new GPU(gl);
    try {
      scene =
        kind === "ink" ? ink(gpu) : kind === "champagne" ? champagne(gpu) : ripple(gpu, canvas, src!, wake);
      canvas.width = 1;
      resize();
    } catch {
      release();
    }
  }
  function lost(event: Event) {
    event.preventDefault();
    release();
  }
  function stir(event: PointerEvent) {
    if (!scene || !visible || !event.isPrimary) return;
    if (kind !== "ripple" && (event.target as Element).closest("a, button")) {
      previous = undefined;
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const point = {
      x: ((event.clientX - rect.left) * canvas.clientWidth) / rect.width,
      y: ((rect.bottom - event.clientY) * canvas.clientHeight) / rect.height,
    };
    const click = event.type === "pointerdown";
    const from = !click && event.timeStamp - lastMove < 120 ? previous : undefined;
    scene.stir(point, from ?? point, click);
    lastMove = event.timeStamp;
    previous = point;
    wake();
  }
  const leave = () => {
    previous = undefined;
  };
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visibility();
  });
  const size = new ResizeObserver(resize);
  inView.observe(canvas);
  size.observe(canvas);
  document.addEventListener("visibilitychange", visibility);
  host.addEventListener("pointermove", stir, { passive: true });
  host.addEventListener("pointerdown", stir, { passive: true });
  host.addEventListener("pointerleave", leave);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", start);
  start();
  return () => {
    release();
    size.disconnect();
    inView.disconnect();
    document.removeEventListener("visibilitychange", visibility);
    host.removeEventListener("pointermove", stir);
    host.removeEventListener("pointerdown", stir);
    host.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", start);
  };
}
