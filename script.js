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

// Typewriter Effect
const typeEl = document.getElementById('typewriter');
if (typeEl) {
  const phrases = [
    'Web & Mobile App Development',
    'Diploma & Engineering Internships',
    'Live Major Project Guidance',
    'Academic MoU & Tech Workshops'
  ];
  let pIdx = 0, cIdx = 0, deleting = false;
  function typeLoop() {
    const current = phrases[pIdx];
    typeEl.textContent = deleting ? current.substring(0, cIdx--) : current.substring(0, cIdx++);
    let speed = deleting ? 45 : 85;
    if (!deleting && cIdx === current.length + 1) { speed = 1500; deleting = true; }
    else if (deleting && cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; speed = 400; }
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

// Event Countdown
const cdEl = document.getElementById('event-countdown');
if (cdEl) {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 14);
  function updateCD() {
    const diff = targetDate - new Date();
    const d = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const h = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
    const m = Math.max(0, Math.floor((diff / 1000 / 60) % 60));
    const s = Math.max(0, Math.floor((diff / 1000) % 60));
    cdEl.innerHTML = `
      <div class="cd-unit"><span>${d}</span><small>Days</small></div>
      <div class="cd-unit"><span>${h}</span><small>Hours</small></div>
      <div class="cd-unit"><span>${m}</span><small>Mins</small></div>
      <div class="cd-unit"><span>${s}</span><small>Secs</small></div>`;
  }
  updateCD();
  setInterval(updateCD, 1000);
}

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

// Premium Interactive 3D Tech Globe (Brand Colors on White Theme)
const canvas = document.getElementById('hero-3d-canvas');
if (canvas && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / (canvas.clientHeight || 380), 0.1, 1000);
  camera.position.z = 5.2;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight || 380);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const group = new THREE.Group();
  scene.add(group);

  // Core Network Wireframe Sphere (Deep Purple)
  const coreGeo = new THREE.IcosahedronGeometry(1.55, 3);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x6a0dad,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  group.add(new THREE.Mesh(coreGeo, coreMat));

  // Glowing Tech Nodes around Globe (Orange, Pink, Purple)
  const dotGeo = new THREE.BufferGeometry();
  const dotCount = 260;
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
    const r = 1.6 + Math.random() * 0.15;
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
  const dotMat = new THREE.PointsMaterial({ size: 0.08, vertexColors: true, transparent: true, opacity: 0.95 });
  group.add(new THREE.Points(dotGeo, dotMat));

  // Orbiting Ring 1 (Orange)
  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.02, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xff7a00, transparent: true, opacity: 0.7 })
  );
  ring1.rotation.x = Math.PI / 2.4;
  ring1.rotation.y = Math.PI / 6;
  group.add(ring1);

  // Orbiting Ring 2 (Pink)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.015, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xd9257a, transparent: true, opacity: 0.55 })
  );
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = -Math.PI / 4;
  group.add(ring2);

  // Mouse Drag & Hover Interaction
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
    if (!isDragging) { targetRotY += 0.004; }
    group.rotation.y += (targetRotY - group.rotation.y) * 0.1;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.1;
    ring1.rotation.z += 0.006;
    ring2.rotation.z -= 0.005;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = canvas.clientWidth, h = canvas.clientHeight || 380;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
