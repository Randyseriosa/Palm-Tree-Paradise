(function ($, Drupal) {
  'use strict';

  Drupal.behaviors.paradiseReviewForm = {
    attach: function (context, settings) {
      var $form = $('#reviewForm', context);
      if (!$form.length) return;

      var $first = $('#rf-first', $form);
      var $last = $('#rf-last', $form);
      var $email = $('#rf-email', $form);
      var $comments = $('#rf-comments', $form);
      var $count = $('#rf-count', $form);
      var $ratingHidden = $('#rf-rating', $form);
      var $starsWrap = $('#rf-stars', $form);
      var $starButtons = $('.rf-star', $form);

      // Character counter
      function updateCount() {
        $count.text($comments.val().length);
      }
      updateCount();
      $comments.on('input', updateCount);

      // Star rating functionality
      var committed = 0;
      
      function paintStars(value) {
        $starButtons.each(function(index) {
          var $star = $(this);
          if (index < value) {
            $star.css('color', '#f5c518').addClass('is-filled');
          } else {
            $star.css('color', '#c9ced6').removeClass('is-filled');
          }
        });
      }

      $starButtons.each(function() {
        var $btn = $(this);
        
        $btn.on('mouseenter', function() {
          paintStars(parseInt($btn.data('value')));
        });
        
        $btn.on('mouseleave', function() {
          paintStars(committed);
        });
        
        $btn.on('click', function(e) {
          e.preventDefault();
          committed = parseInt($btn.data('value'));
          $ratingHidden.val(committed);
          
          $starButtons.each(function() {
            var $star = $(this);
            $star.attr('aria-checked', 
              parseInt($star.data('value')) === committed ? 'true' : 'false'
            );
          });
          
          paintStars(committed);
          setError($starsWrap.closest('.rf-field'), null, false);
        });
        
        // Keyboard navigation
        $btn.on('keydown', function(e) {
          var index = $starButtons.index($btn);
          
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            $starButtons.eq(Math.min(index + 1, $starButtons.length - 1)).focus();
            e.preventDefault();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            $starButtons.eq(Math.max(index - 1, 0)).focus();
            e.preventDefault();
          } else if (e.key === ' ' || e.key === 'Enter') {
            $btn.click();
            e.preventDefault();
          }
        });
      });

      // Error handling
      function setError($container, $input, show) {
        if (!$container.length) return;
        
        if (show) {
          $container.addClass('show-error');
          if ($input) $input.addClass('is-invalid');
        } else {
          $container.removeClass('show-error');
          if ($input) $input.removeClass('is-invalid');
        }
      }

      // Form validation
      function validateForm() {
        var valid = true;

        // First name
        if (!$first.val().trim()) {
          setError($first.closest('.rf-col'), $first, true);
          valid = false;
        } else {
          setError($first.closest('.rf-col'), $first, false);
        }

        // Last name
        if (!$last.val().trim()) {
          setError($last.closest('.rf-col'), $last, true);
          valid = false;
        } else {
          setError($last.closest('.rf-col'), $last, false);
        }

        // Email
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test($email.val().trim())) {
          setError($email.closest('.rf-field'), $email, true);
          valid = false;
        } else {
          setError($email.closest('.rf-field'), $email, false);
        }

        // Rating
        if (!$ratingHidden.val()) {
          setError($starsWrap.closest('.rf-field'), null, true);
          valid = false;
        } else {
          setError($starsWrap.closest('.rf-field'), null, false);
        }

        // Comments
        if (!$comments.val().trim()) {
          setError($comments.closest('.rf-field'), $comments, true);
          valid = false;
        } else {
          setError($comments.closest('.rf-field'), $comments, false);
        }

        return valid;
      }

      // Success modal
      window.showSuccessModal = function() {
        // Reset form
        $form[0].reset();
        committed = 0;
        $ratingHidden.val('');
        paintStars(0);
        updateCount();
        
        // Show modal (you can customize this)
        alert('Thank you! Your review has been submitted successfully.');
      };
    }
  };

})(jQuery, Drupal);