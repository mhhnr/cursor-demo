import { validateContactForm } from './validation.js';

const form = document.getElementById('contact-form');
const success = document.getElementById('success-message');

function showErrors(errors) {
  ['name', 'email', 'phone', 'message'].forEach((field) => {
    const el = document.getElementById(`${field}-error`);
    el.textContent = errors[field] || '';
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  success.hidden = true;

  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value,
  };

  const result = validateContactForm(data);

  if (!result.valid) {
    showErrors(result.errors);
    return;
  }

  showErrors({});
  success.hidden = false;
  form.reset();
});
