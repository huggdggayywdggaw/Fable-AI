// Download link: the full https URL of the zip file.
// This is NOT a GitHub link.
const DOWNLOAD_URL = "https://filebin.net/ydofv2x1hjgqm106/Fable%20AI%20V1.0.1.7z";

// Optional page or folder with all versions. Leave "" to hide the button.
const DOWNLOAD_PAGE = "";

// What the download card shows.
const DOWNLOAD_FILE = "Fable AI V1.0.1.7z";
const DOWNLOAD_VERSION = "v1.0.1";
const DOWNLOAD_SIZE = "478 MB";

// Fable External, the Roblox external version. Full https link to the zip.
const EXTERNAL_URL = "https://gofile.io/d/okQ2uSg4";
const EXTERNAL_FILE = "Fable External v1.0.0.zip";
const EXTERNAL_VERSION = "v1.0.0";
const EXTERNAL_SIZE = "1.7 MB";

const finePointer = window.matchMedia('(pointer: fine)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Music. The file must be next to this page, named music.mp3. */
const audio = document.querySelector('#bgm');
const musicBtn = document.querySelector('#musicBtn');

let musicOn = false;

const setMusicState = (playing) => {
  musicOn = playing;
  musicBtn.classList.toggle('playing', playing);
  musicBtn.setAttribute('aria-pressed', String(playing));
  musicBtn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
  musicBtn.title = playing ? 'Pause music' : 'Play music';
  musicBtn.textContent = playing ? '❙❙' : '♪';
};

const playMusic = async (loud) => {
  try {
    await audio.play();
    setMusicState(true);
    musicBtn.classList.remove('error');
  } catch {
    setMusicState(false);
    if (loud) {
      musicBtn.classList.add('error');
      musicBtn.title = 'No music.mp3 file next to this page';
    }
  }
};

const stopMusic = () => {
  audio.pause();
  setMusicState(false);
};

/* Intro sounds. CC0 files from spritepilot.com/free-game-assets/sound-effects. */
const sfx = {};
const playSfx = (name, volume) => {
  let el = sfx[name];
  if (!el) {
    el = new Audio('sfx/' + name + '.mp3');
    el.preload = 'auto';
    sfx[name] = el;
  }
  el.volume = volume;
  try {
    el.currentTime = 0;
  } catch {}
  const run = el.play();
  if (run) run.catch(() => {});
};

/* Intro. Tap to enter, then a short load-up. */
window.introReady = true;

const intro = document.querySelector('#intro');
const introFill = document.querySelector('#introFill');
const introStatus = document.querySelector('#introStatus');
const introEnter = document.querySelector('#introEnter');

const startCursor = () => {
  const glow = document.querySelector('#cursorGlow');
  if (!glow || !finePointer) return;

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
      // The tap was a user gesture, so the music may start now.
      window.setTimeout(() => playMusic(false), 500);
    }, 620);
  };

  const enter = () => {
    if (entered) return;
    entered = true;
    introEnter.disabled = true;
    intro.classList.add('loading');
    playSfx('tap', 0.35);
    window.setTimeout(() => playSfx('menu-open', 0.3), 90);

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
      playSfx(percent === 100 ? 'confirm' : 'select', percent === 100 ? 0.4 : 0.18);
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

document.querySelector('#externalFile').textContent = EXTERNAL_FILE;
document.querySelector('#externalVersion').textContent = EXTERNAL_VERSION;
document.querySelector('#externalSize').textContent = EXTERNAL_SIZE;

const externalBtn = document.querySelector('#externalBtn');
if (EXTERNAL_URL) {
  externalBtn.href = EXTERNAL_URL;
} else {
  externalBtn.hidden = true;
}

musicBtn.addEventListener('click', () => {
  if (musicOn) stopMusic();
  else playMusic(true);
});

/* Volume slider, shown when the pointer is over the music button. */
const musicVol = document.querySelector('#musicVol');

const savedVolume = () => {
  try {
    const raw = localStorage.getItem('fable-volume');
    if (raw === null) return 35;
    const value = Number(raw);
    return value >= 0 && value <= 100 ? value : 35;
  } catch {
    return 35;
  }
};

const applyVolume = () => {
  audio.volume = Number(musicVol.value) / 100;
  musicVol.style.setProperty('--fill', musicVol.value + '%');
};

musicVol.value = String(savedVolume());
applyVolume();

musicVol.addEventListener('input', () => {
  applyVolume();
  try {
    localStorage.setItem('fable-volume', musicVol.value);
  } catch {}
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
