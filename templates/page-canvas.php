<?php
/**
 * Block Canvas page template: only the content of the page, with no header,
 * footer or sidebar of the theme.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

// Rendered before wp_head(), so the styles and scripts the blocks need are printed in the head.
$babl_page_html = BABL_Page_Templates::content_html();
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
echo $babl_page_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- the page content, filtered by WordPress.
wp_footer();
?>
</body>
</html>
