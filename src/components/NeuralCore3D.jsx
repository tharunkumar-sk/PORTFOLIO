import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D AI Neural Core for the Hero section.
 * Responds to pointer movement and renders orbiting data rings and synapse particles.
 */
const NeuralCore3D = () => {
  const containerRef = useRef(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    let frameId;

    try {
      const width = container.clientWidth || 420;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 5.4;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.appendChild(renderer.domElement);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Ambient and point lights for 3D depth
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const cyanLight = new THREE.PointLight(0x22d3ee, 3.2, 20);
      cyanLight.position.set(3, 3, 4);
      scene.add(cyanLight);

      const violetLight = new THREE.PointLight(0x8b5cf6, 3.2, 20);
      violetLight.position.set(-3, -2, 3);
      scene.add(violetLight);

      // Outer wireframe neural lattice
      const outerGeo = new THREE.IcosahedronGeometry(1.55, 1);
      const outerMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      });
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      rootGroup.add(outerMesh);

      // Inner faceted AI core
      const coreGeo = new THREE.IcosahedronGeometry(0.92, 2);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.75,
        flatShading: true,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);

      // Orbiting data rings
      const ringGeo1 = new THREE.TorusGeometry(2.05, 0.018, 16, 100);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.55,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI * 0.36;
      ring1.rotation.y = Math.PI * 0.14;
      rootGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(2.35, 0.014, 16, 100);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.45,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI * 0.28;
      ring2.rotation.y = Math.PI * 0.42;
      rootGroup.add(ring2);

      // Floating synapse particle cloud
      const particleCount = 180;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        const radius = 1.9 + Math.random() * 1.4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 0.045,
        transparent: true,
        opacity: 0.85,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);

      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };
      const handlePointerLeave = () => {
        pointer.x = 0;
        pointer.y = 0;
      };

      container.addEventListener('pointermove', handlePointerMove);
      container.addEventListener('pointerleave', handlePointerLeave);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 420;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        outerMesh.rotation.y = t * 0.25;
        outerMesh.rotation.x = t * 0.14;
        coreMesh.rotation.y = -t * 0.35;
        coreMesh.rotation.z = t * 0.18;
        const pulse = 1 + Math.sin(t * 2.2) * 0.035;
        coreMesh.scale.set(pulse, pulse, pulse);

        ring1.rotation.z = t * 0.28;
        ring2.rotation.z = -t * 0.22;
        particles.rotation.y = t * 0.08;

        // Smoothly ease root tilt toward pointer position
        rootGroup.rotation.y += (pointer.x * 0.45 - rootGroup.rotation.y) * 0.06;
        rootGroup.rotation.x += (-pointer.y * 0.35 - rootGroup.rotation.x) * 0.06;

        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
        outerGeo.dispose();
        outerMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglError(true);
      return undefined;
    }
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center rounded-3xl border border-cyan-400/20 bg-midnight/80">
        <div className="w-40 h-40 rounded-full bg-gradient-to-br from-cyan-400/40 to-violet-500/40 blur-md animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D AI Neural Core visualization"
    />
  );
};

export default NeuralCore3D;
