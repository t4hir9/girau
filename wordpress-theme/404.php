<?php get_header(); ?>

<section class="section" style="text-align:center; padding:6rem 0;">
  <div class="container">
    <h1 class="page-title">404 — Page Not Found</h1>
    <p class="section-copy">Sorry, we couldn't find the page you were looking for. Try searching or return to the homepage.</p>
    <?php get_search_form(); ?>
    <p style="margin-top:1.5rem;"><a class="btn btn-outline" href="<?php echo esc_url(home_url('/')); ?>">Return Home</a></p>
  </div>
</section>

<?php get_footer(); ?>
