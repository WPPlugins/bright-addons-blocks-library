<?php
/**
 * Small helpers shared by all block render templates.
 *
 * Every attribute coming from a block is treated as untrusted and is
 * sanitized here or escaped at output.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Read an attribute with a default.
 *
 * @param array  $attrs   Block attributes.
 * @param string $key     Attribute name.
 * @param mixed  $default Default value.
 * @return mixed
 */
function babl_attr( $attrs, $key, $default = '' ) {
	return isset( $attrs[ $key ] ) ? $attrs[ $key ] : $default;
}

/**
 * Keep a value only if it is one of the allowed choices.
 *
 * @param mixed $value   Value.
 * @param array $allowed Allowed values.
 * @param mixed $default Fallback.
 * @return mixed
 */
function babl_choice( $value, $allowed, $default ) {
	return in_array( $value, $allowed, true ) ? $value : $default;
}

/**
 * Sanitize a CSS color: hex, rgb(a), hsl(a) or a theme preset variable.
 *
 * @param string $color Color.
 * @return string Empty string when not valid.
 */
function babl_color( $color ) {
	$color = trim( (string) $color );
	if ( '' === $color ) {
		return '';
	}
	if ( sanitize_hex_color( $color ) ) {
		return $color;
	}
	if ( preg_match( '/^(rgba?|hsla?)\(\s*[0-9.%\s,\/]+\)$/i', $color ) ) {
		return $color;
	}
	if ( preg_match( '/^var\(--wp--preset--color--[a-z0-9-]+\)$/', $color ) ) {
		return $color;
	}
	return '';
}

/**
 * Build an inline style string from CSS custom properties. Empty values are skipped.
 *
 * @param array $vars Property => value (already sanitized).
 * @return string
 */
function babl_vars( $vars ) {
	$out = array();
	foreach ( $vars as $prop => $value ) {
		if ( '' === $value || null === $value || false === $value ) {
			continue;
		}
		$out[] = $prop . ':' . $value;
	}
	return implode( ';', $out );
}

/**
 * Color variables from a map of CSS property => attribute key.
 *
 * @param array $attrs Block attributes.
 * @param array $map   CSS property => attribute key.
 * @return array
 */
function babl_color_vars( $attrs, $map ) {
	$vars = array();
	foreach ( $map as $prop => $key ) {
		$vars[ $prop ] = babl_color( babl_attr( $attrs, $key ) );
	}
	return $vars;
}

/**
 * Wrapper attributes for a block (adds block supports: anchor, align, custom class).
 *
 * @param array $classes Extra classes.
 * @param array $vars    CSS custom properties.
 * @param array $extra   Extra HTML attributes.
 * @return string Escaped attribute string.
 */
function babl_wrapper( $classes, $vars = array(), $extra = array() ) {
	$args = array( 'class' => implode( ' ', array_filter( array_merge( array( 'babl' ), (array) $classes ) ) ) );
	// HTML anchor (Advanced > HTML anchor): WordPress adds it only to blocks saved as HTML, so the
	// server-rendered blocks add it here.
	if ( ! isset( $extra['id'] ) && class_exists( 'WP_Block_Supports' ) && isset( WP_Block_Supports::$block_to_render['attrs']['anchor'] ) && is_string( WP_Block_Supports::$block_to_render['attrs']['anchor'] ) ) {
		$anchor = sanitize_html_class( WP_Block_Supports::$block_to_render['attrs']['anchor'] );
		if ( '' !== $anchor ) {
			$args['id'] = $anchor;
		}
	}
	$style = babl_vars( $vars );
	if ( $style ) {
		$args['style'] = $style;
	}
	return babl_kses_safe_attributes( get_block_wrapper_attributes( array_merge( $args, $extra ) ) );
}

/**
 * Keeps an escaped attribute string intact when it is printed through wp_kses_data().
 *
 * Newer versions of wp_kses() read the text with the HTML API and print a quote character
 * where the text has the entity &quot;. A value such as data-settings="{&quot;a&quot;:1}"
 * would then end at the first quote. Values with &quot; are therefore written between
 * single quotes with plain double quotes inside, which both the old and the new wp_kses()
 * leave as they are. JSON values are written without single quotes for this.
 *
 * @param string $html Attribute string from get_block_wrapper_attributes() (escaped, double quoted).
 * @return string Escaped attribute string.
 */
function babl_kses_safe_attributes( $html ) {
	if ( ! is_string( $html ) || false === strpos( $html, '&quot;' ) ) {
		return (string) $html;
	}
	$out = preg_replace_callback(
		'/([^\s="\']+)="([^"]*)"/',
		static function ( $m ) {
			$value = $m[2];
			if ( false === strpos( $value, '&quot;' ) ) {
				return $m[0];
			}
			if ( false !== strpos( $value, '&#039;' ) ) {
				$raw  = html_entity_decode( $value, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
				$data = json_decode( $raw );
				if ( null === $data && 'null' !== trim( $raw ) ) {
					// Plain text with both quote kinds (a label): a typographic apostrophe keeps it readable.
					$value = str_replace( '&#039;', "\u{2019}", $value );
				} else {
					$value = esc_attr( (string) wp_json_encode( $data, JSON_HEX_APOS ) );
				}
				if ( false !== strpos( $value, '&#039;' ) ) {
					return $m[0];
				}
			}
			return $m[1] . "='" . str_replace( '&quot;', '"', $value ) . "'";
		},
		$html
	);
	return is_string( $out ) ? $out : $html;
}

/**
 * A safe HTML tag name.
 *
 * @param string $tag      Requested tag.
 * @param string $fallback Fallback.
 * @return string
 */
function babl_tag( $tag, $fallback = 'h3' ) {
	return babl_choice( $tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span' ), $fallback );
}

/**
 * Print href (and target/rel for new tabs) for a link.
 *
 * @param string $url     URL.
 * @param bool   $new_tab Open in a new tab.
 * @return void
 */
function babl_the_href( $url, $new_tab = false ) {
	echo 'href="' . esc_url( $url ) . '"';
	if ( $new_tab ) {
		echo ' target="_blank" rel="noopener noreferrer"';
	}
}

/**
 * Limited inline HTML for text fields.
 *
 * @param string $text Text.
 * @return string
 */
function babl_kses( $text ) {
	return wp_kses(
		(string) $text,
		array(
			'strong' => array(),
			'b'      => array(),
			'em'     => array(),
			'i'      => array(),
			'br'     => array(),
			'span'   => array( 'class' => true ),
			'code'   => array(),
			'mark'   => array(),
			'a'      => array(
				'href'   => true,
				'target' => true,
				'rel'    => true,
			),
		)
	);
}

/**
 * Text with line breaks turned into <br>, limited HTML allowed.
 *
 * @param string $text Text.
 * @return string
 */
function babl_text( $text ) {
	return nl2br( babl_kses( $text ) );
}

/**
 * An <img> for a media attribute ({id, url, alt}).
 *
 * @param mixed  $media Media attribute.
 * @param string $size  Image size.
 * @param string $class Class.
 * @param string $alt   Fallback alt text.
 * @return string
 */
function babl_image( $media, $size = 'large', $class = '', $alt = '' ) {
	if ( ! is_array( $media ) ) {
		return '';
	}
	$id  = isset( $media['id'] ) ? absint( $media['id'] ) : 0;
	$url = isset( $media['url'] ) ? $media['url'] : '';
	$alt = isset( $media['alt'] ) && '' !== $media['alt'] ? $media['alt'] : $alt;
	if ( $id && wp_attachment_is_image( $id ) ) {
		return wp_get_attachment_image(
			$id,
			$size,
			false,
			array(
				'class'   => $class,
				'alt'     => $alt,
				'loading' => 'lazy',
			)
		);
	}
	if ( $url ) {
		return '<img class="' . esc_attr( $class ) . '" src="' . esc_url( $url ) . '" alt="' . esc_attr( $alt ) . '" loading="lazy" decoding="async" />';
	}
	return '';
}

/**
 * A Free / Pro / New / Hot tag.
 *
 * @param string $text  Tag text.
 * @param string $style Style.
 * @param string $url   Optional link.
 * @param string $extra Extra class.
 * @return string
 */
function babl_tag_badge( $text, $style, $url = '', $extra = '' ) {
	$text = trim( (string) $text );
	if ( '' === $text || 'none' === $style ) {
		return '';
	}
	$style = babl_choice( $style, array( 'free', 'pro', 'new', 'hot' ), 'free' );
	$class = 'babl-tag babl-tag--' . $style . ( $extra ? ' ' . $extra : '' );
	if ( $url ) {
		return '<a class="' . esc_attr( $class ) . '" href="' . esc_url( $url ) . '">' . esc_html( $text ) . '</a>';
	}
	return '<span class="' . esc_attr( $class ) . '">' . esc_html( $text ) . '</span>';
}

/**
 * Print an icon.
 *
 * @param string $name  Icon name.
 * @param string $class Class.
 * @return void
 */
function babl_the_icon( $name, $class = '' ) {
	echo wp_kses( babl_icon( $name, $class ), babl_svg_kses() );
}
