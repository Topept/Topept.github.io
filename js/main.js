const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    // toggle() devolve true se a classe ficou adicionada
    const isOpen = menu.classList.toggle('open');
    menuBtn.classList.toggle('ativo', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      menuBtn.classList.remove('ativo');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}


const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const category = button.dataset.filter;

    // .ativo é para o CSS, o aria-pressed é para os leitores de ecrã
    filterButtons.forEach(function (btn) {
      btn.classList.toggle('ativo', btn === button);
      btn.setAttribute('aria-pressed', btn === button);
    });

    projectCards.forEach(function (card) {
      const show = category === 'all' || card.dataset.category === category;
      card.classList.toggle('escondido', !show);
    });
  });
});


// Os clips curtos tocam sozinhos, exceto para quem pediu menos movimento no sistema
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(function (video) {
    video.pause();
    video.removeAttribute('autoplay');
  });
}


const copyBtn = document.querySelector('#copy-email');

if (copyBtn) {
  copyBtn.addEventListener('click', function () {
    navigator.clipboard.writeText(copyBtn.dataset.email).then(function () {
      copyBtn.textContent = 'Copied!';
      setTimeout(function () {
        copyBtn.textContent = 'Copy';
      }, 2000);
    });
  });
}
