// Skills carousel: the cards scroll slowly sideways forever, pause on hover,
// and the Previous/Next buttons slide one card at a time.
//
// The cards are copied once, so when the first set has scrolled out of view
// the copy is right behind it and the loop has no gap.

const slider = document.querySelector('.skills-slider');
const track = document.querySelector('.skills-track');

if (slider && track) {
  const SPEED = 40; // automatic scroll speed in pixels per second

  const cards = [...track.children];
  cards.forEach((card) => {
    const copy = card.cloneNode(true);
    // Screen readers should only read each skill once.
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
  });

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  let offset = 0; // how far the track has moved left, in pixels
  let target = null; // where a button click is sliding to
  let paused = false;
  let last = performance.now();

  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
  // Width of one card plus the gap after it: one "step" for the buttons.
  const step = () => cards[0].offsetWidth + gap();
  // Width of one full set of cards: after this, the copies look identical.
  const loopWidth = () => step() * cards.length;

  // Keep offset inside one set of cards, so the loop never runs out.
  function wrap() {
    const width = loopWidth();
    if (offset >= width) {
      offset -= width;
      if (target !== null) target -= width;
    } else if (offset < 0) {
      offset += width;
      if (target !== null) target += width;
    }
  }

  function tick(now) {
    const seconds = Math.min((now - last) / 1000, 0.1);
    last = now;

    if (target !== null) {
      // Ease towards the card the button picked.
      offset += (target - offset) * Math.min(1, seconds * 8);
      if (Math.abs(target - offset) < 0.5) {
        offset = target;
        target = null;
      }
    } else if (!paused && !reduceMotion) {
      offset += SPEED * seconds;
    }

    wrap();
    track.style.transform = `translateX(${-offset}px)`;
    requestAnimationFrame(tick);
  }

  // Line up with the next or previous card edge.
  function nextSlide() {
    const from = target ?? offset;
    target = (Math.floor(from / step() + 0.01) + 1) * step();
  }

  function prevSlide() {
    const from = target ?? offset;
    target = (Math.ceil(from / step() - 0.01) - 1) * step();
  }

  slider.querySelector('.next-slide').addEventListener('click', nextSlide);
  slider.querySelector('.prev-slide').addEventListener('click', prevSlide);

  // Stop while the mouse is over the carousel or its buttons,
  // or while something in it has keyboard focus.
  slider.addEventListener('mouseenter', () => (paused = true));
  slider.addEventListener('mouseleave', () => (paused = false));
  slider.addEventListener('focusin', () => (paused = true));
  slider.addEventListener('focusout', () => (paused = false));

  requestAnimationFrame(tick);
}
