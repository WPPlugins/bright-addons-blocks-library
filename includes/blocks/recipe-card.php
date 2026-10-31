<?php
/**
 * Recipe Card block helpers: durations and Recipe schema.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Minutes from an attribute, 0 to 10080 (one week).
 *
 * @param mixed $value Value.
 * @return int
 */
function babl_recipe_card_minutes( $value ) {
	return is_numeric( $value ) ? max( 0, min( 10080, (int) $value ) ) : 0;
}

/**
 * Readable duration such as "1 hr 15 mins".
 *
 * @param int $minutes Minutes.
 * @return string
 */
function babl_recipe_card_readable( $minutes ) {
	$hours = intdiv( $minutes, 60 );
	$mins  = $minutes % 60;
	$parts = array();
	if ( $hours ) {
		/* translators: %d: number of hours. */
		$parts[] = sprintf( _n( '%d hr', '%d hrs', $hours, 'bright-addons-blocks-library' ), $hours );
	}
	if ( $mins || ! $hours ) {
		/* translators: %d: number of minutes. */
		$parts[] = sprintf( _n( '%d min', '%d mins', $mins, 'bright-addons-blocks-library' ), $mins );
	}
	return implode( ' ', $parts );
}

/**
 * ISO 8601 duration such as PT1H15M.
 *
 * @param int $minutes Minutes.
 * @return string
 */
function babl_recipe_card_iso( $minutes ) {
	$hours = intdiv( $minutes, 60 );
	$mins  = $minutes % 60;
	return 'PT' . ( $hours ? $hours . 'H' : '' ) . ( $mins || ! $hours ? $mins . 'M' : '' );
}

/**
 * Full-size URL of a media attribute ({id, url}).
 *
 * @param mixed $media Media attribute.
 * @return string
 */
function babl_recipe_card_image_url( $media ) {
	if ( ! is_array( $media ) ) {
		return '';
	}
	if ( ! empty( $media['id'] ) ) {
		$url = wp_get_attachment_image_url( absint( $media['id'] ), 'full' );
		if ( $url ) {
			return (string) $url;
		}
	}
	return ! empty( $media['url'] ) && is_string( $media['url'] ) ? esc_url_raw( $media['url'] ) : '';
}

/**
 * A photo for the schema when the recipe has none: the featured image, else the site logo or icon.
 *
 * @return string
 */
function babl_recipe_card_fallback_image() {
	$post = get_post();
	if ( $post && has_post_thumbnail( $post ) ) {
		$url = get_the_post_thumbnail_url( $post, 'full' );
		if ( $url ) {
			return (string) $url;
		}
	}
	$logo = (int) get_theme_mod( 'custom_logo' );
	if ( $logo ) {
		$url = wp_get_attachment_image_url( $logo, 'full' );
		if ( $url ) {
			return (string) $url;
		}
	}
	$icon = get_site_icon_url( 512 );
	return $icon ? (string) $icon : '';
}

/**
 * Recipe schema data. Empty when there is no name or no photo at all.
 *
 * @param array  $a     Block attributes.
 * @param array  $times Minutes: prep, cook, total.
 * @param array  $items Ingredients (plain text).
 * @param array  $steps Steps: name, text, image, anchor.
 * @param string $image Recipe image URL.
 * @return array
 */
function babl_recipe_card_schema( $a, $times, $items, $steps, $image ) {
	$name = trim( wp_strip_all_tags( babl_recipe_card_str( $a, 'title', '' ) ) );
	$img  = '' !== $image ? $image : babl_recipe_card_fallback_image();
	if ( '' === $name || '' === $img ) {
		return array();
	}
	$data = array(
		'@context' => 'https://schema.org',
		'@type'    => 'Recipe',
		'name'     => $name,
		'image'    => array( $img ),
	);
	$desc = trim( wp_strip_all_tags( babl_recipe_card_str( $a, 'description', '' ) ) );
	if ( '' !== $desc ) {
		$data['description'] = $desc;
	}
	$post   = get_post();
	$author = trim( wp_strip_all_tags( babl_recipe_card_str( $a, 'author', '' ) ) );
	if ( '' === $author && $post && $post->post_author ) {
		$author = (string) get_the_author_meta( 'display_name', (int) $post->post_author );
	}
	if ( '' !== $author ) {
		$data['author'] = array(
			'@type' => 'Person',
			'name'  => $author,
		);
	}
	if ( $post && 'publish' === $post->post_status ) {
		$data['datePublished'] = get_the_date( 'c', $post );
	}
	foreach ( array( 'prep' => 'prepTime', 'cook' => 'cookTime', 'total' => 'totalTime' ) as $key => $prop ) {
		if ( $times[ $key ] ) {
			$data[ $prop ] = babl_recipe_card_iso( $times[ $key ] );
		}
	}
	foreach ( array( 'servings' => 'recipeYield', 'course' => 'recipeCategory', 'cuisine' => 'recipeCuisine', 'keywords' => 'keywords' ) as $key => $prop ) {
		$value = trim( wp_strip_all_tags( babl_recipe_card_str( $a, $key, '' ) ) );
		if ( '' !== $value ) {
			$data[ $prop ] = $value;
		}
	}
	$cal = absint( babl_attr( $a, 'calories', 0 ) );
	if ( $cal ) {
		$data['nutrition'] = array(
			'@type'    => 'NutritionInformation',
			/* translators: %d: calories. */
			'calories' => sprintf( __( '%d calories', 'bright-addons-blocks-library' ), $cal ),
		);
	}
	if ( $items ) {
		$data['recipeIngredient'] = array_values( $items );
	}
	$page = $post ? (string) get_permalink( $post ) : '';
	if ( $steps ) {
		$data['recipeInstructions'] = array();
		foreach ( $steps as $n => $step ) {
			$entry = array(
				'@type' => 'HowToStep',
				/* translators: %d: step number. */
				'name'  => '' !== $step['name'] ? $step['name'] : sprintf( __( 'Step %d', 'bright-addons-blocks-library' ), $n + 1 ),
				'text'  => $step['text'],
				'image' => '' !== $step['image'] ? $step['image'] : $img,
			);
			if ( $page ) {
				$entry['url'] = $page . '#' . $step['anchor'];
			}
			$data['recipeInstructions'][] = $entry;
		}
	}
	$video = esc_url_raw( trim( babl_recipe_card_str( $a, 'videoUrl', '' ) ) );
	if ( '' !== $video && preg_match( '#^https?://#i', $video ) ) {
		$data['video'] = array(
			'@type'        => 'VideoObject',
			'name'         => $name,
			'description'  => '' !== $desc ? $desc : $name,
			'thumbnailUrl' => array( $img ),
			'contentUrl'   => $video,
			'embedUrl'     => $video,
		);
		if ( $post ) {
			$data['video']['uploadDate'] = get_the_date( 'c', $post );
		}
	}
	$rating = (float) babl_attr( $a, 'ratingValue', 0 );
	$votes  = absint( babl_attr( $a, 'ratingCount', 0 ) );
	if ( $rating >= 1 && $rating <= 5 && $votes > 0 ) {
		$data['aggregateRating'] = array(
			'@type'       => 'AggregateRating',
			'ratingValue' => round( $rating, 1 ),
			'ratingCount' => $votes,
			'bestRating'  => 5,
			'worstRating' => 1,
		);
	}
	return $data;
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_recipe_card_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
