<?php

namespace Drupal\paradise_resort_review\Form;

use Drupal\Core\Form\FormBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Database\Connection;
use Drupal\Core\Messenger\MessengerInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Paradise Resort Review Form.
 */
class ReviewForm extends FormBase {

  /**
   * The database connection.
   */
  protected $database;

  /**
   * The messenger service.
   */
  protected $messenger;

  /**
   * Constructs a ReviewForm object.
   */
  public function __construct(Connection $database, MessengerInterface $messenger) {
    $this->database = $database;
    $this->messenger = $messenger;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container) {
    return new static(
      $container->get('database'),
      $container->get('messenger')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function getFormId() {
    return 'paradise_resort_review_form';
  }

  /**
   * {@inheritdoc}
   */
  public function buildForm(array $form, FormStateInterface $form_state) {
    // Attach CSS/JS
    $form['#attached']['library'][] = 'paradise_resort_review/review-form';

    $form['#attributes']['id'] = 'reviewForm';
    $form['#attributes']['class'][] = 'rf-form';

    // Container for styling
    $form['#prefix'] = '<div class="rf-container"><div class="rf-card">';
    $form['#suffix'] = '</div></div>';

    // Title
    $form['title'] = [
      '#markup' => '<h1 class="rf-heading">Share Your Experience</h1><p class="rf-subtitle">We value your feedback and would love to hear about your stay at Paradise Resort.</p>',
    ];

    // First and Last Name Row
    $form['name_row'] = [
      '#type' => 'container',
      '#attributes' => ['class' => ['rf-row']],
    ];

    $form['name_row']['first_name'] = [
      '#type' => 'textfield',
      '#title' => $this->t('First Name'),
      '#required' => TRUE,
      '#maxlength' => 50,
      '#attributes' => [
        'id' => 'rf-first',
        'class' => ['rf-input'],
      ],
      '#prefix' => '<div class="rf-col">',
      '#suffix' => '</div>',
    ];

    $form['name_row']['last_name'] = [
      '#type' => 'textfield',
      '#title' => $this->t('Last Name'),
      '#required' => TRUE,
      '#maxlength' => 50,
      '#attributes' => [
        'id' => 'rf-last',
        'class' => ['rf-input'],
      ],
      '#prefix' => '<div class="rf-col">',
      '#suffix' => '</div>',
    ];

    // Email
    $form['email'] = [
      '#type' => 'email',
      '#title' => $this->t('Email Address'),
      '#required' => TRUE,
      '#attributes' => [
        'id' => 'rf-email',
        'class' => ['rf-input'],
      ],
      '#description' => $this->t('Your email is used for verification only and will not be published.'),
      '#prefix' => '<div class="rf-field">',
      '#suffix' => '</div>',
    ];

    // Star Rating
    $form['rating'] = [
      '#type' => 'hidden',
      '#attributes' => ['id' => 'rf-rating'],
      '#required' => TRUE,
    ];

    // Star Rating Display
    $form['star_display'] = [
      '#type' => 'markup',
      '#markup' => '
        <div class="rf-field">
          <label class="rf-label">Star Rating <span aria-hidden="true">*</span></label>
          <div id="rf-stars" class="rf-stars" role="radiogroup" aria-label="Star rating (1 to 5)">
            <button type="button" class="rf-star" data-value="1" role="radio" aria-checked="false" aria-label="1 star">★</button>
            <button type="button" class="rf-star" data-value="2" role="radio" aria-checked="false" aria-label="2 stars">★</button>
            <button type="button" class="rf-star" data-value="3" role="radio" aria-checked="false" aria-label="3 stars">★</button>
            <button type="button" class="rf-star" data-value="4" role="radio" aria-checked="false" aria-label="4 stars">★</button>
            <button type="button" class="rf-star" data-value="5" role="radio" aria-checked="false" aria-label="5 stars">★</button>
          </div>
          <div class="rf-help">Click on the stars to rate your experience (5 stars = Excellent, 1 star = Poor)</div>
        </div>',
    ];

    // Comments
    $form['comments'] = [
      '#type' => 'textarea',
      '#title' => $this->t('Your Review'),
      '#required' => TRUE,
      '#rows' => 6,
      '#maxlength' => 1000,
      '#attributes' => [
        'id' => 'rf-comments',
        'class' => ['rf-textarea'],
        'placeholder' => 'Tell us about your experience at Paradise Resort...',
      ],
      '#prefix' => '<div class="rf-field">',
      '#suffix' => '<div class="rf-count"><span id="rf-count">0</span>/1000 characters</div></div>',
    ];

    // Add reCAPTCHA if module is enabled
    if (\Drupal::moduleHandler()->moduleExists('recaptcha')) {
      $form['recaptcha'] = [
        '#type' => 'recaptcha',
        '#recaptcha_type' => 'v2',
      ];
    }

    // Actions
    $form['actions'] = [
      '#type' => 'actions',
      '#attributes' => ['class' => ['rf-actions']],
    ];

    $form['actions']['submit'] = [
      '#type' => 'submit',
      '#value' => $this->t('Submit Review'),
      '#attributes' => ['class' => ['rf-btn', 'rf-btn-primary']],
    ];

    return $form;
  }

  /**
   * {@inheritdoc}
   */
  public function validateForm(array &$form, FormStateInterface $form_state) {
    // Validate first name
    if (empty(trim($form_state->getValue('first_name')))) {
      $form_state->setErrorByName('first_name', $this->t('Please provide your first name.'));
    }

    // Validate last name
    if (empty(trim($form_state->getValue('last_name')))) {
      $form_state->setErrorByName('last_name', $this->t('Please provide your last name.'));
    }

    // Validate email
    $email = trim($form_state->getValue('email'));
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
      $form_state->setErrorByName('email', $this->t('Please provide a valid email address.'));
    }

    // Validate rating
    $rating = $form_state->getValue('rating');
    if (empty($rating) || !is_numeric($rating) || $rating < 1 || $rating > 5) {
      $form_state->setErrorByName('rating', $this->t('Please select a star rating.'));
    }

    // Validate comments
    if (empty(trim($form_state->getValue('comments')))) {
      $form_state->setErrorByName('comments', $this->t('Please share your review comments.'));
    }
  }

  /**
   * {@inheritdoc}
   */
  public function submitForm(array &$form, FormStateInterface $form_state) {
    try {
      // Insert into database
      $result = $this->database->insert('form_reviews')
        ->fields([
          'first_name' => trim($form_state->getValue('first_name')),
          'last_name' => trim($form_state->getValue('last_name')),
          'email' => trim($form_state->getValue('email')),
          'rating' => (int) $form_state->getValue('rating'),
          'comments' => trim($form_state->getValue('comments')),
          'status' => 0, // Pending approval
          'created' => \Drupal::time()->getRequestTime(),
        ])
        ->execute();

      if ($result) {
        $this->messenger->addMessage($this->t('Thank you for your review! It has been submitted successfully.'));
        
        // Redirect to prevent resubmission
        $form_state->setRedirect('<front>');
      }

    } catch (\Exception $e) {
      \Drupal::logger('paradise_resort_review')->error('Review submission failed: @error', [
        '@error' => $e->getMessage()
      ]);
      
      $this->messenger->addError($this->t('Sorry, there was an error submitting your review. Please try again.'));
    }
  }
}