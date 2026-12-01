const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', function () {
    // toggle() returns true when the class was added
    const isOpen = menu.classList.toggle('open');
    menuBtn.classList.toggle('active', isOpen);
    menuBtn.setAttribute('aria-expanded', isOpen);
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      menuBtn.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}


// Short clips play on their own, except for people who asked their system for less motion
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
