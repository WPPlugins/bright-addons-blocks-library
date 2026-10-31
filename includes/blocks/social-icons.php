<?php
/**
 * Social Icons – networks, share URLs and the current page.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Supported networks: label, icon name and brand color.
 *
 * @return array
 */
function babl_social_icons_networks() {
	return array(
		'facebook'  => array( 'Facebook', 'brand-facebook', '#1877f2' ),
		'x'         => array( 'X', 'brand-x', '#000000' ),
		'linkedin'  => array( 'LinkedIn', 'brand-linkedin', '#0a66c2' ),
		'instagram' => array( 'Instagram', 'brand-instagram', '#e4405f' ),
		'youtube'   => array( 'YouTube', 'brand-youtube', '#ff0000' ),
		'tiktok'    => array( 'TikTok', 'brand-tiktok', '#010101' ),
		'pinterest' => array( 'Pinterest', 'brand-pinterest', '#e60023' ),
		'whatsapp'  => array( 'WhatsApp', 'brand-whatsapp', '#25d366' ),
		'telegram'  => array( 'Telegram', 'brand-telegram', '#26a5e4' ),
		'reddit'    => array( 'Reddit', 'brand-reddit', '#ff4500' ),
		'threads'   => array( 'Threads', 'brand-threads', '#000000' ),
		'github'    => array( 'GitHub', 'brand-github', '#181717' ),
		'dribbble'  => array( 'Dribbble', 'brand-dribbble', '#ea4c89' ),
		'behance'   => array( 'Behance', 'brand-behance', '#1769ff' ),
		'email'     => array( __( 'Email', 'bright-addons-blocks-library' ), 'mail', '#6f4efb' ),
		'custom'    => array( __( 'Link', 'bright-addons-blocks-library' ), 'link', '#6f4efb' ),
	);
}

/**
 * Share URL for a network.
 *
 * @param string $network Network key.
 * @param string $url     Page URL.
 * @param string $title   Page title.
 * @return string Empty when the network cannot share.
 */
function babl_social_icons_share_url( $network, $url, $title ) {
	$u = rawurlencode( $url );
	$t = rawurlencode( wp_strip_all_tags( html_entity_decode( $title, ENT_QUOTES, 'UTF-8' ) ) );
	switch ( $network ) {
		case 'facebook':
			return 'https://www.facebook.com/sharer/sharer.php?u=' . $u;
		case 'x':
			return 'https://x.com/intent/post?url=' . $u . '&text=' . $t;
		case 'linkedin':
			return 'https://www.linkedin.com/sharing/share-offsite/?url=' . $u;
		case 'pinterest':
			return 'https://pinterest.com/pin/create/button/?url=' . $u . '&description=' . $t;
		case 'whatsapp':
			return 'https://api.whatsapp.com/send?text=' . $t . '%20' . $u;
		case 'telegram':
			return 'https://t.me/share/url?url=' . $u . '&text=' . $t;
		case 'reddit':
			return 'https://www.reddit.com/submit?url=' . $u . '&title=' . $t;
		case 'threads':
			return 'https://www.threads.com/intent/post?text=' . $t . '%20' . $u;
		case 'email':
			return 'mailto:?subject=' . $t . '&body=' . $u;
	}
	return '';
}

/**
 * URL and title of the page being viewed.
 *
 * @return array
 */
function babl_social_icons_current_page() {
	if ( is_singular() ) {
		$id = get_queried_object_id();
		return array( get_permalink( $id ), get_the_title( $id ) );
	}
	if ( is_front_page() || is_home() ) {
		return array( home_url( '/' ), get_bloginfo( 'name' ) );
	}
	$object = get_queried_object();
	if ( $object instanceof WP_Term ) {
		$link = get_term_link( $object );
		return array( is_wp_error( $link ) ? home_url( '/' ) : $link, $object->name );
	}
	$post_id = get_the_ID();
	if ( $post_id ) {
		return array( get_permalink( $post_id ), get_the_title( $post_id ) );
	}
	return array( home_url( '/' ), get_bloginfo( 'name' ) );
}
