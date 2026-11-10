<?php

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'babl_lottie_register', 5 );
add_filter( 'upload_mimes', 'babl_lottie_mimes' );
add_filter( 'wp_check_filetype_and_ext', 'babl_lottie_filetype', 10, 4 );

function babl_lottie_register() {
	wp_register_script( 'babl-lottie-player', BABL_URL . 'assets/vendor/lottie/lottie_light.js', array(), '5.12.2', array( 'in_footer' => true ) );
}

function babl_lottie_mimes( $mimes ) {
	if ( current_user_can( 'upload_files' ) && BABL_Plugin::block_available( 'lottie' ) && ! in_array( 'lottie', BABL_Plugin::disabled_blocks(), true ) ) {
		$mimes['json'] = 'application/json';
	}
	return $mimes;
}

function babl_lottie_filetype( $data, $file, $filename, $mimes ) {
	if ( ! empty( $data['ext'] ) || 'json' !== strtolower( (string) pathinfo( (string) $filename, PATHINFO_EXTENSION ) ) ) {
		return $data;
	}
	if ( ! isset( $mimes['json'] ) || ! is_readable( $file ) ) {
		return $data;
	}
	$head = (string) file_get_contents( $file, false, null, 0, 4096 );
	if ( ! preg_match( '/^\s*\{/', $head ) || false === strpos( $head, '"layers"' ) && false === strpos( $head, '"v"' ) ) {
		return $data;
	}
	$data['ext']             = 'json';
	$data['type']            = 'application/json';
	$data['proper_filename'] = false;
	return $data;
}

function babl_lottie_source( $a ) {
	$file = babl_attr( $a, 'file', array() );
	if ( is_array( $file ) && ! empty( $file['id'] ) ) {
		$url = wp_get_attachment_url( absint( $file['id'] ) );
		if ( $url ) {
			return $url;
		}
	}
	$url = trim( (string) babl_attr( $a, 'url', '' ) );
	if ( '' !== $url && wp_http_validate_url( $url ) ) {
		return $url;
	}
	return BABL_URL . 'assets/vendor/lottie/bright-dots.json';
}
