const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const recognitionCards = document.querySelectorAll('.recognition-card');
const canTiltCards = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canTiltCards) {
  recognitionCards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const tiltX = ((x / bounds.width) - 0.5) * 4;
      const tiltY = ((y / bounds.height) - 0.5) * -4;

      card.style.setProperty('--pointer-x', `${x}px`);
      card.style.setProperty('--pointer-y', `${y}px`);
      card.style.setProperty('--tilt-x', `${tiltX}deg`);
      card.style.setProperty('--tilt-y', `${tiltY}deg`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
}

const portraitImages = [...document.querySelectorAll('.portrait-image')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (portraitImages.length > 1 && !reducedMotion) {
  let activePortrait = Math.max(0, portraitImages.findIndex(image => image.classList.contains('is-active')));
  window.setInterval(() => {
    portraitImages[activePortrait].classList.remove('is-active');
    activePortrait = (activePortrait + 1) % portraitImages.length;
    portraitImages[activePortrait].classList.add('is-active');
  }, 6500);
}

if (!reducedMotion) {
  document.querySelectorAll('.recognition-slideshow').forEach(slideshow => {
    const images = [...slideshow.querySelectorAll('.recognition-image')];
    if (images.length < 2) return;

    let activeImage = Math.max(0, images.findIndex(image => image.classList.contains('is-active')));
    let timer = null;
    const advance = () => {
      images[activeImage].classList.remove('is-active');
      activeImage = (activeImage + 1) % images.length;
      images[activeImage].classList.add('is-active');
    };
    const start = () => {
      if (timer === null) timer = window.setInterval(advance, 6200);
    };
    const stop = () => {
      if (timer !== null) window.clearInterval(timer);
      timer = null;
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), {
        threshold: 0.25
      });
      observer.observe(slideshow);
    } else {
      start();
    }
  });
}
