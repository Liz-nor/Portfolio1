// Typewriter effect under the name on the front page.
// Edit this list to change the titles. If you do, also update the
// hidden screen-reader text in the .roles paragraph in index.html.
const roles = [
  'Front-End Developer',
  'Registered Nurse',
  'Creative Problem Solver',
  'Health Tech Enthusiast',
  'Lifelong Learner',
];

const TYPE_SPEED = 90; // ms per letter when typing
const DELETE_SPEED = 45; // ms per letter when deleting
const HOLD_TIME = 1800; // ms a finished title stays before it is deleted
const NEXT_DELAY = 400; // ms of blank before the next title starts

const typed = document.querySelector('.typed');

if (typed) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  let roleIndex = 0;

  if (reduceMotion) {
    // No typing animation: just swap the whole title every few seconds.
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      typed.textContent = roles[roleIndex];
    }, HOLD_TIME + 1500);
  } else {
    let letters = roles[0].length; // the first title is already in the HTML
    let deleting = true;

    const step = () => {
      const role = roles[roleIndex];
      typed.textContent = role.slice(0, letters);

      if (!deleting && letters === role.length) {
        // Finished typing: wait, then start deleting.
        deleting = true;
        setTimeout(step, HOLD_TIME);
      } else if (deleting && letters === 0) {
        // Finished deleting: move to the next title.
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(step, NEXT_DELAY);
      } else {
        letters += deleting ? -1 : 1;
        setTimeout(step, deleting ? DELETE_SPEED : TYPE_SPEED);
      }
    };

    setTimeout(step, HOLD_TIME);
  }
}
