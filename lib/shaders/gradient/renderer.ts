/**
 * Raw-WebGL renderer adapter for the `gradient` shader.
 *
 * This is the reference implementation of `CreateShaderRenderer`. It draws a
 * full-screen quad and uploads the tuned uniforms each time `setValues` runs.
 * Other shaders may implement this with OGL, react-three, regl, etc.; the
 * canvas component only depends on the `ShaderRenderer` interface.
 */

import type {
  CreateShaderRenderer,
  ShaderRenderer,
  ShaderValues,
} from "../types";

import { hexToRgb01 } from "../color";
import { FRAGMENT_SOURCE } from "./shader.glsl";

const VERTEX_SOURCE = /* glsl */ `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${log}`);
  }
  return shader;
}

export const createGradientRenderer: CreateShaderRenderer = (
  canvas: HTMLCanvasElement,
  initialValues: ShaderValues,
): ShaderRenderer => {
  const gl = canvas.getContext("webgl");
  if (!gl) throw new Error("WebGL is not supported in this environment.");

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SOURCE));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SOURCE));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link error: ${gl.getProgramInfoLog(program)}`);
  }
  gl.useProgram(program);

  // Full-screen quad (two triangles).
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPosition = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(aPosition);
  gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    resolution: gl.getUniformLocation(program, "u_resolution"),
    time: gl.getUniformLocation(program, "u_time"),
    colorA: gl.getUniformLocation(program, "u_colorA"),
    colorB: gl.getUniformLocation(program, "u_colorB"),
    speed: gl.getUniformLocation(program, "u_speed"),
    angle: gl.getUniformLocation(program, "u_angle"),
  };

  let width = canvas.width;
  let height = canvas.height;
  let values = initialValues;

  function uploadValues() {
    const a = hexToRgb01(values.u_colorA as string);
    const b = hexToRgb01(values.u_colorB as string);
    gl!.uniform3f(uniforms.colorA, a[0], a[1], a[2]);
    gl!.uniform3f(uniforms.colorB, b[0], b[1], b[2]);
    gl!.uniform1f(uniforms.speed, values.u_speed as number);
    gl!.uniform1f(uniforms.angle, values.u_angle as number);
  }

  uploadValues();

  return {
    setValues(next) {
      values = next;
      uploadValues();
    },
    resize(w, h) {
      width = w;
      height = h;
      gl!.viewport(0, 0, w, h);
      gl!.uniform2f(uniforms.resolution, w, h);
    },
    frame(time) {
      gl!.uniform1f(uniforms.time, time);
      gl!.uniform2f(uniforms.resolution, width, height);
      gl!.drawArrays(gl!.TRIANGLES, 0, 6);
    },
    dispose() {
      gl!.deleteBuffer(buffer);
      gl!.deleteProgram(program);
    },
  };
};
