<?php

defined( 'ABSPATH' ) || exit;

add_filter( 'babl_editor_sources', 'babl_switcher_editor_sources' );

function babl_switcher_editor_sources( $sources ) {
	$list  = array();
	$posts = get_posts(
		array(
			'post_type'      => 'wp_block',
			'post_status'    => 'publish',
			'posts_per_page' => 200,
			'orderby'        => 'title',
			'order'          => 'ASC',
		)
	);
	foreach ( $posts as $post ) {
		$list[] = array(
			'value' => (string) $post->ID,
			'label' => '' !== $post->post_title ? $post->post_title : '#' . $post->ID,
		);
	}
	$sources['bablPatterns'] = $list;
	return $sources;
}

function babl_switcher_pattern_html( $id ) {
	static $stack = array();
	$id = absint( $id );
	if ( ! $id || isset( $stack[ $id ] ) ) {
		return '';
	}
	$post = get_post( $id );
	if ( ! $post || 'wp_block' !== $post->post_type || 'publish' !== $post->post_status || post_password_required( $post ) ) {
		return '';
	}
	$stack[ $id ] = true;
	$html         = do_blocks( $post->post_content );
	unset( $stack[ $id ] );
	return $html;
}
