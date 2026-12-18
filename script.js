// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Active Navbar Tab Highlight on Scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const bar = document.getElementById('scroll-progress');
  if (bar) {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = `${(scrollTop / height) * 100}%`;
  }

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 130;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// Typewriter Effect — ONLY "Tech | Culture | Future"
const typeEl = document.getElementById('typewriter');
if (typeEl) {
  const phrase = 'Tech | Culture | Future';
  let cIdx = 0, deleting = false;
  function typeLoop() {
    typeEl.textContent = deleting ? phrase.substring(0, cIdx--) : phrase.substring(0, cIdx++);
    let speed = deleting ? 55 : 100;
    if (!deleting && cIdx === phrase.length + 1) { speed = 1800; deleting = true; }
    else if (deleting && cIdx === 0) { deleting = false; speed = 500; }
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
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Contact Form -> WhatsApp
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value;
    const subject = document.getElementById('cf-subject').value;
    const msg = document.getElementById('cf-msg').value;
    const text = encodeURIComponent(`Hello Shrinanda Infotech,\nName: ${name}\nEnquiry: ${subject}\nMessage: ${msg}`);
    window.open(`https://wa.me/917038911897?text=${text}`, '_blank');
  });
}

// Futuristic 3D Particle Globe + 3D Rotating Logo Core (NO outer rings!)
const canvas = document.getElementById('hero-3d-canvas');
if (canvas && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / (canvas.clientHeight || 420), 0.1, 1000);
  camera.position.z = 5.2;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight || 420);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // 1) Futuristic 3D Particle Sphere (Brand Colors — Zero outer rings)
  const dotCount = 900;
  const dotGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(dotCount * 3);
  const colors = new Float32Array(dotCount * 3);
  const palette = [
    new THREE.Color(0x0a1128), // Brand Navy
    new THREE.Color(0x6a0dad), // Brand Purple
    new THREE.Color(0xd9257a), // Brand Pink
    new THREE.Color(0xff7a00)  // Brand Orange
  ];
  for (let i = 0; i < dotCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / dotCount);
    const theta = Math.sqrt(dotCount * Math.PI) * phi;
    const r = 1.95;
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
  const pointsMat = new THREE.PointsMaterial({ size: 0.068, vertexColors: true, transparent: true, opacity: 0.9 });
  const particleSphere = new THREE.Points(dotGeo, pointsMat);
  mainGroup.add(particleSphere);

  // 2) 3D Rotating Logo Core (rotates together with globe)
  const logoGroup = new THREE.Group();
  const logoTex = new THREE.TextureLoader().load('favicon.png');
  const plateGeo = new THREE.BoxGeometry(1.18, 1.18, 0.16);
  const faceMat = new THREE.MeshBasicMaterial({ map: logoTex });
  const sideMat = new THREE.MeshBasicMaterial({ color: 0x0a1128 });
  const logoCube = new THREE.Mesh(plateGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
  logoGroup.add(logoCube);
  mainGroup.add(logoGroup);

  // Interactive Drag + Click Pulse Burst Effect
  let isDragging = false, prevX = 0, prevY = 0;
  let targetRotY = 0, targetRotX = 0.2;
  let spinBoost = 0, pulseScale = 1, pulseDir = 0;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true; prevX = e.clientX; prevY = e.clientY;
  });
  window.addEventListener('pointerup', () => { isDragging = false; });
  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      targetRotY += (e.clientX - prevX) * 0.008;
      targetRotX += (e.clientY - prevY) * 0.008;
      prevX = e.clientX; prevY = e.clientY;
    }
  });
  canvas.addEventListener('click', () => {
    spinBoost = 0.14;
    pulseScale = 1.18;
    pulseDir = -0.015;
    pointsMat.size = 0.105;
  });

  function animate() {
    requestAnimationFrame(animate);
    if (!isDragging) { targetRotY += 0.0055 + spinBoost; }
    spinBoost *= 0.94;
    mainGroup.rotation.y += (targetRotY - mainGroup.rotation.y) * 0.12;
    mainGroup.rotation.x += (targetRotX - mainGroup.rotation.x) * 0.12;

    if (pulseScale > 1.0) {
      pulseScale += pulseDir;
      if (pulseScale < 1) pulseScale = 1;
      particleSphere.scale.set(pulseScale, pulseScale, pulseScale);
      pointsMat.size = 0.068 + (pulseScale - 1) * 0.2;
    }
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    const w = canvas.clientWidth, h = canvas.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}
