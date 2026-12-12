/* Stepwell Financial: visitor counting, OFF until a GA4 Measurement ID is filled in below.
   While GA4_ID is empty this file loads nothing, sets no cookies and sends nothing.
   To turn it on: run  bash scripts/enable-ga4.sh G-XXXXXXXXXX  (it fills the ID and opens the
   page security rules (CSP) for Google Analytics), and update the privacy page wording first.
   Events: calculator_use (once per page), shop_click (tpt / classful), app_open, form_submit. */
(function () {
  'use strict';
  var GA4_ID = '';
  if (!GA4_ID) { window.swTrack = function () {}; return; }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
  document.head.appendChild(s);

  function track(name, params) { try { window.gtag('event', name, params || {}); } catch (e) {} }
  window.swTrack = track;
  var page = location.pathname;

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/teacherspayteachers\.com/i.test(href)) track('shop_click', { store: 'tpt', page: page, link_url: href });
    else if (/classful\.com/i.test(href)) track('shop_click', { store: 'classful', page: page, link_url: href });
    else if (/app\.stepwellfinancial\.com/i.test(href)) track('app_open', { page: page });
  }, true);

  var used = false;
  function calcUse(ev) {
    if (used) return;
    var t = ev.target;
    if (!t || !t.closest || !t.closest('form, .calculator, [data-calculator], #calculator')) return;
    used = true;
    track('calculator_use', { calculator: page });
  }
  document.addEventListener('input', calcUse, true);
  document.addEventListener('change', calcUse, true);

  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    track('form_submit', { page: page, form_id: (f && f.id) || '' });
  }, true);
})();
