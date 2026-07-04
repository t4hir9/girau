<?php
/**
 * The template for displaying all standard pages.
 */
get_header();
?>

<section class="section bg-white">
  <div class="container">
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <article class="default-page">
        <header class="page-header">
          <h1 class="page-title"><?php the_title(); ?></h1>
        </header>
        <div class="entry-content page-text">
          <?php the_content(); ?>
        </div>
      </article>
    <?php endwhile; endif; ?>
  </div>
</section>

<?php get_footer(); ?>
