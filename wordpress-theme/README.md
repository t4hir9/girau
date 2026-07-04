Girau International School — WordPress Theme

Installation

1. Copy the `wordpress-theme` folder into your WordPress `wp-content/themes/` directory.
2. Visit the WordPress admin → Appearance → Themes and activate "Girau International School".
3. Create pages and assign templates: About (About Page), Academics (Academics Page), Admissions (Admissions Page), Contact (Contact Page), Gallery (Gallery Page), News (News Page).
4. Set the homepage: Settings → Reading → "A static page" → choose "Front Page".

Notes

- Theme images live in `wordpress-theme/images/` and were copied from the Next.js `public/images` folder.
- The theme registers a primary menu (Appearance → Menus) and widget areas (Primary Sidebar, Footer Column 1).
- Forms are simple HTML with nonce checks; configure form handling or integrate with an endpoint for submissions.

Next steps (optional)

- Add `single.php`/`archive.php` styling tweaks and widget placements.
- Add `screenshot.png` for WP admin preview.
- Convert templates to block-based templates if you want full Site Editor support.
