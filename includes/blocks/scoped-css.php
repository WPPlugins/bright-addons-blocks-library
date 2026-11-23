<?php
/**
 * Helpers for style rules scoped to one block: numbers from attributes, rule lists and printing.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * A number attribute inside a range. Empty, not numeric or negative values mean "use the default".
 *
 * @param array  $a         Attributes.
 * @param string $key       Attribute name.
 * @param float  $min       Smallest value.
 * @param float  $max       Largest value.
 * @param bool   $zero_ok   Whether 0 is a value (otherwise 0 means the default).
 * @return float|null
 */
function babl_css_num( $a, $key, $min, $max, $zero_ok = false ) {
	$v = babl_attr( $a, $key, null );
	if ( ! is_numeric( $v ) ) {
		return null;
	}
	$v = (float) $v;
	if ( $v < 0 || ( ! $zero_ok && 0.0 === $v ) ) {
		return null;
	}
	return max( $min, min( $max, $v ) );
}

/**
 * Collects CSS rules: babl_css_rules( $rules, $selector, $prop, $value ) adds one declaration.
 *
 * @param array  $rules    Rules, keyed by selector (changed in place).
 * @param string $selector Selector.
 * @param string $prop     Property.
 * @param mixed  $value    Value; null or '' adds nothing.
 * @return void
 */
function babl_css_add( &$rules, $selector, $prop, $value ) {
	if ( null === $value || '' === $value ) {
		return;
	}
	$rules[ $selector ][] = $prop . ':' . $value;
}

/**
 * Turns a rule list into CSS text.
 *
 * @param array $rules Rules keyed by selector.
 * @return string
 */
function babl_css_join( $rules ) {
	$css = '';
	foreach ( $rules as $selector => $decls ) {
		$css .= $selector . '{' . implode( ';', $decls ) . '}';
	}
	return $css;
}

/**
 * A background from one or two colors: a color, or a linear gradient.
 *
 * @param string $one   First color.
 * @param string $two   Second color.
 * @param int    $angle Angle in degrees.
 * @return string '' when there is no color.
 */
function babl_css_bg( $one, $two, $angle = 135 ) {
	$one = babl_color( (string) $one );
	$two = babl_color( (string) $two );
	if ( '' !== $two ) {
		return 'linear-gradient(' . max( 0, min( 360, (int) $angle ) ) . 'deg,' . ( '' !== $one ? $one : 'transparent' ) . ',' . $two . ')';
	}
	return $one;
}

/**
 * Prints scoped CSS: inline in block previews and admin screens, in the page styles otherwise.
 *
 * @param string $css CSS.
 * @param string $id  Style id.
 * @return string HTML to print before the block (only in previews).
 */
function babl_css_print( $css, $id ) {
	$css = wp_strip_all_tags( (string) $css );
	if ( '' === $css ) {
		return '';
	}
	if ( ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || is_admin() ) {
		return '<style id="' . esc_attr( $id ) . '-css">' . $css . '</style>';
	}
	if ( ! wp_style_is( 'babl-block-styles', 'registered' ) ) {
		wp_register_style( 'babl-block-styles', false, array(), BABL_VERSION );
	}
	wp_enqueue_style( 'babl-block-styles' );
	wp_add_inline_style( 'babl-block-styles', $css );
	return '';
}
