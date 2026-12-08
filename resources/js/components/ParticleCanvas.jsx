import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Lightweight Three.js floating golden & crimson dust particles.
 * Automatically falls back to pure CSS particles if WebGL is unavailable
 * or when prefers-reduced-motion is enabled.
 */
export default function ParticleCanvas({ className = '', density = 65 }) {
  const containerRef = useRef(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setUseFallback(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let animationFrameId;
    let scene;
    let camera;
    let geometry;
    let material;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
      camera.position.z = 5;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      container.appendChild(renderer.domElement);

      const count = window.innerWidth < 768 ? Math.floor(density * 0.5) : density;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      const goldColor = new THREE.Color('#FFD600');
      const redColor = new THREE.Color('#D71920');

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

        const c = Math.random() > 0.25 ? goldColor : redColor;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      material = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('resize', handleResize);

      let elapsed = 0;
      const animate = () => {
        elapsed += 0.004;
        points.rotation.y = elapsed * 0.18;
        points.rotation.x = Math.sin(elapsed * 0.4) * 0.06;
        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (geometry) geometry.dispose();
        if (material) material.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setUseFallback(true);
    }
  }, [density]);

  if (useFallback) {
    return (
      <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            className="animate-float-particle absolute rounded-full bg-[#FFD600]"
            style={{
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              left: `${(i * 11 + 5) % 95}%`,
              bottom: `${(i * 7) % 35}%`,
              animationDelay: `${i * 0.65}s`,
              opacity: 0.5,
            }}
          />
        ))}
      </div>
    );
  }

  return <div ref={containerRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
