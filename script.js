// Keep every link accessible when JavaScript is unavailable.
document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');
menuButton.hidden = false;
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    menuButton.focus();
  }
});


// Client-side contact form demonstration: no data is sent or stored.
const contactForm = document.querySelector('#contact-draft-form');
if (contactForm) {
  const feedback = document.querySelector('#form-feedback');
  const result = document.querySelector('#draft-result');
  const output = document.querySelector('#draft-output');
  const copy = document.querySelector('#copy-draft');
  // An edited form must never offer an outdated draft for copying.
  contactForm.addEventListener('input', () => {
    result.hidden = true;
    output.textContent = '';
    feedback.textContent = '';
  });
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const message = contactForm.elements.message.value.trim();
    if (!name || !email || message.length < 10) {
      feedback.textContent = 'Enter your name, a valid email, and a message of at least 10 characters.';
      return;
    }
    output.textContent = 'From: ' + name + '\nEmail: ' + email + '\n\n' + message;
    result.hidden = false;
    feedback.textContent = 'Your draft is ready. It has not been sent or stored.';
    result.scrollIntoView({block: 'nearest'});
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(output.textContent);
      feedback.textContent = 'Message copied. No information was sent or stored by this website.';
    } catch {
      feedback.textContent = 'Select and copy the prepared message above. Clipboard access is unavailable.';
    }
  });
  // Enable only after the client-side submission handler is installed.
  contactForm.querySelectorAll("input, textarea, button[type=submit]").forEach((control) => {
    control.disabled = false;
  });
}
