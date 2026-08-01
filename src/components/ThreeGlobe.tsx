import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeGlobeProps {
  interactive?: boolean;
}

export const ThreeGlobe: React.FC<ThreeGlobeProps> = ({ interactive = true }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();

    // Camera
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 220;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Inner Wireframe Globe
    const globeRadius = 65;
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 36, 36);
    const globeWireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x7209b7,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const globeMesh = new THREE.Mesh(globeGeometry, globeWireframeMaterial);
    globeGroup.add(globeMesh);

    // 2. Glowing Core Sphere
    const coreGeometry = new THREE.SphereGeometry(globeRadius * 0.98, 32, 32);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x0a1128,
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    globeGroup.add(coreMesh);

    // 3. Latitude & Longitude Points Particles
    const pointsCount = 1800;
    const pointsPositions = new Float32Array(pointsCount * 3);
    const pointsColors = new Float32Array(pointsCount * 3);

    const orangeColor = new THREE.Color(0xff9e00);
    const pinkColor = new THREE.Color(0xd9257a);
    const purpleColor = new THREE.Color(0x7209b7);

    for (let i = 0; i < pointsCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / pointsCount);
      const theta = Math.sqrt(pointsCount * Math.PI) * phi;

      const r = globeRadius + (Math.random() > 0.8 ? 1.5 : 0.4);
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);

      pointsPositions[i * 3] = x;
      pointsPositions[i * 3 + 1] = y;
      pointsPositions[i * 3 + 2] = z;

      // Color variation
      let c = orangeColor;
      const rand = Math.random();
      if (rand > 0.6) c = pinkColor;
      else if (rand > 0.3) c = purpleColor;

      pointsColors[i * 3] = c.r;
      pointsColors[i * 3 + 1] = c.g;
      pointsColors[i * 3 + 2] = c.b;
    }

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(pointsPositions, 3));
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(pointsColors, 3));

    const pointsMaterial = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
    globeGroup.add(pointsMesh);

    // 4. Connecting Arcs (Network Connections between cities/nodes)
    const arcsGroup = new THREE.Group();
    globeGroup.add(arcsGroup);

    const createArc = (startLat: number, startLng: number, endLat: number, endLng: number, colorHex: number) => {
      const latLngToCoords = (lat: number, lng: number, radius: number) => {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lng + 180) * (Math.PI / 180);
        return new THREE.Vector3(
          -(radius * Math.sin(phi) * Math.cos(theta)),
          radius * Math.cos(phi),
          radius * Math.sin(phi) * Math.sin(theta)
        );
      };

      const start = latLngToCoords(startLat, startLng, globeRadius);
      const end = latLngToCoords(endLat, endLng, globeRadius);

      // Midpoint pulled outward for curved arc
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const distance = start.distanceTo(end);
      mid.setLength(globeRadius + distance * 0.35);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcPoints = curve.getPoints(50);
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(arcPoints);

      const arcMaterial = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.75,
      });

      return new THREE.Line(arcGeometry, arcMaterial);
    };

    // Add multiple global connectivity arcs (India to USA, Europe, East Asia, Australia, Middle East)
    const arcLocations = [
      { start: [19.076, 72.8777], end: [37.7749, -122.4194], color: 0xff9e00 }, // India to US
      { start: [19.076, 72.8777], end: [51.5074, -0.1278], color: 0xd9257a },  // India to London
      { start: [19.076, 72.8777], end: [35.6762, 139.6503], color: 0x7209b7 }, // India to Tokyo
      { start: [19.076, 72.8777], end: [25.2048, 55.2708], color: 0xff9e00 },  // India to Dubai
      { start: [19.076, 72.8777], end: [-33.8688, 151.2093], color: 0xd9257a },// India to Sydney
      { start: [37.7749, -122.4194], end: [51.5074, -0.1278], color: 0xff9e00 } // US to UK
    ];

    arcLocations.forEach((loc) => {
      const arcLine = createArc(loc.start[0], loc.start[1], loc.end[0], loc.end[1], loc.color);
      arcsGroup.add(arcLine);
    });

    // 5. Ambient Particles Field around Globe
    const fieldCount = 400;
    const fieldPositions = new Float32Array(fieldCount * 3);
    for (let i = 0; i < fieldCount * 3; i += 3) {
      fieldPositions[i] = (Math.random() - 0.5) * 350;
      fieldPositions[i + 1] = (Math.random() - 0.5) * 350;
      fieldPositions[i + 2] = (Math.random() - 0.5) * 350;
    }
    const fieldGeometry = new THREE.BufferGeometry();
    fieldGeometry.setAttribute('position', new THREE.BufferAttribute(fieldPositions, 3));
    const fieldMaterial = new THREE.PointsMaterial({
      size: 1.5,
      color: 0xff9e00,
      transparent: true,
      opacity: 0.4,
    });
    const starField = new THREE.Points(fieldGeometry, fieldMaterial);
    scene.add(starField);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff9e00, 2, 300);
    pointLight.position.set(100, 100, 100);
    scene.add(pointLight);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Continuous rotation
      globeGroup.rotation.y += 0.003;
      globeGroup.rotation.x += 0.0005;
      starField.rotation.y -= 0.0008;

      // Mouse parallax easing
      targetX += (mouseX * 0.35 - targetX) * 0.05;
      targetY += (mouseY * 0.35 - targetY) * 0.05;

      globeGroup.rotation.y += targetX * 0.02;
      globeGroup.rotation.x += targetY * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Observer for Fluid Canvas
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });

    resizeObserver.observe(container);

    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [interactive]);

  return (
    <div className="relative w-full h-full min-h-[350px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
      <div ref={mountRef} className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing" />
      
      {/* Subtle Overlay Glow */}
      <div className="absolute inset-0 pointer-events-none bg-radial from-transparent via-transparent to-[#060b1e]/60" />
    </div>
  );
};
