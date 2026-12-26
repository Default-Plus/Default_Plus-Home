"use client";

import { useEffect, useRef, useState } from "react";

interface ObsidianPrismCanvasProps {
  dimmed: boolean;
  shiftedLeft: boolean;
  paused: boolean;
  interactive?: boolean;
}

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec2 u_drag;
  uniform float u_dim;
  uniform float u_shift;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float sdRoundBox(vec3 p, vec3 b, float r) {
    vec3 q = abs(p) - b;
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
  }

  float sdOctahedron(vec3 p, float s) {
    p = abs(p);
    return (p.x + p.y + p.z - s) * 0.57735027;
  }

  // Sculptural twisted dark obsidian glass monolith + suspended inner prism core
  vec2 mapScene(vec3 p) {
    vec3 q = p - vec3(0.08 - u_shift * 0.52, 0.02, 0.0);

    // Weighted orbital rotation responding smoothly to time, cursor & drag
    q.xz *= rot(u_time * 0.24 + u_mouse.x * 0.72 + u_drag.x);
    q.yz *= rot(0.30 + u_time * 0.12 - u_mouse.y * 0.48 + u_drag.y);

    // Outer architectural twisted monolith frame
    vec3 qt = q;
    qt.xz *= rot(q.y * 0.44 + sin(u_time * 0.45) * 0.06);
    float outerBox = sdRoundBox(qt, vec3(0.60, 1.06, 0.60), 0.10);
    float innerCutX = sdRoundBox(qt, vec3(0.36, 1.32, 0.36), 0.05);
    float innerCutSide = sdRoundBox(qt, vec3(0.85, 0.46, 0.30), 0.06);
    float frame = max(outerBox, -min(innerCutX, innerCutSide));

    // Suspended counter-rotating obsidian core inside the monolith
    vec3 qc = q;
    qc.xz *= rot(-u_time * 0.42);
    qc.xy *= rot(u_time * 0.28);
    float core = mix(
      sdRoundBox(qc, vec3(0.22, 0.48, 0.22), 0.055),
      sdOctahedron(qc, 0.46),
      0.32
    );

    if (core < frame) {
      return vec2(core, 2.0);
    }
    return vec2(frame, 1.0);
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0022, 0.0);
    return normalize(vec3(
      mapScene(p + e.xyy).x - mapScene(p - e.xyy).x,
      mapScene(p + e.yxy).x - mapScene(p - e.yxy).x,
      mapScene(p + e.yyx).x - mapScene(p - e.yyx).x
    ));
  }

  // Architectural studio HDRI reflections (ice silver key + subtle warm champagne rim)
  vec3 studioEnv(vec3 rd) {
    float y = rd.y * 0.5 + 0.5;
    vec3 base = mix(vec3(0.025, 0.030, 0.038), vec3(0.095, 0.110, 0.135), y);

    float key = smoothstep(0.60, 0.96, dot(rd, normalize(vec3(0.64, 0.58, 0.50))));
    base += vec3(0.84, 0.90, 0.99) * key * 1.55;

    float rim = smoothstep(0.74, 0.98, dot(rd, normalize(vec3(-0.78, 0.30, -0.46))));
    base += vec3(0.92, 0.82, 0.68) * rim * 1.15;

    float overhead = smoothstep(0.82, 0.99, dot(rd, normalize(vec3(0.05, 0.95, 0.22))));
    base += vec3(0.75, 0.80, 0.90) * overhead * 0.95;

    float horizon = exp(-abs(rd.y - 0.04) * 16.0);
    base += vec3(0.18, 0.21, 0.26) * horizon;
    return base;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

    vec2 lightCenter = vec2(0.06 - u_shift * 0.24, 0.02) + u_mouse * 0.08;
    vec3 bg = vec3(0.031, 0.035, 0.047)
      + vec3(0.038, 0.048, 0.068) * exp(-length(uv - lightCenter) * 1.85)
      + vec3(0.018, 0.016, 0.014) * exp(-length(uv + vec2(0.35, -0.25)) * 2.2);

    vec3 ro = vec3(0.0, 0.0, 3.45);
    vec3 rd = normalize(vec3(uv, -1.72));

    float t = 0.0;
    float matId = 0.0;
    for (int i = 0; i < 68; i++) {
      vec3 p = ro + rd * t;
      vec2 res = mapScene(p);
      if (res.x < 0.0018) {
        matId = res.y;
        break;
      }
      if (t > 7.2) break;
      t += res.x;
    }

    vec3 col = bg;
    if (matId > 0.5) {
      vec3 p = ro + rd * t;
      vec3 n = calcNormal(p);
      vec3 v = -rd;
      vec3 r = reflect(rd, n);

      float ndv = max(dot(n, v), 0.0);
      float fresnel = pow(1.0 - ndv, 3.3);

      float disp = matId > 1.5 ? 0.028 : 0.018;
      vec3 envR = studioEnv(normalize(r + vec3(disp, 0.005, 0.0)));
      vec3 envG = studioEnv(r);
      vec3 envB = studioEnv(normalize(r - vec3(disp, 0.005, 0.0)));
      vec3 glassRefl = vec3(envR.r, envG.g, envB.b);

      vec3 refr = refract(rd, n, 0.82);
      vec3 refrCol = studioEnv(refr) * 0.42;

      vec3 coreTint = matId > 1.5
        ? vec3(0.075, 0.070, 0.065)
        : vec3(0.032, 0.038, 0.048);

      col = mix(coreTint + refrCol, glassRefl, 0.36 + 0.64 * fresnel);

      vec3 halfVec = normalize(normalize(vec3(0.6, 0.65, 0.5)) + v);
      float spec = pow(max(dot(n, halfVec), 0.0), 48.0);
      col += (matId > 1.5 ? vec3(0.92, 0.84, 0.72) : vec3(0.84, 0.90, 0.98)) * spec * 0.75;

      col += (matId > 1.5 ? vec3(0.88, 0.78, 0.62) : vec3(0.76, 0.84, 0.96)) * pow(fresnel, 2.2) * 0.42;
    }

    col = col / (col + vec3(0.84));
    col = pow(col, vec3(0.92));

    col *= (1.0 - u_dim * 0.40);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ObsidianPrismCanvas({
  dimmed,
  shiftedLeft,
  paused,
  interactive = true,
}: ObsidianPrismCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ dimmed, shiftedLeft, paused, interactive });
  const wakeRef = useRef<(() => void) | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    stateRef.current = { dimmed, shiftedLeft, paused, interactive };
    if (!interactive && canvasRef.current) {
      canvasRef.current.style.cursor = "default";
    }
    wakeRef.current?.();
  }, [dimmed, shiftedLeft, paused, interactive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) {
      setWebglUnavailable(true);
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglUnavailable(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uDrag = gl.getUniformLocation(program, "u_drag");
    const uDim = gl.getUniformLocation(program, "u_dim");
    const uShift = gl.getUniformLocation(program, "u_shift");

    let targetX = 0;
    let targetY = 0;
    let mx = 0;
    let my = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let velYaw = 0;
    let velPitch = 0;
    let isDragging = false;
    let activePointerId: number | null = null;
    let lastClientX = 0;
    let lastClientY = 0;
    let curDim = 0;
    let curShift = 0;
    let elapsed = 0;
    let lastNow = performance.now();
    let rafId = 0;
    let needsDraw = true;

    const clampPitch = (val: number) => Math.max(-1.25, Math.min(1.25, val));

    const scheduleFrame = () => {
      if (rafId !== 0 || document.hidden) return;
      lastNow = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    wakeRef.current = () => {
      needsDraw = true;
      scheduleFrame();
    };

    const updateCursor = (clientX: number, clientY: number) => {
      if (!stateRef.current.interactive) {
        canvas.style.cursor = "default";
        return;
      }
      if (isDragging) {
        canvas.style.cursor = "grabbing";
        return;
      }
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const dx = (clientX - w * 0.5) / Math.min(w, h);
      const dy = (clientY - h * 0.5) / Math.min(w, h);
      const nearSculpture = Math.hypot(dx, dy) < 0.36;
      canvas.style.cursor = nearSculpture ? "grab" : "default";
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!stateRef.current.interactive || event.button !== 0) return;
      isDragging = true;
      activePointerId = event.pointerId;
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      velYaw = 0;
      velPitch = 0;
      document.body.style.userSelect = "none";
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
      canvas.style.cursor = "grabbing";
      needsDraw = true;
      scheduleFrame();
    };

    const handlePointerMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = (event.clientX / w) * 2 - 1;
      targetY = -((event.clientY / h) * 2 - 1);

      if (isDragging && event.pointerId === activePointerId) {
        if (!stateRef.current.interactive) {
          isDragging = false;
          activePointerId = null;
          document.body.style.userSelect = "";
          canvas.style.cursor = "default";
          return;
        }
        const dx = event.clientX - lastClientX;
        const dy = event.clientY - lastClientY;
        lastClientX = event.clientX;
        lastClientY = event.clientY;

        const scale = 2.65 / Math.max(Math.min(w, h), 320);
        const stepYaw = dx * scale;
        const stepPitch = -dy * scale;

        targetYaw += stepYaw;
        targetPitch = clampPitch(targetPitch + stepPitch);
        velYaw = velYaw * 0.45 + stepYaw * 0.55;
        velPitch = velPitch * 0.45 + stepPitch * 0.55;
      } else {
        updateCursor(event.clientX, event.clientY);
      }
      needsDraw = true;
      scheduleFrame();
    };

    const endDrag = (event: PointerEvent) => {
      if (!isDragging || event.pointerId !== activePointerId) return;
      isDragging = false;
      document.body.style.userSelect = "";
      try {
        if (canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release errors
      }
      activePointerId = null;
      updateCursor(event.clientX, event.clientY);
      needsDraw = true;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!isDragging) {
        canvas.style.cursor = "default";
      }
      needsDraw = true;
      scheduleFrame();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        needsDraw = true;
        scheduleFrame();
      }
    };

    const handleResize = () => {
      needsDraw = true;
      scheduleFrame();
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const renderFrame = (now: number) => {
      rafId = 0;
      if (document.hidden) return;

      const dt = Math.min((now - lastNow) * 0.001, 0.05);
      lastNow = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (
        width > 0 &&
        height > 0 &&
        (canvas.width !== width || canvas.height !== height)
      ) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        needsDraw = true;
      }

      const isAnimatingTime =
        !stateRef.current.paused && !prefersReduced && !isDragging;
      if (isAnimatingTime) {
        elapsed += dt;
      }

      if (!isDragging) {
        const frameScale = dt * 60;
        targetYaw += velYaw * frameScale;
        targetPitch = clampPitch(targetPitch + velPitch * frameScale);

        const damping = Math.exp(-4.2 * dt);
        velYaw *= damping;
        velPitch *= damping;
        if (Math.abs(velYaw) < 0.0001) velYaw = 0;
        if (Math.abs(velPitch) < 0.0001) velPitch = 0;

        if (Math.abs(velPitch) < 0.001 && Math.abs(targetPitch) > 0.72) {
          targetPitch +=
            (Math.sign(targetPitch) * 0.72 - targetPitch) *
            Math.min(1, dt * 1.4);
        }
      }

      const followRate = isDragging ? 0.24 : 0.11;
      dragYaw += (targetYaw - dragYaw) * followRate;
      dragPitch += (targetPitch - dragPitch) * followRate;

      const mouseEase = isDragging ? 0.015 : 0.055;
      mx += (targetX - mx) * mouseEase;
      my += (targetY - my) * mouseEase;

      const goalDim = stateRef.current.dimmed ? 1.0 : 0.0;
      const goalShift = stateRef.current.shiftedLeft ? 1.0 : 0.0;
      curDim += (goalDim - curDim) * 0.07;
      curShift += (goalShift - curShift) * 0.06;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform2f(uDrag, dragYaw, dragPitch);
      gl.uniform1f(uDim, curDim);
      gl.uniform1f(uShift, curShift);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      needsDraw = false;

      // Sleep GPU completely when paused/reduced-motion & all easing has settled
      const stillSettling =
        isDragging ||
        Math.abs(velYaw) > 0.0001 ||
        Math.abs(velPitch) > 0.0001 ||
        Math.abs(targetYaw - dragYaw) > 0.0008 ||
        Math.abs(targetPitch - dragPitch) > 0.0008 ||
        Math.abs(targetX - mx) > 0.001 ||
        Math.abs(targetY - my) > 0.001 ||
        Math.abs(goalDim - curDim) > 0.002 ||
        Math.abs(goalShift - curShift) > 0.002;

      if (isAnimatingTime || stillSettling || needsDraw) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    scheduleFrame();

    return () => {
      wakeRef.current = null;
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      document.body.style.userSelect = "";
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full bg-obsidian"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(200,212,230,0.14) 0%, rgba(216,195,165,0.05) 32%, #08090C 68%)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 z-0 h-full w-full bg-obsidian ${
        interactive ? "touch-none" : ""
      }`}
    />
  );
}
