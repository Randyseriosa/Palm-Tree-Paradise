(function () {
  'use strict';

  // Called by Google's JS once the token is issued.
  // We remove the g-recaptcha class to avoid re-triggering, then submit the form.
  window.reviewFormRecaptchaVerified = function () {
    var btn = document.querySelector('.g-recaptcha[data-callback="reviewFormRecaptchaVerified"]');
    if (!btn) return;
    btn.classList.remove('g-recaptcha');
    var form = btn.closest('form');
    if (form) form.submit();
  };
})();
