import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Three.js (r128) depth layer. A slow-drifting particle grid that reads as dust
 * in a light beam behind the type — it adds parallax depth, nothing more.
 * Pointer nudges the camera; it never becomes the subject.
 */
export default function DepthField({ className = '', density = 900, opacity = 0.5 }) {
  const mount = useRef(null)

  useEffect(() => {
    const el = mount.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let width = el.clientWidth
    let height = el.clientHeight
    if (!width || !height) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200)
    camera.position.z = 34

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    // Particle cloud
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(density * 3)
    const speeds = new Float32Array(density)

    for (let i = 0; i < density; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 90
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60
      speeds[i] = 0.008 + Math.random() * 0.022
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0xf2f0ec,
      size: 0.12,
      transparent: true,
      opacity,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    // A few accent motes, deliberately sparse.
    const accentGeo = new THREE.BufferGeometry()
    const accentCount = 26
    const accentPos = new Float32Array(accentCount * 3)
    for (let i = 0; i < accentCount; i++) {
      accentPos[i * 3] = (Math.random() - 0.5) * 80
      accentPos[i * 3 + 1] = (Math.random() - 0.5) * 50
      accentPos[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    accentGeo.setAttribute('position', new THREE.BufferAttribute(accentPos, 3))
    const accentMat = new THREE.PointsMaterial({
      color: 0xccff02,
      size: 0.22,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const accentPoints = new THREE.Points(accentGeo, accentMat)
    scene.add(accentPoints)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const onPointerMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onPointerMove)

    let frame
    const clock = new THREE.Clock()

    const render = () => {
      frame = requestAnimationFrame(render)
      const dt = Math.min(clock.getDelta(), 0.05)

      // Drift upward and wrap — continuous, no visible reset.
      const pos = geometry.attributes.position.array
      for (let i = 0; i < density; i++) {
        pos[i * 3 + 1] += speeds[i] * dt * 60 * 0.16
        if (pos[i * 3 + 1] > 30) pos[i * 3 + 1] = -30
      }
      geometry.attributes.position.needsUpdate = true

      points.rotation.y += dt * 0.012
      accentPoints.rotation.y += dt * 0.02

      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      camera.position.x = pointer.x * 3.2
      camera.position.y = -pointer.y * 2.2
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }
    render()

    const onResize = () => {
      width = el.clientWidth
      height = el.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      geometry.dispose()
      material.dispose()
      accentGeo.dispose()
      accentMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement)
    }
  }, [density, opacity])

  return <div ref={mount} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true" />
}
