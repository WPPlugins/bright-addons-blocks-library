<?php
/**
 * Clean up when the plugin is deleted.
 *
 * @package BrightAddonsBlocksLibrary
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'babl_disabled_blocks' );
delete_option( 'babl_installed' );
delete_option( 'babl_review_notice' );
