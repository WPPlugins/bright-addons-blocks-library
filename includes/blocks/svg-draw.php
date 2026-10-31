<?php
/**
 * SVG Draw block: the built-in drawings and a safe reader for SVG files from
 * the Media Library.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Built-in line drawings: view box and markup (static, trusted).
 *
 * @return array
 */
function babl_svg_draw_drawings() {
	return array(
		'check'     => array( '0 0 24 24', '<circle cx="12" cy="12" r="9.5"/><path d="M7.5 12.5l3 3 6-7"/>' ),
		'star'      => array( '0 0 24 24', '<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.4l-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/>' ),
		'heart'     => array( '0 0 24 24', '<path d="M12 20.5S3 15 3 8.8C3 6 5.1 4 7.7 4c1.8 0 3.3 1 4.3 2.4C13 5 14.5 4 16.3 4 18.9 4 21 6 21 8.8c0 6.2-9 11.7-9 11.7z"/>' ),
		'bulb'      => array( '0 0 24 24', '<path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M9.5 19h5M10.5 21.5h3"/>' ),
		'rocket'    => array( '0 0 24 24', '<path d="M14.5 4.5c2-1.3 4.2-1.8 6-1.5.3 1.8-.2 4-1.5 6L12.5 15.5 8 11z"/><circle cx="15.8" cy="7.7" r="1.5"/><path d="M8 11l-3.5-.5 2.5-3h4M12.5 15.5l.5 3.5 3-2.5v-4"/><path d="M6.5 15.5c-1.5.5-2.5 2-3 5 3-.5 4.5-1.5 5-3"/>' ),
		'mail'      => array( '0 0 24 24', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>' ),
		'chat'      => array( '0 0 24 24', '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-5.5 4v-4.5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5z"/><path d="M8 9.5h8M8 12.5h5"/>' ),
		'cart'      => array( '0 0 24 24', '<path d="M2.5 3.5h3l2.4 11h10.6l2-8H6.6"/><circle cx="9.5" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>' ),
		'house'     => array( '0 0 24 24', '<path d="M3.5 11L12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>' ),
		'leaf'      => array( '0 0 24 24', '<path d="M20 4C10 4 4.5 9 4.5 15.5c0 2 .5 3.5 1.5 4.5s2.5 1.5 4.5 1.5C17 21.5 20 14 20 4z"/><path d="M4 21c4-6 8-9 12-11"/>' ),
		'arrow'     => array( '0 0 24 24', '<path d="M4 19C7 9 13 5.5 20 6"/><path d="M15.5 3l4.5 3-3 4.5"/>' ),
		'signature' => array( '0 0 120 48', '<path d="M6 36c6-2 9-16 14-24 4-6 9-4 6 4-3 9-8 20-4 21 5 1 9-14 14-16 4-1 1 10 6 10 4 0 7-10 12-10 4 0 2 8 6 8 5 0 9-6 14-7 6-1 6 6 12 6 6 0 10-4 18-5"/><path d="M30 42c20-3 50-4 82-2"/>' ),
		'underline' => array( '0 0 200 24', '<path d="M4 15C40 6 92 4 196 9"/><path d="M28 20c40-5 92-6 150-3"/>' ),
		'circle'    => array( '0 0 200 100', '<path d="M128 10C72 2 14 18 8 48c-6 30 52 48 104 46 52-2 86-22 82-46-4-24-48-40-110-34"/>' ),
	);
}

/**
 * Tags and attributes kept from an SVG: shapes, groups and gradients only.
 * No scripts, styles, links, images, <use> or event attributes.
 *
 * @return array
 */
function babl_svg_draw_kses() {
	$common = array(
		'id'                => true,
		'class'             => true,
		'transform'         => true,
		'fill'              => true,
		'fill-rule'         => true,
		'fill-opacity'      => true,
		'clip-rule'         => true,
		'clip-path'         => true,
		'stroke'            => true,
		'stroke-width'      => true,
		'stroke-linecap'    => true,
		'stroke-linejoin'   => true,
		'stroke-miterlimit' => true,
		'stroke-opacity'    => true,
		'stroke-dasharray'  => true,
		'opacity'           => true,
		'vector-effect'     => true,
	);
	$shape  = array_merge(
		$common,
		array_fill_keys( array( 'd', 'points', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height', 'pathlength' ), true )
	);
	return array(
		'svg'            => array_merge( $common, array_fill_keys( array( 'viewbox', 'width', 'height', 'preserveaspectratio', 'xmlns', 'aria-hidden', 'focusable' ), true ) ),
		'g'              => $common,
		'path'           => $shape,
		'circle'         => $shape,
		'ellipse'        => $shape,
		'line'           => $shape,
		'polyline'       => $shape,
		'polygon'        => $shape,
		'rect'           => $shape,
		'defs'           => array(),
		'lineargradient' => array_fill_keys( array( 'id', 'x1', 'y1', 'x2', 'y2', 'gradientunits', 'gradienttransform' ), true ),
		'radialgradient' => array_fill_keys( array( 'id', 'cx', 'cy', 'r', 'fx', 'fy', 'gradientunits', 'gradienttransform' ), true ),
		'stop'           => array_fill_keys( array( 'offset', 'stop-color', 'stop-opacity' ), true ),
		'clippath'       => array( 'id' => true ),
	);
}

/**
 * Cleaned SVG markup of a Media Library file. Empty when it can't be used.
 *
 * @param mixed $file File attribute ({id, url, name}).
 * @return string
 */
function babl_svg_draw_file( $file ) {
	$id = is_array( $file ) && isset( $file['id'] ) ? absint( $file['id'] ) : 0;
	if ( ! $id || 'image/svg+xml' !== get_post_mime_type( $id ) ) {
		return '';
	}

	$cache_key = 'babl_svg_draw_' . $id . '_' . (int) get_post_modified_time( 'U', true, $id );
	$cached    = wp_cache_get( $cache_key, 'babl' );
	if ( is_string( $cached ) ) {
		return $cached;
	}

	// Only read a file that really sits in the uploads folder, and only a small one.
	$path    = get_attached_file( $id );
	$uploads = wp_get_upload_dir();
	$real    = $path ? realpath( $path ) : false;
	$base    = realpath( $uploads['basedir'] );
	if ( ! $real || ! $base || 0 !== strpos( $real, $base . DIRECTORY_SEPARATOR ) || ! is_readable( $real ) || filesize( $real ) > 300000 ) {
		return '';
	}

	$raw = file_get_contents( $real ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Local file in the uploads folder.
	if ( ! is_string( $raw ) || false === stripos( $raw, '<svg' ) ) {
		return '';
	}

	// Drop everything before <svg> (XML prolog, doctype, comments) and whole blocks whose text must not survive.
	$raw = substr( $raw, (int) stripos( $raw, '<svg' ) );
	$raw = preg_replace( '#<(script|style|foreignObject|title|desc|metadata|a|image|use|text)\b.*?</\1\s*>#is', '', $raw );
	$raw = preg_replace( '#<!--.*?-->#s', '', (string) $raw );
	$raw = preg_replace( '#<!\[CDATA\[.*?\]\]>#s', '', (string) $raw );
	$svg = wp_kses( (string) $raw, babl_svg_draw_kses() );
	$end = strripos( $svg, '</svg>' );
	$svg = false === $end ? '' : substr( $svg, 0, $end + 6 );

	wp_cache_set( $cache_key, $svg, 'babl', HOUR_IN_SECONDS );
	return $svg;
}
