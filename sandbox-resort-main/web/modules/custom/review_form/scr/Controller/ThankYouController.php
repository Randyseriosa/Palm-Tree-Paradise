<?php

namespace Drupal\review_form\Controller;

use Drupal\Core\Controller\ControllerBase;

class ThankYouController extends ControllerBase {
  public function build() {
    return [
      '#type' => 'container',
      'title' => ['#markup' => '<h2>Thank you!</h2>'],
      'body' => ['#markup' => '<p>Your review was submitted successfully and will be reviewed by our staff.</p>'],
    ];
  }
}
