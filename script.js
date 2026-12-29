const theme = document.querySelector('#theme');
const back = document.querySelector('#back');
const form = document.querySelector('form');
const email = form.elements.email;
const statusLine = document.querySelector('#status');

theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
});

function showBack() {
  back.hidden = window.scrollY < 250;
}
window.addEventListener('scroll', showBack, {passive:true});
showBack();

form.noValidate = true;
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!email.validity.valid) {
    email.setAttribute('aria-invalid', 'true');
    statusLine.textContent = email.validity.valueMissing
      ? 'Enter your email address.'
      : 'Use an email address like name@example.com.';
    email.focus();
    return;
  }
  if (!form.reportValidity()) return;
  statusLine.textContent = 'Preview only. Nothing sent.\n' +
    form.elements.name.value + ': ' + form.elements.message.value;
});
form.addEventListener('input', () => {
  email.removeAttribute('aria-invalid');
  statusLine.textContent = 'Local preview only. Nothing is sent.';
});
