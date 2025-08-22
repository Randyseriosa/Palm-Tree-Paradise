/**
 * Drupal behavior for the Review Form.
 * Pure JS (no jQuery, no Bootstrap).
 */
(function (Drupal, once) {
  'use strict';

  function setError(container, input, show) {
    if (!container) return;
    if (show) {
      container.classList.add('show-error');
      if (input) input.classList.add('is-invalid');
    } else {
      container.classList.remove('show-error');
      if (input) input.classList.remove('is-invalid');
    }
  }

  function validateEmail(value) {
    // Simple and safe email pattern check
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function trapFocus(modal, firstFocusable, lastFocusable, e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === firstFocusable) {
      lastFocusable.focus();
      e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === lastFocusable) {
      firstFocusable.focus();
      e.preventDefault();
    }
  }

  Drupal.behaviors.reviewForm = {
    attach(context) {
      once('review-form', '#reviewForm', context).forEach(function (form) {
        const el = form; // shorthand

        // Elements
        const first = el.querySelector('#rf-first');
        const last = el.querySelector('#rf-last');
        const email = el.querySelector('#rf-email');
        const comments = el.querySelector('#rf-comments');
        const count = el.querySelector('#rf-count');
        const ratingHidden = el.querySelector('#rf-rating');
        const starsWrap = el.querySelector('#rf-stars');
        const starButtons = Array.from(el.querySelectorAll('.rf-star'));
        const cancelBtn = el.querySelector('#rf-cancel');

        const modal = document.getElementById('rf-modal');
        const modalClose = document.getElementById('rf-modal-close');

        // Live character counter
        function updateCount() {
          count.textContent = String(comments.value.length);
        }
        updateCount();
        comments.addEventListener('input', updateCount);

        // Star rating interactions
        let committed = 0;

        function paint(value) {
          starButtons.forEach((btn, i) => {
            btn.classList.toggle('is-filled', i < value);
          });
        }

        starButtons.forEach(btn => {
          btn.addEventListener('mouseenter', () => paint(Number(btn.dataset.value)));
          btn.addEventListener('mouseleave', () => paint(committed));
          btn.addEventListener('click', () => {
            committed = Number(btn.dataset.value);
            ratingHidden.value = committed;
            starButtons.forEach(b => b.setAttribute('aria-checked', String(Number(b.dataset.value) === committed)));
            paint(committed);
            // Clear error if any
            setError(starsWrap.parentElement, null, false);
          });

          // keyboard: left/right arrows
          btn.addEventListener('keydown', (e) => {
            const idx = starButtons.indexOf(btn);
            if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
              const next = starButtons[Math.min(idx + 1, starButtons.length - 1)];
              next.focus();
              e.preventDefault();
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
              const prev = starButtons[Math.max(idx - 1, 0)];
              prev.focus();
              e.preventDefault();
            } else if (e.key === ' ' || e.key === 'Enter') {
              btn.click();
              e.preventDefault();
            }
          });
        });

        // Cancel behavior
        cancelBtn.addEventListener('click', function () {
          if (history.length > 1) {
            history.back();
          } else {
            window.location.href = '/';
          }
        });

        // Form validation
        el.addEventListener('submit', function (e) {
          e.preventDefault();

          let valid = true;

          // First
          const firstWrap = first.closest('.rf-col') || first.closest('.rf-field');
          if (!first.value.trim()) {
            setError(firstWrap, first, true); valid = false;
          } else setError(firstWrap, first, false);

          // Last
          const lastWrap = last.closest('.rf-col') || last.closest('.rf-field');
          if (!last.value.trim()) {
            setError(lastWrap, last, true); valid = false;
          } else setError(lastWrap, last, false);

          // Email
          const emailWrap = email.closest('.rf-field');
          if (!validateEmail(email.value.trim())) {
            setError(emailWrap, email, true); valid = false;
          } else setError(emailWrap, email, false);

          // Rating
          const ratingWrap = starsWrap.closest('.rf-field');
          if (!ratingHidden.value) {
            setError(ratingWrap, null, true); valid = false;
          } else setError(ratingWrap, null, false);

          // Comments
          const commentsWrap = comments.closest('.rf-field');
          if (!comments.value.trim()) {
            setError(commentsWrap, comments, true); valid = false;
          } else setError(commentsWrap, comments, false);

          if (!valid) return;

          // Simulate successful submit (no backend requested)
          // You can replace this with a fetch() to your endpoint if needed.
          openModal();
          el.reset();
          committed = 0;
          ratingHidden.value = '';
          paint(0);
          updateCount();
        });

        // Modal open/close
        function openModal() {
          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
          // trap focus
          const focusables = modal.querySelectorAll('button, [href], input, textarea, [tabindex]:not([tabindex="-1"])');
          const firstF = focusables[0];
          const lastF = focusables[focusables.length - 1];
          function keyHandler(e) { trapFocus(modal, firstF, lastF, e); }
          modal.addEventListener('keydown', keyHandler);
          modal.dataset.keyHandler = '1';
          firstF.focus();

          function closeOnBackdrop(e) {
            if (e.target === modal) closeModal();
          }
          modal.addEventListener('click', closeOnBackdrop);
        }

        function closeModal() {
          modal.classList.remove('is-open');
          modal.setAttribute('aria-hidden', 'true');
          modalClose.blur();
        }

        modalClose.addEventListener('click', closeModal);
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
          }
        });
      });
    }
  };
})(Drupal, once);

(function (Drupal, once) {
  "use strict";

  Drupal.behaviors.reviewFormProof = {
    attach(context) {
      const form = once(
        "rf-proof",
        '[data-drupal-selector="webform-submission-resort-review-add-form"]',
        context
      ).shift();

      if (!form) return;

      // Add a banner
      const banner = document.createElement("div");
      banner.className = "rf-proof-banner";
      banner.textContent = "Review form assets loaded (Phase 2).";
      form.prepend(banner);

      console.log("[ReviewForm] Library attached (Phase 2).");
    },
  };
})(Drupal, once);

(function (Drupal) {
  "use strict";
  Drupal.behaviors.reviewFormPhase2 = {
    attach() {
      // Phase 2: no behavior yet. We’ll add stars/modal logic in Phase 4.
      // Keeping this file so the library shape is complete.
      // console.log('[ReviewForm] Library loaded (Phase 2).');
    }
  };
})(Drupal);
