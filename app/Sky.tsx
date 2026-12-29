"use client";

import { useEffect, useRef } from "react";

const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID == 1 ? 2.0 : 0.0, gl_VertexID == 2 ? 2.0 : 0.0);
  gl_Position = vec4(2.0 * uv - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
uniform float time;
out vec4 color;
void main() {
  float t = time * 0.23;
  float x = uv.x + 0.06 * sin(uv.y * 6.0 + t);
  float y = uv.y + 0.12 * sin(5.0 * x - t) + 0.06 * cos(9.0 * x + t);
  float mist = 0.5 + 0.5 * sin(12.0 * y + 2.0 * cos(6.0 * x + t));
  vec3 tint = mix(vec3(0.15, 0.32, 0.94), vec3(0.77, 0.26, 0.62),
                  0.5 + 0.5 * sin(5.0 * x + t));
  float fade = smoothstep(0.0, 0.38, uv.y) * (1.0 - smoothstep(0.6, 1.0, uv.y));
  color = vec4(tint * (0.035 + mist * 0.12) * fade, 1.0);
}`;

export default function Sky() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const gl = layer.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) {
        gl.deleteProgram(program);
        return;
      }
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const time = gl.getUniformLocation(program, "time");
    let frame = 0;
    let last = -Infinity;
    let visible = false;

    function draw(now: number) {
      if (now - last >= 1000 / 30) {
        gl!.uniform1f(time, now / 1000);
        gl!.drawArrays(gl!.TRIANGLES, 0, 3);
        last = now;
      }
      frame = requestAnimationFrame(draw);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(layer);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={canvas} width={640} height={320} aria-hidden="true" className="aurora" />;
}
