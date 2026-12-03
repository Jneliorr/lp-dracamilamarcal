import { useEffect, useRef } from 'react';

const vertexSource = `
  attribute vec2 point;
  void main() { gl_Position = vec4(point, 0.0, 1.0); }
`;

const fragmentSource = `
  precision mediump float;
  uniform vec2 resolution;
  uniform float time;

  float halo(vec2 point, vec2 center, vec2 scale) {
    vec2 distanceFromCenter = (point - center) * scale;
    return exp(-dot(distanceFromCenter, distanceFromCenter));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    float t = time * 0.14;
    vec3 paper = vec3(0.977, 0.960, 0.937);
    vec3 clay = vec3(0.819, 0.688, 0.596);
    vec3 rose = vec3(0.893, 0.791, 0.770);
    vec3 amber = vec3(0.943, 0.873, 0.776);
    float left = halo(uv, vec2(0.02, 0.28 + 0.12 * sin(t)), vec2(2.8, 1.6));
    float right = halo(uv, vec2(0.74 + 0.08 * cos(t), 0.46), vec2(2.5, 1.7));
    float top = halo(uv, vec2(0.62, 1.0 + 0.10 * sin(t)), vec2(3.4, 2.4));
    vec3 color = mix(paper, clay, 0.39 * right);
    color = mix(color, rose, 0.30 * left);
    color = mix(color, amber, 0.53 * top);
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor = vec4(color + (grain - 0.5) * 0.031, 1.0);
  }
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function HeroLight() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (vertex && fragment) {
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
    }
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.useProgram(program);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'resolution');
    const time = gl.getUniformLocation(program, 'time');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    let frame = 0;
    let onScreen = true;
    let contextLost = false;

    function draw(now) {
      if (contextLost) return;
      gl.uniform1f(time, reducedMotion.matches ? 0 : (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (onScreen && !reducedMotion.matches) frame = requestAnimationFrame(draw);
    }

    function resume() {
      cancelAnimationFrame(frame);
      draw(performance.now());
    }

    function resize() {
      const scale = Math.min(window.devicePixelRatio, 1.25, 1440 / canvas.clientWidth);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      resume();
    }

    function showFallback() {
      contextLost = true;
      cancelAnimationFrame(frame);
      canvas.style.opacity = '0';
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      resume();
    });
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    reducedMotion.addEventListener('change', resume);
    canvas.addEventListener('webglcontextlost', showFallback);
    resize();
    canvas.style.opacity = '1';

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener('change', resume);
      canvas.removeEventListener('webglcontextlost', showFallback);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-light" aria-hidden="true" />;
}
