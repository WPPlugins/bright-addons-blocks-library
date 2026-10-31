<?php
/**
 * Post Info block: editor list of taxonomies and the markup of each detail.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'babl_editor_sources', 'babl_post_info_editor_sources' );

/**
 * Taxonomies for the "Categories" detail.
 *
 * @param array $sources Sources.
 * @return array
 */
function babl_post_info_editor_sources( $sources ) {
	$list = array();
	foreach ( get_taxonomies( array( 'public' => true ), 'objects' ) as $tax ) {
		if ( in_array( $tax->name, array( 'post_format', 'post_tag' ), true ) || ! is_taxonomy_viewable( $tax ) ) {
			continue;
		}
		$list[] = array(
			'value' => $tax->name,
			'label' => $tax->labels->singular_name,
		);
	}
	$sources['postInfoTaxonomies'] = $list;
	return $sources;
}

/**
 * The post to describe: the block context, the current post, or – in the
 * editor preview, where there is often no post – the latest published post.
 *
 * @param WP_Block|null $block Block instance.
 * @return WP_Post|null
 */
function babl_post_info_post( $block ) {
	$id = 0;
	if ( $block instanceof WP_Block && ! empty( $block->context['postId'] ) ) {
		$id = absint( $block->context['postId'] );
	}
	if ( ! $id ) {
		$id = (int) get_the_ID();
	}
	$post = $id ? get_post( $id ) : null;
	if ( $post instanceof WP_Post ) {
		return $post;
	}
	$latest = get_posts(
		array(
			'post_type'        => 'post',
			'post_status'      => 'publish',
			'numberposts'      => 1,
			'has_password'     => false,
			'suppress_filters' => false,
		)
	);
	return $latest ? $latest[0] : null;
}

/**
 * Reading time in minutes.
 *
 * @param WP_Post $post Post.
 * @param int     $wpm  Words per minute.
 * @return int
 */
function babl_post_info_minutes( $post, $wpm ) {
	$text  = wp_strip_all_tags( strip_shortcodes( (string) $post->post_content ) );
	$words = preg_split( '/\s+/u', trim( $text ), -1, PREG_SPLIT_NO_EMPTY );
	$count = is_array( $words ) ? count( $words ) : 0;
	return max( 1, (int) ceil( $count / max( 50, $wpm ) ) );
}

/**
 * A formatted date of the post.
 *
 * @param WP_Post $post     Post.
 * @param string  $format   PHP date format, '' for the site setting, or `ago`.
 * @param bool    $modified Use the updated date.
 * @return string
 */
function babl_post_info_date( $post, $format, $modified ) {
	if ( 'ago' === $format ) {
		$time = $modified ? get_post_modified_time( 'U', true, $post ) : get_post_time( 'U', true, $post );
		/* translators: %s: time span, for example "3 days". */
		return sprintf( __( '%s ago', 'bright-addons-blocks-library' ), human_time_diff( (int) $time, time() ) );
	}
	return $modified ? (string) get_the_modified_date( $format, $post ) : (string) get_the_date( $format, $post );
}

/**
 * Inner HTML of one detail (escaped), or '' when there is nothing to show.
 *
 * @param array   $item Item settings.
 * @param WP_Post $post Post.
 * @param int     $wpm  Words per minute.
 * @return string
 */
function babl_post_info_item( $item, $post, $wpm ) {
	$type  = babl_choice( babl_attr( $item, 'type', 'date' ), array( 'author', 'date', 'updated', 'time', 'reading', 'terms', 'tags', 'comments', 'custom' ), 'date' );
	$link  = (bool) babl_attr( $item, 'link', true );
	$limit = max( 1, min( 20, absint( babl_attr( $item, 'termLimit', 3 ) ) ) );

	switch ( $type ) {
		case 'author':
			$author = (int) $post->post_author;
			$name   = (string) get_the_author_meta( 'display_name', $author );
			if ( '' === $name ) {
				return '';
			}
			$html = '';
			if ( babl_attr( $item, 'avatar', false ) ) {
				$html .= (string) get_avatar( $author, 64, '', '', array( 'class' => 'babl-pi__avatar' ) );
			}
			$text = esc_html( $name );
			if ( $link ) {
				$text = '<a href="' . esc_url( get_author_posts_url( $author ) ) . '">' . $text . '</a>';
			}
			return $html . '<span class="babl-pi__text">' . $text . '</span>';

		case 'date':
		case 'updated':
			$modified = 'updated' === $type;
			$format   = babl_choice( babl_attr( $item, 'dateFormat', '' ), array( '', 'F j, Y', 'j F Y', 'Y-m-d', 'm/d/Y', 'd/m/Y', 'ago' ), '' );
			$iso      = $modified ? get_post_modified_time( 'c', false, $post ) : get_post_time( 'c', false, $post );
			$out      = '<time datetime="' . esc_attr( (string) $iso ) . '">' . esc_html( babl_post_info_date( $post, $format, $modified ) ) . '</time>';
			if ( $link && ! $modified ) {
				$url = get_day_link( (int) get_post_time( 'Y', false, $post ), (int) get_post_time( 'n', false, $post ), (int) get_post_time( 'j', false, $post ) );
				$out = '<a href="' . esc_url( $url ) . '">' . $out . '</a>';
			}
			return '<span class="babl-pi__text">' . $out . '</span>';

		case 'time':
			$format = babl_choice( babl_attr( $item, 'timeFormat', '' ), array( '', 'g:i a', 'H:i' ), '' );
			$format = '' !== $format ? $format : (string) get_option( 'time_format' );
			return '<span class="babl-pi__text"><time datetime="' . esc_attr( (string) get_post_time( 'c', false, $post ) ) . '">' . esc_html( (string) get_the_time( $format, $post ) ) . '</time></span>';

		case 'reading':
			$minutes = babl_post_info_minutes( $post, $wpm );
			/* translators: %d: minutes needed to read the post. */
			return '<span class="babl-pi__text">' . esc_html( sprintf( _n( '%d min read', '%d min read', $minutes, 'bright-addons-blocks-library' ), $minutes ) ) . '</span>';

		case 'terms':
		case 'tags':
			$taxonomy = 'tags' === $type ? 'post_tag' : sanitize_key( babl_post_info_str( $item, 'taxonomy', 'category' ) );
			$taxonomy = '' !== $taxonomy ? $taxonomy : 'category';
			if ( ! taxonomy_exists( $taxonomy ) || ! is_taxonomy_viewable( $taxonomy ) ) {
				return '';
			}
			$terms = get_the_terms( $post, $taxonomy );
			if ( ! is_array( $terms ) || ! $terms ) {
				return '';
			}
			$parts = array();
			foreach ( array_slice( $terms, 0, $limit ) as $term ) {
				$name = esc_html( $term->name );
				if ( $link ) {
					$url  = get_term_link( $term );
					$name = is_wp_error( $url ) ? $name : '<a href="' . esc_url( $url ) . '">' . $name . '</a>';
				}
				$parts[] = $name;
			}
			return '<span class="babl-pi__text">' . implode( '<span class="babl-pi__comma">, </span>', $parts ) . '</span>';

		case 'comments':
			$count = (int) get_comments_number( $post );
			if ( ! comments_open( $post ) && ! $count ) {
				return '';
			}
			$text = 0 === $count
				? __( 'No comments', 'bright-addons-blocks-library' )
				/* translators: %s: number of comments. */
				: sprintf( _n( '%s comment', '%s comments', $count, 'bright-addons-blocks-library' ), number_format_i18n( $count ) );
			$out  = esc_html( $text );
			if ( $link ) {
				$out = '<a href="' . esc_url( get_comments_link( $post ) ) . '">' . $out . '</a>';
			}
			return '<span class="babl-pi__text">' . $out . '</span>';

		case 'custom':
			$text = trim( babl_post_info_str( $item, 'customText', '' ) );
			if ( '' === $text ) {
				return '';
			}
			$out = esc_html( $text );
			$url = trim( babl_post_info_str( $item, 'customUrl', '' ) );
			if ( '' !== $url ) {
				$out = '<a href="' . esc_url( $url ) . '">' . $out . '</a>';
			}
			return '<span class="babl-pi__text">' . $out . '</span>';
	}
	return '';
}

/**
 * Tags allowed in a detail's markup.
 *
 * @return array
 */
function babl_post_info_kses() {
	return array(
		'a'    => array( 'href' => true ),
		'span' => array( 'class' => true ),
		'time' => array( 'datetime' => true ),
		'img'  => array(
			'src'      => true,
			'srcset'   => true,
			'alt'      => true,
			'class'    => true,
			'width'    => true,
			'height'   => true,
			'loading'  => true,
			'decoding' => true,
		),
	);
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_post_info_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
