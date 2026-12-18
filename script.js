// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Scroll Progress Bar
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  bar.style.width = `${(scrollTop / height) * 100}%`;
});

// Typewriter Effect — ONLY "Tech | Culture | Future"
const typeEl = document.getElementById('typewriter');
if (typeEl) {
  const phrase = 'Tech | Culture | Future';
  let cIdx = 0;
  let deleting = false;
  function typeLoop() {
    typeEl.textContent = deleting ? phrase.substring(0, cIdx--) : phrase.substring(0, cIdx++);
    let speed = deleting ? 55 : 100;
    if (!deleting && cIdx === phrase.length + 1) {
      speed = 1800;
      deleting = true;
    } else if (deleting && cIdx === 0) {
      deleting = false;
      speed = 500;
    }
    setTimeout(typeLoop, speed);
  }
  typeLoop();
}

// Scroll Reveal & Animated Counters
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.counter').forEach(counter => {
        if (counter.dataset.done) return;
        counter.dataset.done = 'true';
        const target = +counter.dataset.target;
        const suffix = counter.dataset.suffix || '';
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 45));
        const timer = setInterval(() => {
          count += step;
          if (count >= target) { counter.textContent = target + suffix; clearInterval(timer); }
          else counter.textContent = count + suffix;
        }, 30);
      });
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Smooth 3D Tilt Cards
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(900px) rotateX(${(-y / 25).toFixed(2)}deg) rotateY(${(x / 25).toFixed(2)}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});

// Clean High-Tech Interactive 3D Orbital Globe (Logo is safely centered in HTML/CSS)
const canvas = document.getElementById('hero-3d-canvas');
if (canvas && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / (canvas.clientHeight || 400), 0.1, 1000);
  camera.position.z = 5.6;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight || 400);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const group = new THREE.Group();
  scene.add(group);

  // Outer Glowing Nodes Sphere (Brand Colors: Orange, Pink, Purple)
  const dotGeo = new THREE.BufferGeometry();
  const dotCount = 340;
  const positions = new Float32Array(dotCount * 3);
  const colors = new Float32Array(dotCount * 3);
  const palette = [
    new THREE.Color(0xff7a00),
    new THREE.Color(0xd9257a),
    new THREE.Color(0x6a0dad)
  ];
  for (let i = 0; i < dotCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / dotCount);
    const theta = Math.sqrt(dotCount * Math.PI) * phi;
    const r = 1.9 + Math.random() * 0.12;
    positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
    positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = r * Math.cos(phi);
    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  dotGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  dotGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  group.add(new THREE.Points(dotGeo, new THREE.PointsMaterial({ size: 0.085, vertexColors: true, transparent: true, opacity: 0.95 })));

  // Smooth Orbiting Ring 1 (Orange)
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.3, 0.025, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0xff7a00, transparent: true, opacity: 0.85 })
  );
  ring1.rotation.x = Math.PI / 2.6;
  ring1.rotation.y = Math.PI / 6;
  group.add(ring1);

  // Smooth Orbiting Ring 2 (Pink)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.55, 0.02, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0xd9257a, transparent: true, opacity: 0.72 })
  );
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = -Math.PI / 4;
  group.add(ring2);

  // Smooth Orbiting Ring 3 (Purple)
  const ring3 = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.015, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x6a0dad, transparent: true, opacity: 0.5 })
  );
  ring3.rotation.x = Math.PI / 2;
  group.add(ring3);

  // Mouse Drag Interaction
  let isDragging = false, prevX = 0, prevY = 0;
  let targetRotY = 0, targetRotX = 0;
  canvas.addEventListener('pointerdown', (e) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; canvas.style.cursor = 'grabbing'; });
  window.addEventListener('pointerup', () => { isDragging = false; canvas.style.cursor = 'grab'; });
  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      targetRotY += (e.clientX - prevX) * 0.008;
      targetRotX += (e.clientY - prevY) * 0.008;
      prevX = e.clientX; prevY = e.clientY;
    }
  });

  function animate() {
    requestAnimationFrame(animate);
    if (!isDragging) { targetRotY += 0.005; }
    group.rotation.y += (targetRotY - group.rotation.y) * 0.1;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.1;
    ring1.rotation.z += 0.009;
    ring2.rotation.z -= 0.007;
    ring3.rotation.z += 0.005;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = canvas.clientWidth, h = canvas.clientHeight || 400;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
