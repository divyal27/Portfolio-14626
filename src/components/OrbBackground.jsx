import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle, Vec3 } from 'ogl'

// Soft, fresh-toned animated orb background.
// Adapted from the React Bits "Orb" concept but re-themed with light,
// recruiter-friendly emerald/coral/cream tones instead of dark neon.

const vertex = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragment = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform vec2 uResolution;
uniform float uHover;

varying vec2 vUv;

float noise(vec2 p) {
  return sin(p.x * 1.5 + uTime * 0.3) * cos(p.y * 1.5 - uTime * 0.2);
}

void main() {
  vec2 uv = (vUv - 0.5) * 2.0;
  uv.x *= uResolution.x / uResolution.y;

  float dist = length(uv);
  float t = uTime * 0.15;

  float wobble = noise(uv * 1.2) * 0.15;
  float orb = smoothstep(0.95 + wobble + uHover * 0.08, 0.0, dist);

  vec3 color = mix(uColor1, uColor2, smoothstep(-0.6, 0.6, uv.y + sin(t) * 0.3));
  color = mix(color, uColor3, smoothstep(0.2, -0.4, uv.x + cos(t * 1.3) * 0.2) * 0.5);

  float glow = smoothstep(1.4, 0.0, dist) * 0.5;
  vec3 finalColor = mix(vec3(1.0), color, orb + glow);

  float alpha = clamp(orb + glow * 0.6, 0.0, 1.0);
  gl_FragColor = vec4(finalColor, alpha * 0.85);
}
`

export default function OrbBackground({ hue = 'emerald', interactive = true, className = '' }) {
  const containerRef = useRef(null)
  const hoverRef = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio, 2) })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)
    container.appendChild(gl.canvas)

    const geometry = new Triangle(gl)

    // Fresh palette: cream base, emerald + coral accents
    const colors = {
      c1: new Vec3(0.94, 0.97, 0.95), // very light mint
      c2: new Vec3(0.06, 0.72, 0.51), // emerald
      c3: new Vec3(1.0, 0.48, 0.35),  // coral
    }

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: colors.c1 },
        uColor2: { value: colors.c2 },
        uColor3: { value: colors.c3 },
        uResolution: { value: [container.clientWidth, container.clientHeight] },
        uHover: { value: 0 },
      },
      transparent: true,
    })

    const mesh = new Mesh(gl, { geometry, program })

    function resize() {
      const w = container.clientWidth
      const h = container.clientHeight
      renderer.setSize(w, h)
      program.uniforms.uResolution.value = [w, h]
    }
    window.addEventListener('resize', resize)
    resize()

    let rafId
    function update(t) {
      program.uniforms.uTime.value = t * 0.001
      // smooth hover interpolation
      const target = hoverRef.current
      program.uniforms.uHover.value += (target - program.uniforms.uHover.value) * 0.05
      renderer.render({ scene: mesh })
      rafId = requestAnimationFrame(update)
    }
    rafId = requestAnimationFrame(update)

    function handleMove(e) {
      if (!interactive) return
      const rect = container.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      const dist = Math.hypot(x - 0.5, y - 0.5)
      hoverRef.current = Math.max(0, 1 - dist * 2)
    }
    if (interactive) {
      container.addEventListener('pointermove', handleMove)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (interactive) container.removeEventListener('pointermove', handleMove)
      gl.canvas.remove()
    }
  }, [interactive])

  return (
    <div
      ref={containerRef}
      className={`orb-background ${className}`}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: interactive ? 'auto' : 'none',
      }}
      aria-hidden="true"
    />
  )
}
