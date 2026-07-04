<?php
/**
 * Front page template
 */
get_header();
?>

<section class="hero" style="background-image: url('<?php echo esc_url(get_theme_file_uri('/images/hero.png')); ?>');">
  <div class="container hero-content">
    <span class="eyebrow">Established 2021 • Kaduna, Nigeria</span>
    <h1>Excellence in Every Step of the Journey</h1>
    <p>Learn, Live, Achieve. Shaping the minds of tomorrow's leaders in a world-class African setting.</p>
    <div class="cta-actions">
      <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Begin Admission Process</a>
      <a class="btn btn-outline" href="<?php echo esc_url(home_url('/about')); ?>">Discover Our Heritage</a>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="stats-grid">
      <?php $stats = array(
        array('number' => '1000+', 'label' => 'Enrolled Students'),
        array('number' => 'Cat. A', 'label' => 'State Quality Rating'),
        array('number' => '10+', 'label' => 'Academic Programmes'),
        array('number' => '40+', 'label' => 'Extracurriculars'),
      ); ?>
      <?php foreach ($stats as $stat) : ?>
        <div class="stat-card">
          <div class="stat-number"><?php echo esc_html($stat['number']); ?></div>
          <div class="stat-label"><?php echo esc_html($stat['label']); ?></div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container">
    <div class="content-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; align-items: center;">
      <div>
        <div class="image-card" style="position: relative; overflow: hidden; border-radius: 1.25rem;">
          <img src="<?php echo esc_url(get_theme_file_uri('/images/principal.png')); ?>" alt="Principal" style="width:100%; display:block; height:auto;" />
        </div>
      </div>
      <div>
        <span class="eyebrow">Welcome to Girau</span>
        <h2 class="section-title">Where Northern Heritage Meets Global Ambition.</h2>
        <p class="section-copy">At Girau International School, we believe in the boundless potential of every child. Located in the heart of Kaduna, our campus is a sanctuary of learning designed to inspire greatness.</p>
        <p class="section-copy">Our curriculum bridges the rigorous standards of international education with the rich cultural fabric of our community. From nursery to secondary, we provide a continuous, cohesive educational journey that prepares students not just for exams, but for life.</p>
        <ul class="card-list">
          <li>State-of-the-art academic facilities</li>
          <li>Internationally certified educators</li>
          <li>Holistic character development program</li>
          <li>Exceptional athletic and arts opportunities</li>
        </ul>
        <a class="btn btn-outline" href="<?php echo esc_url(home_url('/about')); ?>">Read the Principal's Welcome</a>
      </div>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="section-heading">
      <h2 class="section-title">The Academic Journey</h2>
      <p class="section-copy">A seamless progression of excellence from early childhood through university preparation.</p>
    </div>
    <div class="cards-grid">
      <?php $programs = array(
        array('title' => 'Nursery School', 'image' => '/images/nursery.png', 'desc' => 'Fostering curiosity and a love for learning in our youngest students through structured play and discovery.', 'ages' => 'Ages 2–5'),
        array('title' => 'Primary School', 'image' => '/images/primary.png', 'desc' => 'Building a strong foundation in core subjects while developing critical thinking and collaborative skills.', 'ages' => 'Ages 6–11'),
        array('title' => 'Secondary School', 'image' => '/images/science-lab.png', 'desc' => 'Rigorous academic preparation, leadership development, and specialized subject mastery for university.', 'ages' => 'Ages 12–17'),
      ); ?>
      <?php foreach ($programs as $program) : ?>
        <article class="feature-card">
          <div style="position: relative; overflow: hidden; border-radius: 1rem;">
            <img src="<?php echo esc_url(get_theme_file_uri($program['image'])); ?>" alt="<?php echo esc_attr($program['title']); ?>" style="width: 100%; display: block;" />
            <div style="position: absolute; top: 1rem; right: 1rem; background: rgba(255,255,255,0.92); color: var(--primary); padding: 0.5rem 0.75rem; border-radius: 999px; font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase;">
              <?php echo esc_html($program['ages']); ?>
            </div>
          </div>
          <h3 class="card-title"><?php echo esc_html($program['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($program['desc']); ?></p>
          <a class="btn btn-outline" href="<?php echo esc_url(home_url('/academics')); ?>">Explore Programme</a>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-primary" style="color: #fff;">
  <div class="container">
    <div class="section-banner">
      <h2>Ready to shape their future?</h2>
      <p>Admissions for the 2025/2026 academic year are now open. Limited spaces available across all year groups.</p>
      <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Apply Today</a>
    </div>
  </div>
</section>

<?php get_footer(); ?>
