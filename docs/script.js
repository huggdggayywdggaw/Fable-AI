// Download link: the full https URL of the zip file.
// This is NOT a GitHub link.
const DOWNLOAD_URL = "https://www.mediafire.com/file/ht6yp4yf3eb7bx4/Fable+AI+v1.zip/file";

// Optional page or folder with all versions. Leave "" to hide the button.
const DOWNLOAD_PAGE = "";

// What the download card shows.
const DOWNLOAD_FILE = "Fable AI v1.zip";
const DOWNLOAD_VERSION = "v1";
const DOWNLOAD_SIZE = "47.62 MB";

const finePointer = window.matchMedia('(pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Intro. Tap to enter, then a short load-up. */
window.introReady = true;

const intro = document.querySelector('#intro');
const introFill = document.querySelector('#introFill');
const introStatus = document.querySelector('#introStatus');
const introEnter = document.querySelector('#introEnter');

const startCursor = () => {
  const glow = document.querySelector('#cursorGlow');
  if (!glow || !finePointer || reduceMotion) return;

  document.documentElement.classList.add('cursor-none');

  // Whole pixels stop the star from shimmering on scaled displays.
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const snap = (value) => Math.round(value * dpr) / dpr;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let x = targetX;
  let y = targetY;
  let scale = 1;
  let hot = false;
  let pressed = false;

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    glow.classList.add('on');
  }, { passive: true });

  document.addEventListener('pointerover', (event) => {
    hot = event.target instanceof Element && !!event.target.closest('a, button');
  });

  window.addEventListener('pointerdown', () => {
    pressed = true;
  }, true);

  window.addEventListener('pointerup', () => {
    pressed = false;
  }, true);

  window.addEventListener('pointercancel', () => {
    pressed = false;
  }, true);

  document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('on'));
  window.addEventListener('blur', () => {
    pressed = false;
    glow.classList.remove('on');
  });

  const follow = () => {
    x += (targetX - x) * 0.35;
    y += (targetY - y) * 0.35;

    // One transform does the position and the size. No CSS transition fights it.
    const want = pressed ? 0.82 : hot ? 1.35 : 1;
    scale += (want - scale) * 0.25;

    glow.style.transform = `translate3d(${snap(x)}px,${snap(y)}px,0) scale(${scale.toFixed(3)})`;
    requestAnimationFrame(follow);
  };
  follow();
};

if (intro) {
  const queue = [
    [14, 'mounting modules'],
    [42, 'reading input path'],
    [68, 'checking overlay hooks'],
    [88, 'warming the viewport'],
    [100, 'ready']
  ];
  let entered = false;

  const finish = () => {
    intro.classList.add('out');
    window.setTimeout(() => {
      document.documentElement.classList.remove('intro-on');
      intro.remove();
      startCursor();
    }, 620);
  };

  const enter = () => {
    if (entered) return;
    entered = true;
    introEnter.disabled = true;
    intro.classList.add('loading');

    if (reduceMotion) {
      introFill.style.width = '100%';
      introStatus.textContent = 'ready';
      finish();
      return;
    }

    let i = 0;
    const step = () => {
      if (i >= queue.length) {
        window.setTimeout(finish, 240);
        return;
      }
      const [percent, label] = queue[i];
      introFill.style.width = percent + '%';
      introStatus.textContent = label;
      window.setTimeout(step, i === 0 ? 280 : 360 + Math.random() * 200);
      i += 1;
    };
    step();
  };

  introEnter.addEventListener('click', enter);
  intro.addEventListener('click', enter);
  document.addEventListener('keydown', enter);
  introEnter.focus({ preventScroll: true });
}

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

// Pages opened with no intro (file:// guard or a removed node) still get the star.
if (!intro) startCursor();
