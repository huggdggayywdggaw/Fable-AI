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
