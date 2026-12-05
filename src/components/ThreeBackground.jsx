import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Soft studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x2563eb, 1.4);
    keyLight.position.set(6, 8, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.8);
    fillLight.position.set(-8, -4, 6);
    scene.add(fillLight);

    // Central floating 3D geometric model
    const coreGeo = new THREE.IcosahedronGeometry(2.2, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      metalness: 0.15,
      roughness: 0.2,
      transparent: true,
      opacity: 0.22,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 0.5, -2);
    scene.add(coreMesh);

    // Floating 3D dots & connected particle network
    const particleCount = 55;
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      velocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.004,
      });
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: 0.14,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Thin connecting lines between nearby particles
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.16,
    });
    const lineGeo = new THREE.BufferGeometry();
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let animId = null;
    const animate = () => {
      if (!prefersReducedMotion) {
        coreMesh.rotation.x += 0.0025;
        coreMesh.rotation.y += 0.0035;
        coreMesh.position.y = 0.5 + Math.sin(Date.now() * 0.001) * 0.25;

        const posAttr = particleGeo.attributes.position;
        const linePositions = [];

        for (let i = 0; i < particleCount; i += 1) {
          posAttr.array[i * 3] += velocities[i].x;
          posAttr.array[i * 3 + 1] += velocities[i].y;
          posAttr.array[i * 3 + 2] += velocities[i].z;

          if (Math.abs(posAttr.array[i * 3]) > 12) velocities[i].x *= -1;
          if (Math.abs(posAttr.array[i * 3 + 1]) > 7) velocities[i].y *= -1;
          if (Math.abs(posAttr.array[i * 3 + 2]) > 4) velocities[i].z *= -1;

          for (let j = i + 1; j < particleCount; j += 1) {
            const dx = posAttr.array[i * 3] - posAttr.array[j * 3];
            const dy = posAttr.array[i * 3 + 1] - posAttr.array[j * 3 + 1];
            const dz = posAttr.array[i * 3 + 2] - posAttr.array[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < 14) {
              linePositions.push(
                posAttr.array[i * 3],
                posAttr.array[i * 3 + 1],
                posAttr.array[i * 3 + 2],
                posAttr.array[j * 3],
                posAttr.array[j * 3 + 1],
                posAttr.array[j * 3 + 2]
              );
            }
          }
        }
        posAttr.needsUpdate = true;
        lineGeo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(linePositions, 3)
        );
      }

      // Subtle mouse parallax
      camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      coreGeo.dispose();
      coreMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
