// Download link: the full https URL of the zip file.
// This is NOT a GitHub link.
const DOWNLOAD_URL = "https://www.mediafire.com/file/ht6yp4yf3eb7bx4/Fable+AI+v1.zip/file";

// Optional page or folder with all versions. Leave "" to hide the button.
const DOWNLOAD_PAGE = "";

// What the download card shows.
const DOWNLOAD_FILE = "Fable AI v1.zip";
const DOWNLOAD_VERSION = "v1";
const DOWNLOAD_SIZE = "47.62 MB";

const downloadBtn = document.querySelector('#downloadBtn');
const downloadPage = document.querySelector('#downloadPage');
const downloadWarning = document.querySelector('#downloadWarning');

document.querySelector('#dlFile').textContent = DOWNLOAD_FILE;
document.querySelector('#dlVersion').textContent = DOWNLOAD_VERSION;
document.querySelector('#dlSize').textContent = DOWNLOAD_SIZE;

if (DOWNLOAD_URL) {
  downloadBtn.href = DOWNLOAD_URL;
  downloadBtn.target = '_blank';
  downloadBtn.rel = 'noopener';
} else {
  downloadWarning.hidden = false;
  downloadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    downloadWarning.scrollIntoView({ block: 'center' });
  });
}

if (DOWNLOAD_PAGE) {
  downloadPage.href = DOWNLOAD_PAGE;
  downloadPage.target = '_blank';
  downloadPage.rel = 'noopener';
  downloadPage.hidden = false;
}

/* Cursor glow. A small light follows the mouse and eases behind it. */
const glow = document.querySelector('#cursorGlow');
const finePointer = window.matchMedia('(pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (glow && finePointer && !reduceMotion) {
  document.documentElement.classList.add('cursor-none');

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    glow.classList.add('on');
  });

  document.addEventListener('pointerover', (event) => {
    const hot = event.target instanceof Element && !!event.target.closest('a, button');
    glow.classList.toggle('hot', hot);
  });

  window.addEventListener('pointerdown', () => glow.classList.add('click'));
  window.addEventListener('pointerup', () => glow.classList.remove('click'));

  const follow = () => {
    x += (targetX - x) * 0.22;
    y += (targetY - y) * 0.22;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    requestAnimationFrame(follow);
  };
  follow();
}

/* Music. The file must be next to this page, named music.mp3. */
const audio = document.querySelector('#bgm');
const musicBtn = document.querySelector('#musicBtn');

musicBtn.addEventListener('click', async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicBtn.classList.add('playing');
      musicBtn.classList.remove('error');
      musicBtn.setAttribute('aria-label', 'Pause music');
      musicBtn.title = 'Pause music';
    } catch {
      musicBtn.classList.add('error');
      musicBtn.title = 'Add a music.mp3 file next to this page';
    }
  } else {
    audio.pause();
    musicBtn.classList.remove('playing');
    musicBtn.setAttribute('aria-label', 'Play music');
    musicBtn.title = 'Play music';
  }
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('#nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
