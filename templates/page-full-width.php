<?php
/**
 * Block Full Width page template: the site header and footer, and the content
 * across the full width with no sidebar.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

if ( wp_is_block_theme() ) :
	// Rendered before wp_head(), like WordPress does for block themes, so every style and
	// script module the blocks need is printed in the head.
	$babl_page_html = '<div class="wp-site-blocks">' . BABL_Page_Templates::block_part( 'header' ) . BABL_Page_Templates::content_html() . BABL_Page_Templates::block_part( 'footer' ) . '</div>';
	?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
	<?php
	wp_body_open();
	echo $babl_page_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- theme template parts and the page content, rendered by WordPress.
	wp_footer();
	?>
</body>
</html>
	<?php
else :
	get_header();
	BABL_Page_Templates::the_content();
	get_footer();
endif;
