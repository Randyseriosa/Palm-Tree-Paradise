<?php

namespace Drupal\review_submit\Controller;

use Drupal\Core\Controller\ControllerBase;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\DependencyInjection\ContainerInterface;

class ReviewSubmitController extends ControllerBase {

  protected $httpClient;
  protected $settings;

  public static function create(ContainerInterface $container) {
    $instance = new static();
    $instance->httpClient = $container->get('http_client');
    $instance->settings = $container->get('settings');
    return $instance;
  }

  public function submit(Request $request): JsonResponse {
    $first = trim((string) $request->request->get('first_name'));
    $last = trim((string) $request->request->get('last_name'));
    $email = trim((string) $request->request->get('email'));
    $rating = (int) $request->request->get('rating');
    $comments = trim((string) $request->request->get('comments'));
    $token = (string) $request->request->get('g-recaptcha-response');

    // Basic server-side validation
    if (!$first || !$last || !filter_var($email, FILTER_VALIDATE_EMAIL) || $rating < 1 || $rating > 5 || !$comments) {
      return new JsonResponse(['ok' => false, 'error' => 'Invalid input'], 400);
    }

    if (!$token) {
      return new JsonResponse(['ok' => false, 'error' => 'Missing reCAPTCHA token'], 400);
    }

    // Get secret from settings.php: $settings['recaptcha_secret'] = 'YOUR_SECRET';
    $secret = $this->settings->get('recaptcha_secret');
    if (empty($secret)) {
      return new JsonResponse(['ok' => false, 'error' => 'reCAPTCHA not configured'], 500);
    }

    // Verify with Google
    try {
      $response = $this->httpClient->post('https://www.google.com/recaptcha/api/siteverify', [
        'form_params' => [
          'secret' => $secret,
          'response' => $token,
          'remoteip' => $request->getClientIp(),
        ],
        'timeout' => 5,
      ]);
      $payload = json_decode((string) $response->getBody(), true);

      if (empty($payload['success'])) {
        return new JsonResponse(['ok' => false, 'error' => 'Failed reCAPTCHA validation'], 400);
      }
    }
    catch (\Throwable $e) {
      return new JsonResponse(['ok' => false, 'error' => 'Verification error'], 500);
    }

    // TODO: Persist the review (e.g., save to a custom entity, node, or queue).
    // For now we just return success.
    return new JsonResponse(['ok' => true]);
  }
}
