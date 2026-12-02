<?php
/**
 * Plugin Name:       Bright Addons for Gutenberg Blocks
 * Plugin URI:        https://brightaddons.com/
 * Description:       62 beautiful, fast blocks with entrance animations, a Header & Footer Builder and mega menus for the WordPress block editor, translation ready and WPML compatible: Hero Slider with video, Image Slider, Flex / Grid Container, Nav Menu, Form, responsive Section & Columns, advanced heading, info box, tabs, FAQ with schema, pricing table, live search, image gallery, code block, recipe card, QR code, form stylers and more.
 * Version:           1.9.2
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            Bright Addons
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       bright-addons-blocks-library
 * Domain Path:       /languages
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

// Bright Addons Pro ships a copy of this plugin: only one copy may load.
if ( defined( 'BABL_VERSION' ) ) {
	return;
}

define( 'BABL_VERSION', '1.9.2' );
define( 'BABL_FILE', __FILE__ );
define( 'BABL_PATH', plugin_dir_path( __FILE__ ) );
define( 'BABL_URL', plugin_dir_url( __FILE__ ) );

require_once BABL_PATH . 'includes/helpers.php';
require_once BABL_PATH . 'includes/icons.php';
require_once BABL_PATH . 'includes/class-babl-plugin.php';
require_once BABL_PATH . 'includes/class-babl-admin.php';
require_once BABL_PATH . 'includes/class-babl-theme-builder.php';
require_once BABL_PATH . 'includes/class-babl-page-templates.php';
require_once BABL_PATH . 'includes/class-babl-review-notice.php';

// Server-side helpers that belong to single blocks (search endpoint, form plugins and so on).
foreach ( (array) glob( BABL_PATH . 'includes/blocks/*.php' ) as $babl_file ) {
	require_once $babl_file;
}
unset( $babl_file );

BABL_Plugin::instance();
BABL_Theme_Builder::init();
BABL_Page_Templates::init();

if ( is_admin() ) {
	BABL_Admin::instance();
	// The review request is for the wordpress.org plugin, not for the copy inside Pro.
	if ( ! defined( 'BABL_BUNDLED' ) ) {
		BABL_Review_Notice::instance();
	}
}

register_activation_hook( __FILE__, array( 'BABL_Plugin', 'activate' ) );
