import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './style.css';
import { Collapse } from 'bootstrap';
import { setupContactForm } from './contact.js';

document.querySelector('#year').textContent = new Date().getFullYear();

// Close the phone menu after picking a section.
const menu = document.querySelector('#navbarCollapse');
for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) Collapse.getOrCreateInstance(menu).hide();
  });
}

setupContactForm();
