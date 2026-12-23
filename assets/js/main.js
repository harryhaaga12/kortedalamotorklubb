/* Kortedala Motorklubb – liten interaktivitet */
(() => {
  'use strict';

  // Årtal i sidfot
  const ar = document.getElementById('ar');
  if (ar) ar.textContent = String(new Date().getFullYear());

  // Mobilmeny
  const knapp = document.getElementById('menyknapp');
  const meny = document.getElementById('meny');
  if (!knapp || !meny) return;

  knapp.addEventListener('click', () => {
    const oppen = meny.classList.toggle('oppna');
    knapp.setAttribute('aria-expanded', String(oppen));
    knapp.setAttribute('aria-label', oppen ? 'Stäng meny' : 'Öppna meny');
  });

  meny.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      meny.classList.remove('oppna');
      knapp.setAttribute('aria-expanded', 'false');
      knapp.setAttribute('aria-label', 'Öppna meny');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && meny.classList.contains('oppna')) {
      meny.classList.remove('oppna');
      knapp.setAttribute('aria-expanded', 'false');
      knapp.setAttribute('aria-label', 'Öppna meny');
      knapp.focus();
    }
  });
})();
