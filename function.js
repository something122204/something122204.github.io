const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');
const themeBtn = document.getElementById('theme-btn');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === 'light';

  themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  themeBtn.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
  themeBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');

  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch (_) {}
}

setTheme(document.documentElement.dataset.theme || 'dark');
themeBtn.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
});

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => {
  if (e.target.matches('a')) setMenu(false);
});

const copyrightYear = document.getElementById('copyright-year');
if (copyrightYear) {
  copyrightYear.textContent = new Date().getFullYear();
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const driftingCanvas = document.createElement('canvas');
  const driftingContext = driftingCanvas.getContext('2d');

  if (driftingContext) {
    driftingCanvas.className = 'drifting-dots';
    driftingCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(driftingCanvas);

    const dots = [];
    let driftingFrameRequested = false;
    let headerHeight = 0;

    function resizeDriftingCanvas() {
      const header = document.querySelector('header');
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      headerHeight = header ? header.getBoundingClientRect().height : 0;
      driftingCanvas.style.top = `${headerHeight}px`;
      driftingCanvas.style.height = `${Math.max(window.innerHeight - headerHeight, 0)}px`;
      driftingCanvas.width = window.innerWidth * pixelRatio;
      driftingCanvas.height = Math.max(window.innerHeight - headerHeight, 0) * pixelRatio;
      driftingContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const desiredDotCount = Math.min(90, Math.max(35, Math.round(
        (window.innerWidth * (window.innerHeight - headerHeight)) / 18000
      )));

      dots.length = 0;
      for (let index = 0; index < desiredDotCount; index += 1) {
        dots.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * (window.innerHeight - headerHeight),
          radius: 0.8 + Math.random() * 1.5,
          velocityX: (Math.random() - 0.5) * 0.12,
          velocityY: (Math.random() - 0.5) * 0.12,
          opacity: 0.25 + Math.random() * 0.45
        });
      }

      if (!driftingFrameRequested) {
        driftingFrameRequested = true;
        requestAnimationFrame(animateDriftingDots);
      }
    }

    function animateDriftingDots() {
      const canvasHeight = Math.max(window.innerHeight - headerHeight, 0);
      driftingContext.clearRect(0, 0, window.innerWidth, canvasHeight);
      const dotColor = document.documentElement.dataset.theme === 'light'
        ? 'rgba(2, 132, 199,'
        : 'rgba(56, 189, 248,';

      for (const dot of dots) {
        dot.x += dot.velocityX;
        dot.y += dot.velocityY;

        if (dot.x < -dot.radius) dot.x = window.innerWidth + dot.radius;
        if (dot.x > window.innerWidth + dot.radius) dot.x = -dot.radius;
        if (dot.y < -dot.radius) dot.y = canvasHeight + dot.radius;
        if (dot.y > canvasHeight + dot.radius) dot.y = -dot.radius;

        driftingContext.beginPath();
        driftingContext.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        driftingContext.fillStyle = `${dotColor} ${dot.opacity})`;
        driftingContext.fill();
      }

      requestAnimationFrame(animateDriftingDots);
    }

    window.addEventListener('resize', resizeDriftingCanvas);
    resizeDriftingCanvas();
  }

}

const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
cursorGlow.setAttribute('aria-hidden', 'true');
document.body.appendChild(cursorGlow);

window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;

  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
  cursorGlow.classList.add('visible');
});

window.addEventListener('pointerout', (event) => {
  if (!event.relatedTarget) cursorGlow.classList.remove('visible');
});