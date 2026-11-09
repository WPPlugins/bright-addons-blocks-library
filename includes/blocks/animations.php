<?php
/**
 * Entrance animations for every block, Section and Column.
 *
 * Blocks have an "Entrance animation" panel (attributes bablAnim, bablAnimDelay, bablAnimDur);
 * Section and Column have the same choices in their own Animation panel (animation,
 * animDelay, animDuration). The outer element of the block gets the classes, and
 * assets/css/animations.css + assets/js/animations.js play the animation once, when the
 * block scrolls into view. Both files load only on pages that use an animation.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Registers the animation stylesheet and script.
 *
 * @return void
 */
function babl_animations_register() {
	wp_register_style( 'babl-animations', BABL_URL . 'assets/css/animations.css', array(), BABL_VERSION );
	wp_register_script(
		'babl-animations',
		BABL_URL . 'assets/js/animations.js',
		array(),
		BABL_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}
add_action( 'init', 'babl_animations_register', 5 );

/**
 * Every animation name, the same set Elementor offers (plus Flip In X / Y and Zoom Out).
 *
 * @return string[]
 */
function babl_animations_list() {
	return array(
		'fade-in', 'fade-in-up', 'fade-in-down', 'fade-in-left', 'fade-in-right',
		'zoom-in', 'zoom-in-up', 'zoom-in-down', 'zoom-in-left', 'zoom-in-right', 'zoom-out',
		'bounce-in', 'bounce-in-up', 'bounce-in-down', 'bounce-in-left', 'bounce-in-right',
		'slide-in-up', 'slide-in-down', 'slide-in-left', 'slide-in-right',
		'rotate-in', 'rotate-in-down-left', 'rotate-in-down-right', 'rotate-in-up-left', 'rotate-in-up-right',
		'light-speed-in-left', 'light-speed-in-right', 'roll-in', 'flip-in-x', 'flip-in-y',
		'bounce', 'flash', 'pulse', 'rubber-band', 'shake', 'head-shake', 'swing', 'tada', 'wobble', 'jello',
	);
}

/**
 * Turns a saved value (also the names used before 1.5.1) into a known animation name.
 *
 * @param mixed $value Saved value.
 * @return string Animation name, or '' for none.
 */
function babl_animations_name( $value ) {
	$value = is_string( $value ) ? $value : '';
	$old   = array(
		'fade'       => 'fade-in',
		'fade-up'    => 'fade-in-up',
		'fade-down'  => 'fade-in-down',
		'fade-left'  => 'fade-in-right', // Was labelled "Fade from right".
		'fade-right' => 'fade-in-left',  // Was labelled "Fade from left".
	);
	if ( isset( $old[ $value ] ) ) {
		$value = $old[ $value ];
	}
	return in_array( $value, babl_animations_list(), true ) ? $value : '';
}

/**
 * Classes and CSS variables for an animated element. Also loads the files.
 *
 * @param mixed $name  Animation (saved value).
 * @param mixed $delay Delay in ms.
 * @param mixed $dur   Duration in ms.
 * @return array|null array( 'classes' => string[], 'style' => string ), or null for none.
 */
function babl_animations_args( $name, $delay, $dur ) {
	$name = babl_animations_name( $name );
	if ( '' === $name ) {
		return null;
	}
	$delay = min( 5000, absint( $delay ) );
	$dur   = is_numeric( $dur ) && $dur > 0 ? min( 5000, max( 100, absint( $dur ) ) ) : 1000;
	wp_enqueue_style( 'babl-animations' );
	wp_enqueue_script( 'babl-animations' );
	return array(
		'classes' => array( 'babl-anim', 'babl-anim--' . $name ),
		'style'   => '--babl-anim-delay:' . $delay . 'ms;--babl-anim-dur:' . $dur . 'ms',
	);
}

/**
 * Adds the animation to the outer element of an animated block.
 *
 * @param string $html  Block HTML.
 * @param array  $block Parsed block.
 * @return string
 */
function babl_animations_render( $html, $block ) {
	if ( empty( $block['attrs']['bablAnim'] ) || empty( $block['blockName'] ) || 0 !== strpos( $block['blockName'], 'bright-addons' ) ) {
		return $html;
	}
	if ( '' === trim( (string) $html ) || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return $html; // The editor preview shows the block as it looks after the animation.
	}
	$args = babl_animations_args(
		$block['attrs']['bablAnim'],
		isset( $block['attrs']['bablAnimDelay'] ) ? $block['attrs']['bablAnimDelay'] : 0,
		isset( $block['attrs']['bablAnimDur'] ) ? $block['attrs']['bablAnimDur'] : 1000
	);
	if ( ! $args ) {
		return $html;
	}
	$tags = new WP_HTML_Tag_Processor( $html );
	if ( ! $tags->next_tag() ) {
		return $html;
	}
	foreach ( $args['classes'] as $class ) {
		$tags->add_class( $class );
	}
	$style = rtrim( trim( (string) $tags->get_attribute( 'style' ) ), ';' );
	$tags->set_attribute( 'style', ( '' !== $style ? $style . ';' : '' ) . $args['style'] );
	return $tags->get_updated_html();
}
add_filter( 'render_block', 'babl_animations_render', 10, 2 );
