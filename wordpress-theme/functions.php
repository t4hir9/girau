<?php

function girau_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('align-wide');
    add_theme_support('editor-font-sizes');
    add_theme_support('editor-styles');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'girau'),
    ));
}
add_action('after_setup_theme', 'girau_theme_setup');

function girau_enqueue_scripts() {
    wp_enqueue_style('girau-style', get_stylesheet_uri(), array(), filemtime(get_stylesheet_directory() . '/style.css'));
    wp_enqueue_style('girau-google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap', array(), null);
    wp_enqueue_script('girau-theme-script', get_theme_file_uri('/script.js'), array(), filemtime(get_stylesheet_directory() . '/script.js'), true);
}
add_action('wp_enqueue_scripts', 'girau_enqueue_scripts');

function girau_add_editor_styles() {
    add_editor_style('style.css');
}
add_action('after_setup_theme', 'girau_add_editor_styles');

function girau_register_block_patterns() {
    $patterns_dir = get_theme_file_path('/patterns');
    if (!is_dir($patterns_dir)) {
        return;
    }

    $files = array(
        'hero' => 'hero.html',
        'programs' => 'programs.html',
        'admissions-cta' => 'admissions-cta.html',
    );

    foreach ($files as $slug => $file) {
        $path = $patterns_dir . '/' . $file;
        if (file_exists($path)) {
            $content = file_get_contents($path);
            register_block_pattern('girau/' . $slug, array(
                'title' => ucfirst(str_replace('-', ' ', $slug)),
                'content' => $content,
            ));
        }
    }
}
add_action('init', 'girau_register_block_patterns');

function girau_body_classes($classes) {
    if (is_front_page()) {
        $classes[] = 'home-page';
    }
    if (is_page_template('template-contact.php')) {
        $classes[] = 'contact-page';
    }
    if (is_page_template('template-admissions.php')) {
        $classes[] = 'admissions-page';
    }
    return $classes;
}
add_filter('body_class', 'girau_body_classes');

function girau_excerpt_more($more) {
    return '...';
}
add_filter('excerpt_more', 'girau_excerpt_more');

function girau_widgets_init() {
    register_sidebar(array(
        'name'          => __('Primary Sidebar', 'girau'),
        'id'            => 'sidebar-1',
        'description'   => __('Main sidebar that appears on posts and pages.', 'girau'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));

    register_sidebar(array(
        'name'          => __('Footer Column 1', 'girau'),
        'id'            => 'footer-1',
        'description'   => __('First footer column.', 'girau'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ));
}
add_action('widgets_init', 'girau_widgets_init');
