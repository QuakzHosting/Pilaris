/*
 * First-party cookie consent for Pilaris public pages.
 * Stores only the visitor's choice in localStorage (no cookie, no network call)
 * and updates Google Consent Mode v2 signals that are set to "denied" in <head>.
 * Loaded with defer after the banner markup on every page.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'pilaris_consent_v1';
  var banner = document.getElementById('cookie-banner');
  if (!banner) return;

  function readChoice() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveChoice(choice) {
    try { localStorage.setItem(STORAGE_KEY, choice); } catch (e) { /* storage may be blocked */ }
  }

  function applyConsent(choice) {
    window.pilarisConsent = choice;
    if (typeof window.gtag !== 'function') return;
    if (choice === 'all') {
      window.gtag('consent', 'update', {
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
        analytics_storage: 'granted'
      });
    } else {
      window.gtag('consent', 'update', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied'
      });
    }
  }

  var stored = readChoice();
  if (stored === 'all' || stored === 'essential') {
    applyConsent(stored);
    banner.hidden = true;
  } else {
    banner.hidden = false;
  }

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-cookie-choice]');
    if (!button) return;
    var choice = button.getAttribute('data-cookie-choice');
    saveChoice(choice);
    applyConsent(choice);
    banner.hidden = true;
  });

  document.querySelectorAll('[data-cookie-settings]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      banner.hidden = false;
      var first = banner.querySelector('[data-cookie-choice]');
      if (first) first.focus();
    });
  });
})();
