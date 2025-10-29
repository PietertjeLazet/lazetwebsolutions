
// --- Mobile nav with backdrop + scroll lock ---
let navBackdrop=null;
function ensureBackdrop(){
  if(!navBackdrop){
    navBackdrop=document.createElement('div');
    navBackdrop.className='backdrop';
    document.body.appendChild(navBackdrop);
    navBackdrop.addEventListener('click', closeMenu);
  }
}
function openMenu(){
  const nav=document.querySelector('.nav');
  const btn=document.querySelector('.nav-toggle');
  ensureBackdrop();
  if(nav){ nav.classList.add('open'); }
  if(btn){ btn.setAttribute('aria-expanded','true'); }
  if(navBackdrop){ navBackdrop.classList.add('show'); }
  document.body.style.overflow='hidden';
}
function closeMenu(){
  const nav=document.querySelector('.nav');
  const btn=document.querySelector('.nav-toggle');
  if(nav){ nav.classList.remove('open'); }
  if(btn){ btn.setAttribute('aria-expanded','false'); }
  if(navBackdrop){ navBackdrop.classList.remove('show'); }
  document.body.style.overflow='';
}
function toggleMenu(){
  const nav=document.querySelector('.nav');
  if(nav && nav.classList.contains('open')) closeMenu();
  else openMenu();
}
// Close on nav link click + ESC
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',closeMenu));
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(); });

// Mobile nav
);

// ---------- Cookie Consent & Analytics ----------
const ANALYTICS_SRC = 'https://plausible.io/js/script.js'; // Replace if using GA4
function loadAnalytics() {
  if (document.getElementById('analytics')) return;
  const s = document.createElement('script');
  s.defer = true;
  s.setAttribute('data-domain', 'jouwdomein.nl'); // Update to your domain
  s.src = ANALYTICS_SRC;
  s.id = 'analytics';
  document.head.appendChild(s);
}

function setConsent(val) {
  try { localStorage.setItem('analytics', val ? '1' : '0'); } catch(e) {}
}

function getConsent() {
  try { return localStorage.getItem('analytics'); } catch(e) { return null; }
}

function showCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner) { banner.hidden = false; banner.style.display = 'flex'; }
}

function hideCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (banner){ banner.hidden = true; banner.style.display = 'none'; }
}

function acceptAnalytics() {
  setConsent(true);
  hideCookieBanner();
  loadAnalytics();
  trackEvent('cookie_accept');
}

function denyAnalytics() {
  setConsent(false);
  hideCookieBanner();
  trackEvent('cookie_deny');
}

(function initConsent() {
  const pref = getConsent();
  if (pref === null) {
    showCookieBanner();
  } else if (pref === '1') {
    loadAnalytics();
  }
  document.addEventListener('DOMContentLoaded', () => {
    const acceptBtn = document.getElementById('cookieAcceptBtn');
    const denyBtn = document.getElementById('cookieDenyBtn');
    if (acceptBtn) acceptBtn.addEventListener('click', (e) => { e.preventDefault(); acceptAnalytics(); });
    if (denyBtn) denyBtn.addEventListener('click', (e) => { e.preventDefault(); denyAnalytics(); });
    const resetLink = document.getElementById('cookieResetLink');
    if (resetLink) {
      resetLink.addEventListener('click', (e) => {
        e.preventDefault();
        try { localStorage.removeItem('analytics'); } catch(e) {}
        showCookieBanner();
        const a = document.getElementById('analytics');
        if (a && a.parentNode) a.parentNode.removeChild(a);
      });
    }
  });
})();

// -------- Event Tracking --------
window.dataLayer = window.dataLayer || [];
function trackEvent(name, params={}) {
  if (typeof window.plausible === 'function') {
    window.plausible(name, { props: params });
  }
  window.dataLayer.push(Object.assign({ event: name }, params));
}

// ---------- Offerteformulier ----------
const form = document.getElementById('quoteForm');
const msg = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

function validEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return re.test(String(email).toLowerCase());
}

function validPhone(phone) {
  const re = /^\+?[0-9\s\-()]{8,20}$/;
  return re.test(String(phone));
}

async function sendForm(data, endpoint) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: data
  });
  return res;
}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!submitBtn) return;

    msg.textContent = '';
    const fd = new FormData(form);

    const email = fd.get('email') || '';
    const phone = fd.get('telefoon') || '';
    const honeypot = fd.get('_gotcha') || '';

    if (honeypot) { return; }

    if (!validEmail(email)) {
      msg.textContent = 'Vul een geldig e-mailadres in.';
      msg.style.color = '#ffb4b4';
      return;
    }
    if (!validPhone(phone)) {
      msg.textContent = 'Vul een geldig telefoonnummer in (bijv. +31 6 12345678).';
      msg.style.color = '#ffb4b4';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Versturen...';

    try {
      const endpoint = form.getAttribute('action');
      const res = await sendForm(fd, endpoint);

      if (res.ok) {
        trackEvent('lead_submit');
        window.location.href = 'bedankt.html';
      } else {
        msg.textContent = 'Er ging iets mis bij het verzenden. Probeer het later opnieuw.';
        msg.style.color = '#ffb4b4';
      }
    } catch (err) {
      msg.textContent = 'Netwerkfout. Controleer je verbinding en probeer opnieuw.';
      msg.style.color = '#ffb4b4';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Verzenden';
    }
  });
}

// Email rebuild (obfuscation)
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll(".js-mail").forEach(function(a){
    var u=a.getAttribute("data-user"), d=a.getAttribute("data-domain");
    if(u&&d){ a.setAttribute("href","mailto:"+u+"@"+d); a.textContent=u+"@"+d; }
  });
});


// Attach click listener (CSP-safe)
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.getElementById('navToggle')||document.querySelector('.nav-toggle');
  if(btn){ btn.addEventListener('click',toggleMenu); }
});


// --- Robust binder for mobile menu (retries until button exists) ---
(function(){
  function bind(){
    var btn=document.getElementById('navToggle')||document.querySelector('.nav-toggle');
    if(btn && typeof toggleMenu==='function'){
      if(!btn.dataset.bound){
        btn.addEventListener('click',toggleMenu);
        btn.dataset.bound='1';
      }
      return true;
    }
    return false;
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',bind);
  }else{
    bind();
  }
  var tries=0, t=setInterval(function(){
    if(bind()||tries++>40){ clearInterval(t); }
  }, 100);
})();
