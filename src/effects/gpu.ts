type GL = WebGL2RenderingContext;

// One oversized triangle covers the target without a diagonal seam.
const screen = `
out vec2 uv;
void main() {
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`;

type Target = {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
  width: number;
  height: number;
  dispose: () => void;
};

export class GPU {
  private resources = new Set<() => void>();
  constructor(readonly gl: GL) {
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
  }

  own(cleanup: () => void) {
    this.resources.add(cleanup);
    return () => {
      if (this.resources.delete(cleanup)) cleanup();
    };
  }

  clear() {
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }

  dispose() {
    this.gl.useProgram(null);
    this.clear();
    for (const cleanup of this.resources) cleanup();
    this.resources.clear();
  }

  program(fragment: string, vertex = screen) {
    const { gl } = this;
    const program = gl.createProgram();
    this.own(() => gl.deleteProgram(program));
    const attach = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("WebGL shader unavailable");
      gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    };
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? "Could not link effect");
    }

    const locations = new Map<string, WebGLUniformLocation>();
    const uniform = (key: string) => {
      const location = locations.get(key) ?? gl.getUniformLocation(program, key);
      if (location) locations.set(key, location);
      return location;
    };

    return {
      use: () => gl.useProgram(program),
      uniform,
      sample(key: string, texture: WebGLTexture, unit = 0) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(uniform(key), unit);
      },
      draw(target?: Target) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target?.framebuffer ?? null);
        gl.viewport(0, 0, target?.width ?? gl.drawingBufferWidth, target?.height ?? gl.drawingBufferHeight);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  }

  texture() {
    const { gl } = this;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
  }

  target(width: number, height: number, channels: 1 | 2): Target {
    const { gl } = this;
    const texture = this.texture();
    const framebuffer = gl.createFramebuffer();
    const dispose = this.own(() => {
      gl.deleteFramebuffer(framebuffer);
      gl.deleteTexture(texture);
    });
    gl.texStorage2D(gl.TEXTURE_2D, 1, channels === 1 ? gl.R16F : gl.RG16F, width, height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error("Floating point framebuffer unavailable");
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { texture, framebuffer, width, height, dispose };
  }

  pair(width: number, height: number, channels: 1 | 2) {
    let read = this.target(width, height, channels);
    let write = this.target(width, height, channels);
    return {
      get texture() {
        return read.texture;
      },
      get destination() {
        return write;
      },
      swap() {
        [read, write] = [write, read];
      },
      dispose() {
        read.dispose();
        write.dispose();
      },
    };
  }
}
