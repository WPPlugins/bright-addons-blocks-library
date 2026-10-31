<?php
/**
 * Ajax Search block: the live results endpoint and the editor lists.
 *
 * One read-only REST route. It only ever returns published, public content
 * without a password. The post types and taxonomies a block may search are
 * signed into the page (HMAC with a site salt) when the block renders, and
 * every one of them is checked again here, so a visitor can never widen the
 * search to private content or other post types.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * REST namespace. Differs from the Elementor plugin's `bright-addons/v1`, so both plugins can be active.
 */
const BABL_AJAX_SEARCH_NS = 'bright-addons-blocks/v1';

/**
 * Most results per group.
 */
const BABL_AJAX_SEARCH_MAX = 10;

add_action( 'rest_api_init', 'babl_ajax_search_register_route' );
add_filter( 'babl_editor_sources', 'babl_ajax_search_editor_sources' );

/**
 * Lists for the sidebar: post types and taxonomies a block may search.
 * The `postTypes` list is also used by the Recent Posts block.
 *
 * @param array $sources Sources.
 * @return array
 */
function babl_ajax_search_editor_sources( $sources ) {
	$types = array();
	foreach ( babl_ajax_search_post_types() as $value => $label ) {
		$types[] = array(
			'value' => $value,
			'label' => $label,
		);
	}
	$taxes = array();
	foreach ( babl_ajax_search_taxonomies() as $value => $label ) {
		$taxes[] = array(
			'value' => $value,
			'label' => $label,
		);
	}
	if ( ! isset( $sources['postTypes'] ) ) {
		$sources['postTypes'] = $types;
	}
	if ( ! isset( $sources['taxonomies'] ) ) {
		$sources['taxonomies'] = $taxes;
	}
	return $sources;
}

/**
 * Public, viewable post types a block may search, as slug => label.
 *
 * @return array
 */
function babl_ajax_search_post_types() {
	$out = array();
	foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $slug => $type ) {
		// Page builder template types are never searched.
		if ( 'attachment' === $slug || 0 === strpos( $slug, 'elementor' ) || 0 === strpos( $slug, 'e-' ) || ! is_post_type_viewable( $type ) || ( ! empty( $type->exclude_from_search ) && 'page' !== $slug ) ) {
			continue;
		}
		$out[ $slug ] = $type->labels->name;
	}
	return $out;
}

/**
 * Public taxonomies a block may search, as slug => label.
 *
 * @return array
 */
function babl_ajax_search_taxonomies() {
	$out = array();
	foreach ( get_taxonomies( array( 'public' => true ), 'objects' ) as $slug => $tax ) {
		if ( 'post_format' === $slug || ! is_taxonomy_viewable( $tax ) || in_array( $slug, array( 'product_visibility', 'product_type', 'product_shipping_class' ), true ) ) {
			continue;
		}
		$out[ $slug ] = $tax->labels->name;
	}
	return $out;
}

/**
 * Keep only allowed settings.
 *
 * @param mixed $cfg Settings: types, taxes, count, thumb.
 * @return array
 */
function babl_ajax_search_normalize( $cfg ) {
	$cfg   = is_array( $cfg ) ? $cfg : array();
	$types = isset( $cfg['types'] ) && is_array( $cfg['types'] ) ? $cfg['types'] : array();
	$taxes = isset( $cfg['taxes'] ) && is_array( $cfg['taxes'] ) ? $cfg['taxes'] : array();
	$types = array_values( array_intersect( array_map( 'strval', array_filter( $types, 'is_scalar' ) ), array_keys( babl_ajax_search_post_types() ) ) );
	$taxes = array_values( array_intersect( array_map( 'strval', array_filter( $taxes, 'is_scalar' ) ), array_keys( babl_ajax_search_taxonomies() ) ) );
	return array(
		'types' => array_slice( array_unique( $types ), 0, 8 ),
		'taxes' => array_slice( array_unique( $taxes ), 0, 4 ),
		'count' => max( 1, min( BABL_AJAX_SEARCH_MAX, isset( $cfg['count'] ) ? absint( $cfg['count'] ) : 5 ) ),
		'thumb' => ! empty( $cfg['thumb'] ) ? 1 : 0,
	);
}

/**
 * HMAC of a settings string.
 *
 * @param string $raw Settings JSON.
 * @return string
 */
function babl_ajax_search_hash( $raw ) {
	return hash_hmac( 'sha256', (string) $raw, wp_salt( 'nonce' ) . '|babl-ajax-search' );
}

/**
 * The signed settings a block prints on the page.
 *
 * @param array $cfg Settings: types, taxes, count, thumb.
 * @return array cfg (normalized array), raw (JSON) and sig.
 */
function babl_ajax_search_sign( $cfg ) {
	$cfg = babl_ajax_search_normalize( $cfg );
	$raw = (string) wp_json_encode( $cfg );
	return array(
		'cfg' => $cfg,
		'raw' => $raw,
		'sig' => babl_ajax_search_hash( $raw ),
	);
}

/**
 * Search text: plain text, at most 100 characters.
 *
 * @param mixed $value Raw value.
 * @return string
 */
function babl_ajax_search_clean_query( $value ) {
	$value = is_scalar( $value ) ? sanitize_text_field( (string) $value ) : '';
	return function_exists( 'mb_substr' ) ? mb_substr( $value, 0, 100 ) : substr( $value, 0, 100 );
}

/**
 * Register the route.
 *
 * @return void
 */
function babl_ajax_search_register_route() {
	register_rest_route(
		BABL_AJAX_SEARCH_NS,
		'/search',
		array(
			'methods'             => 'GET',
			'callback'            => 'babl_ajax_search_respond',
			// Public on purpose: visitors who are not logged in use the search box. The route is
			// read-only, returns only published, public, non-password content and only searches the
			// post types and taxonomies signed into the block's markup (checked in the callback).
			'permission_callback' => '__return_true',
			'args'                => array(
				'q'   => array(
					'type'              => 'string',
					'required'          => true,
					'sanitize_callback' => 'babl_ajax_search_clean_query',
				),
				'cfg' => array(
					'type'     => 'string',
					'required' => true,
				),
				'sig' => array(
					'type'     => 'string',
					'required' => true,
				),
			),
		)
	);
}

/**
 * REST callback.
 *
 * @param WP_REST_Request $request Request.
 * @return WP_REST_Response|WP_Error
 */
function babl_ajax_search_respond( $request ) {
	$raw = $request->get_param( 'cfg' );
	$sig = $request->get_param( 'sig' );
	$raw = is_string( $raw ) ? $raw : '';
	$sig = is_string( $sig ) ? $sig : '';
	if ( '' === $raw || strlen( $raw ) > 2000 || ! hash_equals( babl_ajax_search_hash( $raw ), $sig ) ) {
		return new WP_Error( 'babl_search_config', __( 'This search box is out of date. Please reload the page.', 'bright-addons-blocks-library' ), array( 'status' => 403 ) );
	}
	$cfg = babl_ajax_search_normalize( json_decode( $raw, true ) );
	$q   = (string) $request->get_param( 'q' );
	$len = function_exists( 'mb_strlen' ) ? mb_strlen( $q ) : strlen( $q );

	$groups = array();
	if ( $len >= 2 ) {
		$type_labels = babl_ajax_search_post_types();
		foreach ( $cfg['types'] as $type ) {
			$items = babl_ajax_search_find_posts( $type, $q, $cfg );
			if ( $items ) {
				$groups[] = array(
					'label' => $type_labels[ $type ],
					'items' => $items,
				);
			}
		}
		$tax_labels = babl_ajax_search_taxonomies();
		foreach ( $cfg['taxes'] as $tax ) {
			$items = babl_ajax_search_find_terms( $tax, $q, $cfg['count'] );
			if ( $items ) {
				$groups[] = array(
					'label' => $tax_labels[ $tax ],
					'items' => $items,
				);
			}
		}
	}

	$response = new WP_REST_Response( array( 'groups' => $groups ) );
	$response->header( 'X-Robots-Tag', 'noindex' );
	return $response;
}

/**
 * Published, public posts of one type.
 *
 * @param string $type Post type.
 * @param string $q    Search text.
 * @param array  $cfg  Settings.
 * @return array
 */
function babl_ajax_search_find_posts( $type, $q, $cfg ) {
	$args = array(
		'post_type'              => $type,
		'post_status'            => 'publish',
		's'                      => $q,
		'has_password'           => false,
		'posts_per_page'         => $cfg['count'],
		'no_found_rows'          => true,
		'ignore_sticky_posts'    => true,
		'suppress_filters'       => false,
		'update_post_term_cache' => false,
		'update_post_meta_cache' => (bool) $cfg['thumb'],
	);
	if ( 'product' === $type && taxonomy_exists( 'product_visibility' ) ) {
		$hidden = array( 'exclude-from-search' );
		if ( 'yes' === get_option( 'woocommerce_hide_out_of_stock_items' ) ) {
			$hidden[] = 'outofstock';
		}
		$args['tax_query'] = array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- Respects the shop's catalog visibility.
			array(
				'taxonomy' => 'product_visibility',
				'field'    => 'name',
				'terms'    => $hidden,
				'operator' => 'NOT IN',
			),
		);
	}
	$query = new WP_Query( $args );
	$items = array();
	foreach ( $query->posts as $post ) {
		// Checked again in case a filter changed the query.
		if ( ! $post instanceof WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password || $type !== $post->post_type ) {
			continue;
		}
		$item = array(
			'title' => html_entity_decode( wp_strip_all_tags( get_the_title( $post ) ), ENT_QUOTES, 'UTF-8' ),
			'url'   => (string) get_permalink( $post ),
		);
		if ( $cfg['thumb'] ) {
			$thumb         = get_the_post_thumbnail_url( $post, 'thumbnail' );
			$item['thumb'] = $thumb ? (string) $thumb : '';
		}
		if ( 'product' === $type && function_exists( 'wc_get_product' ) ) {
			$product = wc_get_product( $post );
			if ( $product ) {
				$item['meta'] = html_entity_decode( wp_strip_all_tags( $product->get_price_html() ), ENT_QUOTES, 'UTF-8' );
			}
		}
		$items[] = $item;
	}
	return $items;
}

/**
 * Terms of one taxonomy whose name contains the search text.
 *
 * @param string $tax   Taxonomy.
 * @param string $q     Search text.
 * @param int    $count Limit.
 * @return array
 */
function babl_ajax_search_find_terms( $tax, $q, $count ) {
	$terms = get_terms(
		array(
			'taxonomy'   => $tax,
			'name__like' => $q,
			'hide_empty' => true,
			'number'     => $count,
		)
	);
	$items = array();
	if ( is_wp_error( $terms ) ) {
		return $items;
	}
	foreach ( $terms as $term ) {
		$link = get_term_link( $term );
		if ( is_wp_error( $link ) ) {
			continue;
		}
		$items[] = array(
			'title' => html_entity_decode( wp_strip_all_tags( $term->name ), ENT_QUOTES, 'UTF-8' ),
			'url'   => (string) $link,
			/* translators: %d: number of items in the category or tag. */
			'meta'  => sprintf( _n( '%d item', '%d items', (int) $term->count, 'bright-addons-blocks-library' ), (int) $term->count ),
		);
	}
	return $items;
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_ajax_search_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
