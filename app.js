(() => {
  'use strict';
  const EMAIL = "sunwashauto17@gmail.com";
  let choice = "Full Auto Detailing";
  const prefix = "Hi SunWash Auto Services, I'd like a quote for {CHOICE} in Marion County.";
  const subjectPrefix = "Quote Request";
  const optBtns = Array.from(document.querySelectorAll('[data-choice]'));
  const pickBtns = Array.from(document.querySelectorAll('[data-pick]'));
  const noteInput = document.getElementById('note-input');
  const preview = document.getElementById('msg-preview');
  const emailLink = document.getElementById('email-link');
  function sync() {
    const note = noteInput ? noteInput.value.trim() : '';
    const extra = note ? ' Details: ' + note : '';
    const msg = prefix.replace('{CHOICE}', choice) + extra;
    if (preview) preview.textContent = msg;
    if (emailLink) emailLink.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subjectPrefix + ': ' + choice) + '&body=' + encodeURIComponent(msg);
    for (const b of optBtns) b.setAttribute('aria-pressed', String(b.dataset.choice === choice));
  }
  for (const b of optBtns) b.addEventListener('click', () => { choice = b.dataset.choice; sync(); });
  for (const b of pickBtns) b.addEventListener('click', () => { choice = b.dataset.pick; sync(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); });
  if (noteInput) noteInput.addEventListener('input', sync);
  sync();
})();
