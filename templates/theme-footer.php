<?php
/**
 * Bright Addons footer and page closing, used in place of the theme's
 * footer.php (classic themes) when a footer template applies.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

BABL_Theme_Builder::print_location( 'footer' );
wp_footer();
?>
</body>
</html>
