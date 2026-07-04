<?php
/**
 * Template Name: Gallery Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container" style="text-align:center;">
    <span class="eyebrow">School Life</span>
    <h1 class="section-title">A Glimpse Into Our World</h1>
    <p class="section-copy" style="color: rgba(255,255,255,0.9);">From the classroom to the sports field, life at Girau International School is vibrant, purposeful, and full of memorable moments.</p>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="gallery-grid">
      <?php $images = array(
        array('src' => '/images/graduation.png', 'caption' => 'Class of 2024 Graduation Ceremony', 'category' => 'Events'),
        array('src' => '/images/sports.png', 'caption' => 'Inter-School Football Championship', 'category' => 'Sports'),
        array('src' => '/images/science-lab.png', 'caption' => 'Secondary Science Laboratory', 'category' => 'Academics'),
        array('src' => '/images/library.png', 'caption' => 'Our Award-Winning School Library', 'category' => 'Facilities'),
        array('src' => '/images/primary.png', 'caption' => 'Primary Classroom in Session', 'category' => 'Academics'),
        array('src' => '/images/nursery.png', 'caption' => 'Nursery Outdoor Play Area', 'category' => 'Early Years'),
        array('src' => '/images/hero.png', 'caption' => 'School Campus — Main Building', 'category' => 'Campus'),
        array('src' => '/images/principal.png', 'caption' => 'Leadership & Staff', 'category' => 'Community'),
      ); ?>
      <?php foreach ($images as $image) : ?>
        <article class="gallery-card" style="background-image: url('<?php echo esc_url(get_theme_file_uri($image['src'])); ?>'); background-size: cover; background-position: center;">
          <span class="gallery-label"><?php echo esc_html($image['category']); ?></span>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft" style="text-align:center;">
  <div class="container">
    <h2 class="section-title">Come See It In Person</h2>
    <p class="section-copy">No photograph does justice to the energy of Girau. Book a tour and experience our campus firsthand.</p>
    <a class="btn btn-primary" href="<?php echo esc_url(home_url('/contact')); ?>">Book a Campus Tour</a>
  </div>
</section>

<?php get_footer(); ?>
