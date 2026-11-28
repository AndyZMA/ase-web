import vertexSource from '../shaders/liquid.vert?raw';
import fragmentSource from '../shaders/liquid.frag?raw';
import { develop as develop2d } from './liquid2d';

const DURATION = 3800;
// Bound concurrent GPU contexts; excess prints use the existing CPU renderer.
let activeContexts = 0;
const MAX_CONTEXTS = 2;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Shader allocation failed');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(message || 'Shader compilation failed');
  }
  return shader;
}

export function develop(host: HTMLElement, img: HTMLImageElement): () => void {
  if (!img.naturalWidth || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  if (activeContexts >= MAX_CONTEXTS) return develop2d(host, img);
  const canvas = document.createElement('canvas');
  canvas.className = 'blood-bath';
  canvas.setAttribute('aria-hidden', 'true');
  const width = Math.max(1, host.clientWidth);
  const height = Math.max(1, host.clientHeight);
  const scale = Math.min(1.5, 640 / Math.max(width, height));
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return develop2d(host, img);
  activeContexts++;
  let raf = 0, stopped = false;
  let fallback = () => {};
  const shaders: WebGLShader[] = [];
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  function dispose() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    canvas.removeEventListener('webglcontextlost', onLost);
    gl!.deleteTexture(texture);
    gl!.deleteBuffer(buffer);
    gl!.deleteProgram(program);
    shaders.forEach(shader => gl!.deleteShader(shader));
    gl!.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
    activeContexts--;
  }
  function onLost(event: Event) {
    event.preventDefault();
    dispose();
    fallback = develop2d(host, img);
  }
  try {
    if (!program || !buffer || !texture) throw new Error('GPU allocation failed');
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertexSource));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
    shaders.forEach(shader => gl.attachShader(program, shader));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Link failed');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    if (gl.getError() !== gl.NO_ERROR) throw new Error('Texture upload failed');
    gl.uniform1i(gl.getUniformLocation(program, 'uPhoto'), 0);
    gl.uniform1f(gl.getUniformLocation(program, 'uAspect'), width / height);
    const progress = gl.getUniformLocation(program, 'uProgress');
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(progress, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    host.append(canvas);
    canvas.addEventListener('webglcontextlost', onLost);
    let start: number | undefined;
    function frame(now: number) {
      if (stopped) return;
      start ??= now;
      const p = Math.min(1, (now - start) / DURATION);
      gl!.uniform1f(progress, p);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
      if (p < 1) raf = requestAnimationFrame(frame); else dispose();
    }
    raf = requestAnimationFrame(frame);
  } catch {
    dispose();
    fallback = develop2d(host, img);
  }
  return () => { dispose(); fallback(); };
}
