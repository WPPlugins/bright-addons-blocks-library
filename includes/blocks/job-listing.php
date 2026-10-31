<?php
/**
 * Job Listing block helpers.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Filter key from a label (department, location or job type).
 *
 * @param string $label Label.
 * @return string
 */
function babl_job_listing_key( $label ) {
	$label = trim( (string) $label );
	return '' === $label ? '' : substr( md5( strtolower( $label ) ), 0, 10 );
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_job_listing_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
