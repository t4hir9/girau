<?php
/**
 * Template Name: Academics Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container">
    <div style="text-align:center; max-width:720px; margin:0 auto;">
      <span class="eyebrow">Academic Programmes</span>
      <h1 class="section-title">Education That Opens Every Door</h1>
      <p class="section-copy" style="color: rgba(255,255,255,0.9);">From our earliest Nursery learners to confident Secondary students heading to world-class universities — our academic programmes challenge, support, and inspire at every stage.</p>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="section-heading" style="text-align:center; margin-bottom:2rem;">
      <span class="eyebrow">What We Offer</span>
      <h2 class="section-title">Three Stages. One Journey.</h2>
    </div>
    <div class="cards-grid">
      <?php $programs = array(
        array('title' => 'Early Years & Nursery', 'image' => '/images/nursery.png', 'tag' => 'Early Childhood', 'desc' => 'A nurturing, play-based environment that cultivates foundational skills in literacy, numeracy, social interaction, and creative expression.', 'highlights' => array('Child-centred learning','Phonics & early literacy','Creative play & arts','Outdoor exploration','Islamiyya & character education')),
        array('title' => 'Primary School', 'image' => '/images/primary.png', 'tag' => 'Primary Education', 'desc' => 'Our Primary programme blends the best of international curricula with locally relevant content, building confident readers, critical thinkers, and collaborative learners.', 'highlights' => array('Core subjects: English, Maths, Science','Integrated ICT programme','Nigerian history & culture','Physical Education & Sport','Student leadership opportunities')),
        array('title' => 'Secondary School', 'image' => '/images/science-lab.png', 'tag' => 'Secondary Education', 'desc' => 'Our Secondary school delivers an internationally benchmarked curriculum leading to recognised qualifications. Students emerge ready for top universities.', 'highlights' => array('WAEC / NECO preparation','Sciences, Arts & Commercial tracks','University counselling','Research & project-based learning','Debate, Model UN & STEM clubs')),
      ); ?>
      <?php foreach ($programs as $program) : ?>
        <article class="feature-card">
          <div style="position:relative; overflow:hidden; border-radius:1.25rem;">
            <img src="<?php echo esc_url(get_theme_file_uri($program['image'])); ?>" alt="<?php echo esc_attr($program['title']); ?>" style="width:100%; display:block;" />
            <span style="position:absolute; top:1rem; left:1rem; background: var(--accent); color:#fff; padding:0.5rem 0.75rem; border-radius:999px; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.14em;"><?php echo esc_html($program['tag']); ?></span>
          </div>
          <h3 class="card-title"><?php echo esc_html($program['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($program['desc']); ?></p>
          <ul class="card-list">
            <?php foreach ($program['highlights'] as $highlight) : ?>
              <li><?php echo esc_html($highlight); ?></li>
            <?php endforeach; ?>
          </ul>
          <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Apply for this programme</a>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container">
    <div class="section-heading" style="text-align:center; margin-bottom:2rem;">
      <span class="eyebrow">Beyond the Classroom</span>
      <h2 class="section-title">Extracurricular Activities</h2>
      <p class="section-copy">Our co-curricular programme develops talent, discipline, teamwork, and joy in sport, arts, STEM and leadership.</p>
    </div>
    <div class="cards-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
      <?php $extras = array(
        array('title' => 'Sports & Athletics', 'desc' => 'Football, basketball, athletics, swimming, and more — competitive and recreational.'),
        array('title' => 'Performing Arts', 'desc' => 'Drama, choir, dance, and instrumental music programmes for all ages.'),
        array('title' => 'STEM Competitions', 'desc' => 'National and international science, technology, and robotics competitions.'),
        array('title' => 'Model United Nations', 'desc' => 'Debate, diplomacy, and global awareness built through MUN conferences.'),
        array('title' => 'Visual Arts', 'desc' => 'A dedicated art studio fostering creativity in painting, sculpture, and design.'),
        array('title' => 'Reading & Literary Clubs', 'desc' => 'Book clubs, storytelling circles, and a well-stocked school library.'),
      ); ?>
      <?php foreach ($extras as $extra) : ?>
        <article class="feature-card">
          <h3 class="card-title"><?php echo esc_html($extra['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($extra['desc']); ?></p>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section bg-white" style="text-align:center;">
  <div class="container">
    <h2 class="section-title">Find the Right Programme for Your Child</h2>
    <p class="section-copy">Our admissions team is happy to guide you through our programmes and answer any questions.</p>
    <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Apply Now</a>
    <a class="btn btn-outline" href="<?php echo esc_url(home_url('/contact')); ?>">Contact Us</a>
  </div>
</section>

<?php get_footer(); ?>
