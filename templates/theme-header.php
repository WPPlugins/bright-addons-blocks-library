<?php
/**
 * Page opening with the Bright Addons header, used in place of the theme's
 * header.php (classic themes) when a header template applies.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link screen-reader-text babl-skip-link" href="#content"><?php esc_html_e( 'Skip to content', 'bright-addons-blocks-library' ); ?></a>
<?php
BABL_Theme_Builder::print_location( 'header' );
