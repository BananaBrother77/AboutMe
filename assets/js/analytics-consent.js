const CONSENT_KEY = 'yomi-consent';
const LEGACY_CONSENT_KEY = 'cookie-consent';
const YOMI_SITE = '2a38be8937021b7ba39e64d14a1b6a67';
const YOMI_SLUG = 'lavender-celery-jelly';

const banner = document.getElementById('analyticsBanner');
const analyticsSwitch = document.getElementById('privacyToggleBtn');

let yomiScript;
let unsavedChoice;

function getChoice() {
  if (unsavedChoice) return unsavedChoice;

  try {
    const choice = localStorage.getItem(CONSENT_KEY);
    if (choice === 'accepted' || choice === 'declined') return choice;

    if (localStorage.getItem(LEGACY_CONSENT_KEY) === 'declined')
      return 'declined';
  } catch {}

  return null;
}

function setChoice(choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
    unsavedChoice = undefined;
  } catch {
    unsavedChoice = choice;
  }

  syncConsent();
}

function loadYomi() {
  if (yomiScript) return;

  const script = document.createElement('script');
  script.src = 'https://maximerix.dev/assets/js/yomi.js';
  script.async = true;
  script.dataset.yomiSite = YOMI_SITE;
  script.dataset.yomiSlug = YOMI_SLUG;
  script.addEventListener(
    'error',
    () => {
      script.remove();
      yomiScript = undefined;
    },
    { once: true },
  );

  yomiScript = script;
  document.head.appendChild(script);
}

function clearYomiSession() {
  try {
    sessionStorage.removeItem('yomi-session');
    sessionStorage.removeItem('yomi-queue-' + YOMI_SITE);
    sessionStorage.removeItem('yomi-slug-' + YOMI_SITE);
  } catch {}
}

function syncConsent() {
  const choice = getChoice();
  const enabled = choice === 'accepted';

  banner.classList.toggle('show', choice === null);
  analyticsSwitch.classList.toggle('is-on', enabled);
  analyticsSwitch.setAttribute('aria-checked', String(enabled));

  if (enabled) {
    loadYomi();
  } else {
    clearYomiSession();
    if (yomiScript) {
      window.location.reload();
    }
  }
}

document.getElementById('acceptAnalyticsBtn').addEventListener('click', () => {
  setChoice('accepted');
});
document.getElementById('declineAnalyticsBtn').addEventListener('click', () => {
  setChoice('declined');
});
analyticsSwitch.addEventListener('click', () => {
  setChoice(getChoice() === 'accepted' ? 'declined' : 'accepted');
});

window.addEventListener('storage', (event) => {
  if (event.key === CONSENT_KEY || event.key === null) syncConsent();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) syncConsent();
});

syncConsent();
