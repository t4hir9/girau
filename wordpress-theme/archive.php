<?php get_header(); ?>

<section class="section bg-white">
  <div class="container">
    <header class="archive-header" style="text-align:center; margin-bottom:2rem;">
      <h1 class="page-title"><?php the_archive_title(); ?></h1>
      <p class="section-copy"><?php the_archive_description(); ?></p>
    </header>

    <?php if (have_posts()) : ?>
      <div class="cards-grid">
        <?php while (have_posts()) : the_post(); ?>
          <article class="news-card">
            <?php if (has_post_thumbnail()) : ?>
              <div style="position:relative; overflow:hidden; border-radius:1rem;">
                <a href="<?php the_permalink(); ?>"><?php the_post_thumbnail('medium'); ?></a>
              </div>
            <?php endif; ?>
            <p class="meta"><?php echo get_the_date(); ?></p>
            <h3 class="card-title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
            <div class="entry-summary"><?php the_excerpt(); ?></div>
            <a class="btn btn-outline" href="<?php the_permalink(); ?>">Read More</a>
          </article>
        <?php endwhile; ?>
      </div>

      <div class="pagination" style="margin-top:2rem; text-align:center;">
        <?php the_posts_pagination(array('mid_size' => 2)); ?>
      </div>
    <?php else : ?>
      <p><?php esc_html_e('No posts found.', 'girau'); ?></p>
    <?php endif; ?>
  </div>
</section>

<?php get_footer(); ?>
