<?php
/**
 * Entrance animation for every block.
 *
 * Each block has an "Entrance animation" panel (attributes bablAnim, bablAnimDelay,
 * bablAnimDur). The block's outer element gets the animation classes here, and the small
 * layout-view.js script plays the animation once the block scrolls into view.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Animation names.
 *
 * @return string[]
 */
function babl_animations_list() {
	return array( 'fade', 'fade-up', 'fade-down', 'fade-left', 'fade-right', 'zoom-in', 'zoom-out' );
}

/**
 * Adds the animation classes and timing to the outer element of an animated block.
 *
 * @param string $html  Block HTML.
 * @param array  $block Parsed block.
 * @return string
 */
function babl_animations_render( $html, $block ) {
	if ( empty( $block['attrs']['bablAnim'] ) || '' === trim( (string) $html ) ) {
		return $html;
	}
	if ( empty( $block['blockName'] ) || 0 !== strpos( $block['blockName'], 'bright-addons' ) ) {
		return $html;
	}
	$anim = (string) $block['attrs']['bablAnim'];
	if ( ! in_array( $anim, babl_animations_list(), true ) ) {
		return $html;
	}
	// The editor preview shows the block as it looks after the animation.
	if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
		return $html;
	}
	$delay = isset( $block['attrs']['bablAnimDelay'] ) ? min( 2000, absint( $block['attrs']['bablAnimDelay'] ) ) : 0;
	$dur   = isset( $block['attrs']['bablAnimDur'] ) ? min( 2000, max( 200, absint( $block['attrs']['bablAnimDur'] ) ) ) : 700;

	$tags = new WP_HTML_Tag_Processor( $html );
	if ( ! $tags->next_tag() ) {
		return $html;
	}
	$tags->add_class( 'babl-anim' );
	$tags->add_class( 'babl-anim--' . $anim );
	$style = (string) $tags->get_attribute( 'style' );
	$style = rtrim( trim( $style ), ';' );
	$style = ( '' !== $style ? $style . ';' : '' ) . '--babl-anim-delay:' . $delay . 'ms;--babl-anim-dur:' . $dur . 'ms';
	$tags->set_attribute( 'style', $style );

	wp_enqueue_script( 'babl-layout-view' );
	wp_enqueue_style( 'babl-common' );
	return $tags->get_updated_html();
}
add_filter( 'render_block', 'babl_animations_render', 10, 2 );
