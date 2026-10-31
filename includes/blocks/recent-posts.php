<?php
/**
 * Recent Posts block: editor list of categories and the details line.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'babl_editor_sources', 'babl_recent_posts_editor_sources' );

/**
 * Categories for the sidebar, plus the post type list if no other block added it.
 *
 * @param array $sources Sources.
 * @return array
 */
function babl_recent_posts_editor_sources( $sources ) {
	$list  = array();
	$terms = get_terms(
		array(
			'taxonomy'   => 'category',
			'hide_empty' => false,
			'number'     => 200,
		)
	);
	if ( ! is_wp_error( $terms ) ) {
		foreach ( $terms as $term ) {
			$list[] = array(
				'value' => (int) $term->term_id,
				'label' => $term->name,
			);
		}
	}
	$sources['postCategories'] = $list;
	if ( ! isset( $sources['postTypes'] ) ) {
		$types = array();
		foreach ( babl_recent_posts_types() as $value => $label ) {
			$types[] = array(
				'value' => $value,
				'label' => $label,
			);
		}
		$sources['postTypes'] = $types;
	}
	return $sources;
}

/**
 * Public, viewable post types, as slug => label.
 *
 * @return array
 */
function babl_recent_posts_types() {
	$out = array();
	foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $slug => $type ) {
		if ( 'attachment' === $slug || ! is_post_type_viewable( $type ) ) {
			continue;
		}
		$out[ $slug ] = $type->labels->name;
	}
	return $out;
}

/**
 * Details line (escaped) for the current post in the loop.
 *
 * @param array  $meta   Chosen details.
 * @param string $format Date format: site or relative.
 * @return string
 */
function babl_recent_posts_meta( $meta, $format ) {
	$parts = array();
	foreach ( (array) $meta as $key ) {
		if ( 'date' === $key ) {
			$when    = 'relative' === $format
				/* translators: %s: time difference, for example "3 days". */
				? sprintf( __( '%s ago', 'bright-addons-blocks-library' ), human_time_diff( (int) get_post_time( 'U', true ), time() ) )
				: get_the_date();
			$parts[] = '<time datetime="' . esc_attr( get_the_date( DATE_W3C ) ) . '">' . esc_html( $when ) . '</time>';
		} elseif ( 'category' === $key ) {
			$cats = get_the_category();
			if ( ! empty( $cats ) ) {
				$parts[] = '<span class="babl-rp__cat">' . esc_html( $cats[0]->name ) . '</span>';
			}
		} elseif ( 'author' === $key ) {
			$name = (string) get_the_author();
			if ( '' !== $name ) {
				$parts[] = '<span>' . esc_html( $name ) . '</span>';
			}
		} elseif ( 'comments' === $key ) {
			$count   = (int) get_comments_number();
			$parts[] = '<span>' . esc_html(
				sprintf(
					/* translators: %s: number of comments. */
					_n( '%s comment', '%s comments', $count, 'bright-addons-blocks-library' ),
					number_format_i18n( $count )
				)
			) . '</span>';
		}
	}
	return implode( '<span class="babl-rp__sep" aria-hidden="true">&middot;</span>', $parts );
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_recent_posts_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
