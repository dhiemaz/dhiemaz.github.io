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
