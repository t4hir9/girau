<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
  <header class="site-header">
    <div class="container header-inner">
      <div class="site-branding">
        <?php if (has_custom_logo()) : ?>
          <?php the_custom_logo(); ?>
        <?php else : ?>
          <a class="site-logo" href="<?php echo esc_url(home_url('/')); ?>">Girau International School</a>
        <?php endif; ?>
      </div>

      <nav class="primary-navigation" aria-label="Primary navigation">
        <?php
          wp_nav_menu(array(
            'theme_location' => 'primary',
            'container' => false,
            'menu_class' => 'menu',
            'fallback_cb' => false,
          ));
        ?>
      </nav>

      <button class="menu-toggle" aria-expanded="false" aria-controls="primary-menu">Menu</button>
    </div>
  </header>
  <main class="site-main">
