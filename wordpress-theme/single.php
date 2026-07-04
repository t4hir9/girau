<?php get_header(); ?>

<section class="section bg-white">
  <div class="container">
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
        <?php if (has_post_thumbnail()) : ?>
          <div class="image-card">
            <?php the_post_thumbnail('large'); ?>
          </div>
        <?php endif; ?>

        <header class="entry-header">
          <h1 class="page-title"><?php the_title(); ?></h1>
          <div class="meta">
            <span><?php echo get_the_date(); ?></span>
            <span style="margin-left:1rem;">by <?php the_author(); ?></span>
          </div>
        </header>

        <div class="entry-content">
          <?php the_content(); ?>
        </div>

        <footer class="entry-footer">
          <?php the_tags('<div class="post-tags">', '', '</div>'); ?>
        </footer>

        <?php comments_template(); ?>
      </article>
    <?php endwhile; endif; ?>
  </div>
</section>

<?php get_footer(); ?>
