import emailjs from '@emailjs/browser';

// EmailJS public key: meant to be visible in the page.
const PUBLIC_KEY = 'user_2VZT14aZocQVYvGkIImPa';

export function setupContactForm() {
  const form = document.querySelector('#contact-form');
  const button = document.querySelector('#submit');
  const status = document.querySelector('#submitText');
  const { name, from_name: email, message } = form.elements;

  // "required" alone accepts a message of spaces.
  message.addEventListener('input', () => message.setCustomValidity(message.value.trim() ? '' : 'blank'));

  document.querySelector('#contactModal').addEventListener('hidden.bs.modal', () => (status.textContent = ''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;
    button.disabled = true;
    const params = {
      app_name: 'Connect4U',
      from_name: email.value,
      to_name: 'aarshoza@gmail.com',
      message: message.value,
      name: name.value,
    };
    try {
      await emailjs.send('service_vm0usri', 'template_2bdwvqv', params, { publicKey: PUBLIC_KEY });
      form.reset();
      form.classList.remove('was-validated');
      status.textContent = 'Sit back and relax, your email is sent';
      status.className = 'text-success';
    } catch {
      status.textContent = 'Cannot send email, please try again after some time';
      status.className = 'text-danger';
    }
    button.disabled = false;
    // Disabling the button drops keyboard focus, which would stop Escape closing a dialog.
    if (document.activeElement === document.body) button.focus();
  });
}
