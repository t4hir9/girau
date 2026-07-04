<?php
/**
 * Template Name: News Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container" style="text-align:center;">
    <span class="eyebrow">Latest Updates</span>
    <h1 class="section-title">News & Events</h1>
    <p class="section-copy" style="color: rgba(255,255,255,0.9);">Stay connected with the life of Girau International School — achievements, events, community moments, and stories from our students and staff.</p>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="section-heading" style="text-align:center; margin-bottom:2rem;">
      <span class="eyebrow">School News</span>
      <h2 class="section-title">Latest Stories</h2>
    </div>
    <div class="cards-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
      <?php $news = array(
        array('image' => '/images/graduation.png', 'category' => 'Achievement', 'title' => 'Class of 2024 Achieves Historic 100% University Placement', 'excerpt' => 'For the third consecutive year, every Girau International School Secondary graduate has secured admission into a university.', 'date' => 'June 15, 2025'),
        array('image' => '/images/sports.png', 'category' => 'Sports', 'title' => 'Girau Wins Kaduna State Inter-School Football Championship', 'excerpt' => 'Our senior football team clinched the Kaduna State Inter-School Football Championship trophy in a thrilling final.', 'date' => 'May 28, 2025'),
        array('image' => '/images/science-lab.png', 'category' => 'STEM', 'title' => 'Students Place Second at National Science Olympiad', 'excerpt' => 'A team of five Girau Secondary students earned silver at the Nigeria National Science Olympiad with original research on renewable energy.', 'date' => 'April 10, 2025'),
      ); ?>
      <?php foreach ($news as $item) : ?>
        <article class="news-card">
          <div style="position:relative; overflow:hidden; border-radius:1.25rem; margin-bottom:1rem;">
            <img src="<?php echo esc_url(get_theme_file_uri($item['image'])); ?>" alt="<?php echo esc_attr($item['title']); ?>" style="width:100%; display:block;" />
            <span style="position:absolute; top:1rem; left:1rem; background: var(--primary); color:#fff; padding:0.5rem 0.75rem; border-radius:999px; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.12em;"><?php echo esc_html($item['category']); ?></span>
          </div>
          <p class="meta"><?php echo esc_html($item['date']); ?></p>
          <h3 class="card-title"><?php echo esc_html($item['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($item['excerpt']); ?></p>
          <a class="btn btn-outline" href="#">Read Full Story</a>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft" style="text-align:center;">
  <div class="container">
    <h2 class="section-title">Mark Your Calendar</h2>
    <div class="cards-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top:2rem;">
      <?php $events = array(
        array('title' => 'Open Day — Nursery & Primary', 'date' => 'July 12, 2025', 'time' => '9:00 AM – 1:00 PM', 'type' => 'Open Day'),
        array('title' => 'Secondary School Entrance Assessment', 'date' => 'July 19, 2025', 'time' => '8:00 AM – 12:00 PM', 'type' => 'Admissions'),
        array('title' => 'New Academic Year Resumes', 'date' => 'September 8, 2025', 'time' => '7:30 AM', 'type' => 'Academic'),
      ); ?>
      <?php foreach ($events as $event) : ?>
        <article class="event-card">
          <div class="event-date">
            <strong><?php echo esc_html(date_i18n('j', strtotime($event['date']))); ?></strong>
            <?php echo esc_html(date_i18n('M', strtotime($event['date']))); ?>
          </div>
          <div>
            <span class="event-type"><?php echo esc_html($event['type']); ?></span>
            <h3 class="card-title"><?php echo esc_html($event['title']); ?></h3>
            <p class="meta"><?php echo esc_html($event['time']); ?></p>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-primary" style="color:#fff; text-align:center;">
  <div class="container">
    <h2 class="section-title">Come See the School for Yourself</h2>
    <p class="section-copy" style="color: rgba(255,255,255,0.85);">Book a place at our next Open Day and let your child experience what Girau has to offer.</p>
    <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Register for Open Day</a>
  </div>
</section>

<?php get_footer(); ?>
