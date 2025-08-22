<?php

namespace Drupal\paradise_resort_review\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;

/**
 * Review Controller.
 */
class ReviewController extends ControllerBase {

  /**
   * Handle AJAX form submission.
   */
  public function ajaxSubmit(Request $request) {
    // This method can be used for additional AJAX handling if needed
    // The main form submission is handled by the Form class
    return new JsonResponse(['success' => TRUE]);
  }

}