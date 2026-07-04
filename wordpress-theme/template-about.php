<?php
/**
 * Template Name: About Page
 */
get_header();
?>

<section class="section bg-primary" style="color:#fff;">
  <div class="container">
    <div class="section-heading" style="text-align:center;">
      <span class="eyebrow">Our Story</span>
      <h1 class="section-title">A Legacy of Excellence in Kaduna</h1>
      <p class="section-copy" style="color: rgba(255,255,255,0.85);">Girau International School has stood as a beacon of world-class education in northern Nigeria — shaping a generation of confident, compassionate, and capable leaders in the heart of Millennium City, Kaduna.</p>
      <div style="display:inline-flex; gap:0.75rem; align-items:center; color: rgba(255,255,255,0.85); margin-top:1.5rem;">
        <a href="<?php echo esc_url(home_url('/')); ?>" style="color:inherit;">Home</a>
        <span>&rsaquo;</span>
        <span style="color: #fca5a5;">About</span>
      </div>
    </div>
  </div>
</section>

<section class="section bg-white">
  <div class="container">
    <div class="content-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; align-items: center;">
      <div>
        <img src="<?php echo esc_url(get_theme_file_uri('/images/library.png')); ?>" alt="Girau School Library" style="width:100%; border-radius:1.25rem; display:block;" />
        <div style="margin-top:-4rem; max-width:240px; background: var(--accent); color:#fff; padding:1.5rem; border-radius:1.25rem; box-shadow: var(--shadow);">
          <div style="font-size:2.25rem; font-weight:800;">Cat. A</div>
          <div style="font-size:0.75rem; letter-spacing:0.18em; text-transform:uppercase; margin-top:0.5rem;">State Quality Award</div>
        </div>
      </div>
      <div>
        <span class="eyebrow">Who We Are</span>
        <h2 class="section-title">More Than a School — A Community of Achievers</h2>
        <p class="section-copy">Girau International School was established with a singular conviction: that every Nigerian child deserves access to an education that is both globally competitive and culturally grounded. Founded by Rear Admiral Abdul Adamu Biu OFR (Rtd), what began as a small nursery has grown into one of the most respected institutions in Kaduna State — recognised as Category A by the Kaduna State School Quality Assurance Authority and named the 2024 Authentic Primary School of the Year.</p>
        <p class="section-copy">Located in Millennium City, our campus features purpose-built, technologically integrated classrooms, advanced science and computer laboratories, and expansive sports facilities — all designed to nurture the whole child.</p>
        <div style="display:grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap:1.5rem; border-top:1px solid var(--border); padding-top:2rem; margin-top:2rem;">
          <div>
            <div style="font-size:2rem; font-weight:800; color: var(--primary);">300+</div>
            <div style="font-size:0.75rem; letter-spacing:0.18em; text-transform:uppercase; color: var(--muted);">Enrolled Students</div>
          </div>
          <div>
            <div style="font-size:2rem; font-weight:800; color: var(--primary);">Cat. A</div>
            <div style="font-size:0.75rem; letter-spacing:0.18em; text-transform:uppercase; color: var(--muted);">State Quality Rating</div>
          </div>
        </div>
      </div>
    </div>

    <div class="cards-grid" style="margin-top:3rem; grid-template-columns: repeat(2, minmax(0, 1fr));">
      <article class="feature-card" style="background: var(--primary); color:#fff;">
        <div style="width:3rem; height:0.3rem; background: var(--accent); margin-bottom:1.25rem;"></div>
        <h3 class="card-title">Our Mission</h3>
        <p class="card-copy">To provide a transformative international education that equips every student with the knowledge, skills, and values to excel academically, contribute meaningfully to society, and lead with integrity in a rapidly changing world.</p>
      </article>
      <article class="feature-card" style="background: var(--accent); color:#fff;">
        <div style="width:3rem; height:0.3rem; background: #fff; margin-bottom:1.25rem;"></div>
        <h3 class="card-title">Our Vision</h3>
        <p class="card-copy">To be the foremost institution of academic distinction in northern Nigeria — a school synonymous with excellence, innovation, and the relentless pursuit of human potential in every child who passes through our gates.</p>
      </article>
    </div>

    <div class="cards-grid" style="margin-top:3rem; grid-template-columns: repeat(4, minmax(0, 1fr));">
      <?php $values = array(
        array('title' => 'Academic Excellence', 'copy' => 'We hold every student to the highest academic standards, fostering a culture of curiosity, rigor, and intellectual achievement.'),
        array('title' => 'Character & Integrity', 'copy' => 'Beyond grades, we shape young people of honesty, empathy, and moral courage — qualities that outlast any certificate.'),
        array('title' => 'Global Perspective', 'copy' => 'Our curriculum is internationally benchmarked, preparing students to compete and lead on the world stage with confidence.'),
        array('title' => 'Innovation & Growth', 'copy' => 'We celebrate curiosity and creativity, giving students the tools to solve tomorrow's problems with today''s education.'),
      ); ?>

      <?php foreach ($values as $value) : ?>
        <article class="feature-card">
          <div style="width:3rem; height:3rem; background: var(--accent); display:flex; align-items:center; justify-content:center; border-radius:1rem; margin-bottom:1rem;"></div>
          <h3 class="card-title"><?php echo esc_html($value['title']); ?></h3>
          <p class="card-copy"><?php echo esc_html($value['copy']); ?></p>
        </article>
      <?php endforeach; ?>
    </div>

    <div class="content-grid" style="margin-top:3rem; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; align-items:center;">
      <div>
        <img src="<?php echo esc_url(get_theme_file_uri('/images/principal.png')); ?>" alt="School Principal" style="width:100%; display:block; border-radius:1.25rem; object-fit:cover;" />
      </div>
      <div>
        <span class="eyebrow">Leadership</span>
        <h2 class="section-title">Founded on Vision, Driven by Purpose</h2>
        <div style="width:3rem; height:0.3rem; background: var(--accent); margin:1.5rem 0;"></div>
        <p class="section-copy" style="color: rgba(255,255,255,0.9);">"At Girau International School, we believe that education is not merely the transfer of knowledge — it is the awakening of the human spirit.</p>
        <p class="section-copy" style="color: rgba(255,255,255,0.9);">Every child who walks through our gates carries infinite potential, and it is our sacred responsibility to honour that potential."</p>
        <p class="section-copy" style="color: rgba(255,255,255,0.75);">Under the leadership of our Proprietor, Rear Admiral Abdul Adamu Biu OFR (Rtd), and our dedicated Board chaired by Alhaji Usman Gur Mohammed, Girau International School continues to raise the standard of education in Kaduna. Our experienced teaching staff and administration are committed to every child's success.</p>
        <div style="display:grid; gap:1rem; margin-top:1.5rem;">
          <div style="border-left: 4px solid var(--accent); padding-left:1rem;">
            <strong>Rear Admiral Abdul Adamu Biu OFR (Rtd)</strong>
            <div style="font-size:0.85rem; letter-spacing:0.12em; text-transform:uppercase; color: rgba(255,255,255,0.7);">Proprietor, Girau International School</div>
          </div>
          <div style="border-left: 4px solid rgba(255,255,255,0.3); padding-left:1rem;">
            <strong>Zainab Adamu</strong>
            <div style="font-size:0.85rem; letter-spacing:0.12em; text-transform:uppercase; color: rgba(255,255,255,0.7);">School Administrator</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-soft">
  <div class="container" style="text-align:center;">
    <h2 class="section-title">Ready to Join Our Community?</h2>
    <p class="section-copy">Applications for the new academic year are now open. Take the first step toward a world-class education for your child.</p>
    <a class="btn btn-primary" href="<?php echo esc_url(home_url('/admissions')); ?>">Start Application</a>
  </div>
</section>

<?php get_footer(); ?>
