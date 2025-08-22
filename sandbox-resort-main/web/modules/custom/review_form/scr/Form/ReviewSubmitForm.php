<?php

namespace Drupal\review_form\Form;

use Drupal\Core\Database\Database;
use Drupal\Core\Form\FormBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Url;
use GuzzleHttp\Exception\RequestException;

/**
 * Review submission form (with reCAPTCHA).
 */
class ReviewSubmitForm extends FormBase {

  public function getFormId(): string {
    return 'review_form_submit';
  }

  public function buildForm(array $form, FormStateInterface $form_state): array {
    // Load reCAPTCHA keys from settings.php.
    $settings = \Drupal::service('settings');
    $site_key = $settings->get('review_form.recaptcha_site_key');
    $secret   = $settings->get('review_form.recaptcha_secret_key');

    $form['intro'] = [
      '#markup' => '<p>We value your feedback and would love to hear about your stay at Paradise Resort.</p>',
    ];

    $form['first_name'] = [
      '#type' => 'textfield',
      '#title' => $this->t('First Name'),
      '#required' => TRUE,
      '#maxlength' => 50,
    ];
    $form['last_name'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Last Name'),
      '#required' => TRUE,
      '#maxlength' => 50,
    ];
    $form['email'] = [
      '#type' => 'email',
      '#title' => $this->t('Email Address'),
      '#description' => $this->t('Used only for verification and will not be published.'),
      '#required' => TRUE,
    ];
    $form['rating'] = [
      '#type' => 'radios',
      '#title' => $this->t('Star Rating'),
      '#required' => TRUE,
      '#options' => [1=>1,2=>2,3=>3,4=>4,5=>5],
      '#attributes' => ['class' => ['rf-fapi-stars']],
    ];
    $form['comments'] = [
      '#type' => 'textarea',
      '#title' => $this->t('Your Review'),
      '#required' => TRUE,
      '#attributes' => ['maxlength' => 1000],
    ];

    // reCAPTCHA widget (manual integration, no contrib modules).
    $form['recaptcha'] = [
      '#type' => 'container',
      '#attributes' => ['id' => 'recaptcha-container'],
      '#weight' => 50,
    ];

    // Attach our init + Google API (explicit render).
    $form['#attached']['library'][] = 'review_form/recaptcha';
    $form['#attached']['drupalSettings']['review_form']['site_key'] = $site_key;
    $form['#attached']['html_head'][] = [
      [
        '#tag' => 'script',
        '#attributes' => [
          'src' => 'https://www.google.com/recaptcha/api.js?onload=reviewFormOnload&render=explicit',
          'async' => 'async',
          'defer' => 'defer',
        ],
      ],
      'review_form_recaptcha_api',
    ];

    $form['actions']['#type'] = 'actions';
    $form['actions']['submit'] = [
      '#type' => 'submit',
      '#button_type' => 'primary',
      '#value' => $this->t('Submit Review'),
    ];

      // Attach our invisible reCAPTCHA helper and load Google's API.
  $form['#attached']['library'][] = 'review_form/recaptcha_invisible';
  $form['#attached']['html_head'][] = [
    [
      '#tag' => 'script',
      '#attributes' => [
        // We use the class-based approach for Invisible reCAPTCHA.
        'src' => 'https://www.google.com/recaptcha/api.js',
        'async' => 'async',
        'defer' => 'defer',
      ],
    ],
    'review_form_recaptcha_api',
  ];

  $form['actions']['#type'] = 'actions';
  $form['actions']['submit'] = [
    '#type' => 'submit',
    '#button_type' => 'primary',
    '#value' => $this->t('Submit Review'),
    // These attributes turn the button into an Invisible reCAPTCHA trigger.
    '#attributes' => [
      'class' => ['g-recaptcha'],
      'data-sitekey' => $site_key,
      'data-callback' => 'reviewFormRecaptchaVerified',
      'data-size' => 'invisible',
    ],
  ];

    return $form;
  }

  public function validateForm(array &$form, FormStateInterface $form_state): void {
    // Server-side reCAPTCHA validation.
    $secret = \Drupal::service('settings')->get('review_form.recaptcha_secret_key');
    $request = \Drupal::request();
    $token = \Drupal::request()->request->get('g-recaptcha-response');

    if (empty($secret) || empty($token)) {
      $form_state->setErrorByName('recaptcha', $this->t('reCAPTCHA verification failed. Please try again.'));
      return;
    }

    try {
      $client = \Drupal::httpClient();
      $resp = $client->post('https://www.google.com/recaptcha/api/siteverify', [
        'form_params' => [
          'secret' => $secret,
          'response' => $token,
          'remoteip' => $request->getClientIp(),
        ],
        'timeout' => 10,
      ]);
      $data = json_decode($resp->getBody()->getContents(), TRUE);
      if (empty($data['success'])) {
        $form_state->setErrorByName('recaptcha', $this->t('reCAPTCHA check did not pass.'));
      }
    }
    catch (RequestException $e) {
      \Drupal::logger('review_form')->error('reCAPTCHA error: @m', ['@m' => $e->getMessage()]);
      $form_state->setErrorByName('recaptcha', $this->t('Unable to verify reCAPTCHA right now.'));
    }
  }

  public function submitForm(array &$form, FormStateInterface $form_state): void {
    $values = $form_state->getValues();
    $now = \Drupal::time()->getRequestTime();
    $ip = \Drupal::request()->getClientIp();
    $ua = \Drupal::request()->headers->get('User-Agent');

    // Select DB connection: use "reviews" (if configured), else default.
    try {
      $conn = Database::getConnection('default', 'reviews');
    }
    catch (\Exception $e) {
      $conn = Database::getConnection(); // fall back to default database
    }

    $conn->insert('review_form_reviews')->fields([
      'created'    => $now,
      'first_name' => $values['first_name'],
      'last_name'  => $values['last_name'],
      'email'      => mb_strtolower($values['email']),
      'rating'     => (int) $values['rating'],
      'comments'   => $values['comments'],
      'ip'         => $ip,
      'user_agent' => substr((string) $ua, 0, 255),
      'status'     => 0,
    ])->execute();

    $this->messenger()->addStatus($this->t('Thank you! Your review was submitted and is pending approval.'));
    $form_state->setRedirect('review_form.thankyou');
  }

}




