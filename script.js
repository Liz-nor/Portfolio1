import toast from './toast.js';
import './carousel.js';
import './typing.js';
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const githubBtn = document.querySelector('button.github-icon');
const githubIcon = document.querySelector('.socials .github-icon');
const linkedinIcon = document.querySelector('.linkedin-icon');
const form = document.querySelector('form');
const submitBtn = document.querySelector('.contact-btn');

const handleSubmit = (e) => {
  e.preventDefault();

  const params = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value,
  };

  submitBtn.textContent = 'Sending...';
  const serviceID = 'service_fsg9si6';
  const templateID = 'template_6kt7bmf';

  emailjs.send(serviceID, templateID, params).then(
    () => {
      document.getElementById('name').value = '';
      document.getElementById('email').value = '';
      document.getElementById('message').value = '';
      submitBtn.textContent = 'Send';
      toast('Message sent successfully!', 'success');
    },
    (err) => {
      submitBtn.textContent = 'Send';
      toast('Error:' + JSON.stringify(err), 'failure');
    },
  );
};

if (form) {
  form.addEventListener('submit', handleSubmit);
}

if (menuIcon) {
  menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
  };
}

if (githubBtn) {
  githubBtn.onclick = () => {
    window.open('https://github.com/Liz-nor');
  };
}

if (githubIcon) {
  githubIcon.onclick = () => {
    window.open('https://github.com/Liz-nor');
  };
}

if (linkedinIcon) {
  linkedinIcon.onclick = () => {
    window.open('https://www.linkedin.com/in/lise-ervik-9b688b237/');
  };
}
