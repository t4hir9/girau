<?php
/**
 * Template Name: Contact Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container" style="text-align:center;">
    <span class="eyebrow">Get in Touch</span>
    <h1 class="section-title">We Would Love to Hear From You</h1>
    <p class="section-copy" style="color: rgba(255,255,255,0.9);">Whether you have questions about admissions, want to schedule a school tour, or simply want to learn more — our team is ready to help.</p>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="cards-grid" style="grid-template-columns: repeat(4, minmax(0, 1fr));">
      <?php $info = array(
        array('title' => 'Our Location', 'lines' => array('Plot 283621, Road B, Beside MPH Estate','Millennium City, Kaduna, Nigeria')),
        array('title' => 'Phone Number', 'lines' => array('+234 706 776 4310')),
        array('title' => 'Email Address', 'lines' => array('girauinternationalschool@gmail.com')),
        array('title' => 'Office Hours', 'lines' => array('Monday – Friday: 7:30 AM – 4:30 PM','Saturday: 9:00 AM – 12:00 PM')),
      ); ?>
      <?php foreach ($info as $item) : ?>
        <article class="info-card">
          <h3 class="card-title"><?php echo esc_html($item['title']); ?></h3>
          <?php foreach ($item['lines'] as $line) : ?>
            <p class="card-copy"><?php echo esc_html($line); ?></p>
          <?php endforeach; ?>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container" style="display:grid; gap:2rem; grid-template-columns: repeat(2, minmax(0, 1fr));">
    <div style="position:relative; overflow:hidden; border-radius:1.5rem; min-height:420px;">
      <img src="<?php echo esc_url(get_theme_file_uri('/images/hero.png')); ?>" alt="Girau School Location" style="width:100%; height:100%; object-fit:cover; display:block;" />
      <div style="position:absolute; inset:0; background: rgba(16,42,88,0.35);"></div>
      <div style="position:absolute; bottom:1.5rem; left:1.5rem; color:#fff; max-width:320px;">
        <h2 style="margin:0 0 0.75rem;">Our Location in Kaduna</h2>
        <p style="margin:0 0 1rem;">Plot 283621, Road B, Beside MPH Estate, Millennium City, Kaduna</p>
        <a class="btn btn-primary" href="https://www.google.com/maps/search/Millennium+City+Kaduna+Nigeria" target="_blank" rel="noopener">Open in Google Maps</a>
      </div>
    </div>
    <div>
      <h2 class="section-title">Send a Message</h2>
      <p class="section-copy">Our team is happy to answer your enquiries about admissions, campus tours, and school life.</p>
      <?php if ($_SERVER['REQUEST_METHOD'] === 'POST' && !empty($_POST['girau_contact_nonce']) && wp_verify_nonce($_POST['girau_contact_nonce'], 'girau_contact_form')) : ?>
        <div class="form-alert">Thank you for reaching out. We will respond to you within one business day.</div>
      <?php endif; ?>
      <form method="post" class="form-grid">
        <?php wp_nonce_field('girau_contact_form', 'girau_contact_nonce'); ?>
        <div>
          <label for="contact-name">Full Name *</label>
          <input id="contact-name" type="text" name="name" required />
        </div>
        <div>
          <label for="contact-phone">Phone Number</label>
          <input id="contact-phone" type="text" name="phone" />
        </div>
        <div>
          <label for="contact-email">Email Address *</label>
          <input id="contact-email" type="email" name="email" required />
        </div>
        <div>
          <label for="contact-subject">Subject *</label>
          <select id="contact-subject" name="subject" required>
            <option value="">Select a subject</option>
            <option>General Enquiry</option>
            <option>Admissions Information</option>
            <option>School Tour Request</option>
            <option>Fee & Payment Enquiry</option>
            <option>Media & Press</option>
            <option>Other</option>
          </select>
        </div>
        <div style="grid-column: 1 / -1;">
          <label for="contact-message">Your Message *</label>
          <textarea id="contact-message" name="message" required></textarea>
        </div>
        <div style="grid-column: 1 / -1;">
          <button class="btn btn-primary" type="submit">Send Message</button>
        </div>
      </form>
    </div>
  </div>
</section>

<section class="section bg-primary" style="color:#fff; text-align:center;">
  <div class="container">
    <h2 class="section-title">Secure Your Child's Place Today</h2>
    <p class="section-copy" style="color: rgba(255,255,255,0.85);">Places are limited. Don't miss the opportunity to give your child a world-class education right here in Kaduna.</p>
    <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Start Application</a>
  </div>
</section>

<?php get_footer(); ?>
