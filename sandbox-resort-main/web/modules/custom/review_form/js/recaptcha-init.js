(function (Drupal, drupalSettings) {
  'use strict';
  // Called by Google API once it loads.
  window.reviewFormOnload = function () {
    var el = document.getElementById('recaptcha-container');
    if (el && window.grecaptcha) {
      grecaptcha.render(el, { sitekey: drupalSettings.review_form.site_key });
    }
  };
})(Drupal, drupalSettings);