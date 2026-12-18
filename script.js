// 1. Mobile Menu Toggle
const menuBtn = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// 2. Scroll Progress Bar
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && docHeight > 0) {
    progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  }
});

// 3. Soft Cursor Glow (Desktop)
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });
}

// 4. Scroll Reveal Animation
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// 5. Animated Counters
document.querySelectorAll('.counter').forEach(el => {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const tick = () => {
    current += step;
    if (current < target) {
      el.innerText = current + suffix;
      requestAnimationFrame(tick);
    } else {
      el.innerText = target + suffix;
    }
  };
  tick();
});

// 6. Typewriter Effect in Hero
const twEl = document.getElementById('typewriter');
if (twEl) {
  const words = [
    'Custom Software & Web Apps',
    'Diploma & Engineering Internships',
    'Guest Lectures & Tech Workshops',
    'Cloud, E-Commerce & Digital Growth'
  ];
  let wi = 0, ci = 0, del = false;
  const loop = () => {
    const word = words[wi];
    twEl.textContent = del ? word.slice(0, ci--) : word.slice(0, ci++);
    if (!del && ci === word.length + 1) {
      del = true;
      setTimeout(loop, 1400);
      return;
    }
    if (del && ci === 0) {
      del = false;
      wi = (wi + 1) % words.length;
    }
    setTimeout(loop, del ? 45 : 85);
  };
  loop();
}

// 7. 3D Tilt Effect on Cards
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -10;
    const ry = ((x / rect.width) - 0.5) * 10;
    card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
  });
});

// 8. Live Event Countdown Timer (Target Date अपडेट करू शकतोस)
const cdEl = document.getElementById('event-countdown');
if (cdEl) {
  const targetDate = new Date('2027-01-15T10:00:00+05:30').getTime();
  const updateCD = () => {
    const diff = targetDate - Date.now();
    if (diff <= 0) {
      cdEl.innerHTML = '<div class="cd-unit"><span>LIVE</span><small>Event Active</small></div>';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    cdEl.innerHTML = `
      <div class="cd-unit"><span>${d}</span><small>Days</small></div>
      <div class="cd-unit"><span>${h}</span><small>Hrs</small></div>
      <div class="cd-unit"><span>${m}</span><small>Min</small></div>
      <div class="cd-unit"><span>${s}</span><small>Sec</small></div>
    `;
  };
  updateCD();
  setInterval(updateCD, 1000);
}

// 9. 3D Rotating Tech Globe in Hero (Three.js)
const canvas = document.getElementById('hero-3d-canvas');
if (canvas && typeof THREE !== 'undefined') {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 3.2;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Wireframe Icosahedron Globe
  const geo = new THREE.IcosahedronGeometry(1.05, 2);
  const mat = new THREE.MeshBasicMaterial({ color: 0xff9e00, wireframe: true, transparent: true, opacity: 0.45 });
  const globe = new THREE.Mesh(geo, mat);
  scene.add(globe);

  // Inner Glowing Core
  const innerGeo = new THREE.SphereGeometry(0.65, 24, 24);
  const innerMat = new THREE.MeshBasicMaterial({ color: 0x7209b7, wireframe: true, transparent: true, opacity: 0.35 });
  const core = new THREE.Mesh(innerGeo, innerMat);
  scene.add(core);

  // Orbiting Particles
  const pGeo = new THREE.BufferGeometry();
  const pCount = 260;
  const pos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i++) {
    pos[i] = (Math.random() - 0.5) * 4.2;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xd9257a, size: 0.03 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.6;
  });

  window.addEventListener('resize', () => {
    if (!canvas.parentElement) return;
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const animate = () => {
    requestAnimationFrame(animate);
    globe.rotation.y += 0.004;
    globe.rotation.x += 0.002 + (mouseY * 0.02);
    globe.rotation.z += mouseX * 0.01;
    core.rotation.y -= 0.006;
    particles.rotation.y += 0.0015;
    renderer.render(scene, camera);
  };
  animate();
}
