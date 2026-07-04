<?php
/**
 * Template Name: Admissions Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container" style="text-align:center;">
    <span class="eyebrow">Join Our Community</span>
    <h1 class="section-title">Admissions 2025 — Now Open</h1>
    <p class="section-copy" style="color: rgba(255,255,255,0.9);">We welcome applications from families who share our commitment to excellence. Discover how simple it is to secure your child's place at Girau International School.</p>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="section-heading" style="text-align:center; margin-bottom:2rem;">
      <span class="eyebrow">Simple Process</span>
      <h2 class="section-title">How to Apply</h2>
    </div>
    <div class="cards-grid" style="grid-template-columns: repeat(4, minmax(0, 1fr));">
      <?php $steps = array(
        array('step' => '01', 'title' => 'Submit Enquiry', 'desc' => 'Complete the online enquiry form or visit our admissions office.'),
        array('step' => '02', 'title' => 'Complete Application', 'desc' => 'Download and complete the full application form with required documents.'),
        array('step' => '03', 'title' => 'Assessment & Interview', 'desc' => 'Your child will sit a brief age-appropriate entrance assessment.'),
        array('step' => '04', 'title' => 'Offer & Enrolment', 'desc' => 'Receive an offer letter and complete enrolment with the acceptance fee.'),
      ); ?>
      <?php foreach ($steps as $step) : ?>
        <article class="process-card">
          <div class="process-step"><?php echo esc_html($step['step']); ?></div>
          <h3 class="card-title"><?php echo esc_html($step['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($step['desc']); ?></p>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container">
    <div class="section-heading" style="text-align:center; margin-bottom:2rem;">
      <span class="eyebrow">What You Need</span>
      <h2 class="section-title">Application Requirements</h2>
    </div>
    <div class="cards-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
      <?php $requirements = array(
        array('title' => 'For All Applicants', 'items' => array('Completed application form', 'Recent passport photograph (2 copies)', 'Birth certificate or proof of age', 'Previous school reports (last 2 years)', 'Immunisation records')),
        array('title' => 'Secondary Applicants Only', 'items' => array('BECE results (if available)', 'Letter of recommendation from previous school', 'Personal statement from the student', 'Entrance examination results', 'Parent/guardian ID card')),
      ); ?>
      <?php foreach ($requirements as $requirement) : ?>
        <article class="feature-card">
          <h3 class="card-title"><?php echo esc_html($requirement['title']); ?></h3>
          <ul class="card-list">
            <?php foreach ($requirement['items'] as $item) : ?>
              <li><?php echo esc_html($item); ?></li>
            <?php endforeach; ?>
          </ul>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-primary" style="color:#fff;">
  <div class="container">
    <div class="section-heading" style="text-align:center;">
      <span class="eyebrow">Transparent Pricing</span>
      <h2 class="section-title">School Fees Overview</h2>
      <p class="section-copy" style="color: rgba(255,255,255,0.85);">Fees are reviewed annually. Contact us for information on available bursaries and payment plans.</p>
    </div>
    <div class="cards-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top:2rem;">
      <?php $fees = array(
        array('level' => 'Nursery School', 'termly' => '₦180,000', 'annual' => '₦540,000', 'note' => 'Ages 2–5'),
        array('level' => 'Primary School', 'termly' => '₦220,000', 'annual' => '₦660,000', 'note' => 'Ages 6–11'),
        array('level' => 'Secondary School', 'termly' => '₦300,000', 'annual' => '₦900,000', 'note' => 'Ages 12–18'),
      ); ?>
      <?php foreach ($fees as $fee) : ?>
        <article class="fee-card" style="background: var(--surface); color: var(--text);">
          <div class="card-title" style="margin-bottom:1rem; text-transform:uppercase; letter-spacing:0.12em; font-size:0.85rem; color: var(--accent);"><?php echo esc_html($fee['note']); ?></div>
          <h3 class="card-title"><?php echo esc_html($fee['level']); ?></h3>
          <div class="fee-value"><?php echo esc_html($fee['termly']); ?></div>
          <p style="color: var(--muted);">per term</p>
          <div style="margin-top:1rem; color: var(--muted);"><?php echo esc_html($fee['annual']); ?> / year</div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="container" style="max-width:760px; margin:0 auto;">
    <h2 class="section-title" style="text-align:center;">Submit an Enquiry</h2>
    <p class="section-copy" style="text-align:center;">Fill in the form below and our admissions team will be in touch within one business day.</p>
    <?php if ($_SERVER['REQUEST_METHOD'] === 'POST' && !empty($_POST['girau_admissions_nonce']) && wp_verify_nonce($_POST['girau_admissions_nonce'], 'girau_admissions_form')) : ?>
      <div class="form-alert">Thank you. Our admissions team will contact you within 24 hours.</div>
    <?php endif; ?>
    <form method="post" class="form-grid">
      <?php wp_nonce_field('girau_admissions_form', 'girau_admissions_nonce'); ?>
      <div>
        <label for="parent-name">Parent / Guardian Name *</label>
        <input id="parent-name" type="text" name="parent_name" required />
      </div>
      <div>
        <label for="child-name">Child's Name *</label>
        <input id="child-name" type="text" name="child_name" required />
      </div>
      <div>
        <label for="email">Email Address *</label>
        <input id="email" type="email" name="email" required />
      </div>
      <div>
        <label for="phone">Phone Number *</label>
        <input id="phone" type="text" name="phone" required />
      </div>
      <div>
        <label for="level">Programme of Interest *</label>
        <select id="level" name="level" required>
          <option value="">Select a level</option>
          <option>Nursery School (Ages 2–5)</option>
          <option>Primary School (Ages 6–11)</option>
          <option>Secondary School (Ages 12–18)</option>
        </select>
      </div>
      <div style="grid-column: 1 / -1;">
        <label for="message">Additional Message</label>
        <textarea id="message" name="message"></textarea>
      </div>
      <div style="grid-column: 1 / -1;">
        <button class="btn btn-primary" type="submit">Submit Enquiry</button>
      </div>
    </form>
  </div>
</section>

<?php get_footer(); ?>
