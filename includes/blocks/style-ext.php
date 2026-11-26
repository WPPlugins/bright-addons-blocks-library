<?php
/**
 * Style options for every Bright Addons block (free and Pro), with values per device:
 * text size, heading size, margin and padding. Plus, for some blocks:
 * - Dual Button: button width (px, %, em, rem, vw) and full width.
 * - Section and Column: content direction, horizontal and vertical alignment, wrapping.
 *
 * Everything is kept in one block attribute, babpStyle, and printed as CSS for that block only
 * (desktop, tablet up to 1024 px, phone up to 767 px, the same breakpoints as Elementor).
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

final class BABL_Style_Ext {

	const ATTR = 'babpStyle';

	/**
	 * Media queries of the devices.
	 *
	 * @var array
	 */
	const DEVICES = array(
		'd' => '',
		't' => '@media (max-width:1024px)',
		'm' => '@media (max-width:767px)',
	);

	/**
	 * Rules already added to the page.
	 *
	 * @var array
	 */
	private static $printed = array();

	public static function init() {
		add_filter( 'register_block_type_args', array( __CLASS__, 'args' ), 20, 2 );
		add_filter( 'render_block', array( __CLASS__, 'render' ), 25, 2 );
		add_action( 'enqueue_block_editor_assets', array( __CLASS__, 'editor_assets' ) );
	}

	/**
	 * Whether a block gets the options.
	 *
	 * @param string $name Block name.
	 * @return bool
	 */
	public static function applies( $name ) {
		return is_string( $name ) && ( 0 === strpos( $name, 'bright-addons/' ) || 0 === strpos( $name, 'bright-addons-pro/' ) );
	}

	/**
	 * Adds the attribute to the block types (block.json and PHP registered blocks).
	 *
	 * @param array  $args Block type arguments.
	 * @param string $name Block name.
	 * @return array
	 */
	public static function args( $args, $name ) {
		if ( ! is_array( $args ) || ! self::applies( $name ) ) {
			return $args;
		}
		if ( ! isset( $args['attributes'] ) || ! is_array( $args['attributes'] ) ) {
			$args['attributes'] = array();
		}
		if ( ! isset( $args['attributes'][ self::ATTR ] ) ) {
			$args['attributes'][ self::ATTR ] = array(
				'type'    => 'object',
				'default' => array(),
			);
		}
		return $args;
	}

	/**
	 * Layout blocks: their text options must not win over the options of the blocks inside them.
	 *
	 * @var array
	 */
	const LAYOUT = array( 'bright-addons/section', 'bright-addons/column', 'bright-addons/container', 'bright-addons-pro/container' );

	/**
	 * Editor script: the panels and the live preview.
	 *
	 * @return void
	 */
	public static function editor_assets() {
		wp_enqueue_script(
			'babl-style-ext-editor',
			BABL_URL . 'assets/js/style-ext-editor.js',
			array( 'wp-blocks', 'wp-hooks', 'wp-element', 'wp-components', 'wp-block-editor', 'wp-compose', 'wp-data', 'wp-i18n' ),
			BABL_VERSION,
			true
		);
		wp_set_script_translations( 'babl-style-ext-editor', 'bright-addons-blocks-library', BABL_PATH . 'languages' );
		wp_add_inline_script( 'babl-style-ext-editor', 'window.bablStyleItems = ' . wp_json_encode( self::items() ) . ';', 'before' );
	}

	/**
	 * Text items of every block for the "Font sizes" panel (block name => list of class and label).
	 * Plugins with more blocks add theirs with the babl_style_items filter.
	 *
	 * @return array
	 */
	public static function items() {
		$file  = BABL_PATH . 'assets/js/style-items.json';
		$items = is_readable( $file ) ? wp_json_file_decode( $file, array( 'associative' => true ) ) : array();
		$items = apply_filters( 'babl_style_items', is_array( $items ) ? $items : array() );
		return is_array( $items ) ? $items : array();
	}

	/**
	 * Whether a text item class is safe to use in a selector.
	 *
	 * @param mixed $cls Class.
	 * @return bool
	 */
	public static function item_class( $cls ) {
		return is_string( $cls ) && (bool) preg_match( '/^[a-z][a-z0-9-]{0,40}__[a-z0-9-]{1,40}$/', $cls );
	}

	/**
	 * One CSS length: a number with px, %, em, rem, vw or vh. Negative only when allowed.
	 *
	 * @param mixed $value    Value.
	 * @param bool  $negative Whether negative values are allowed.
	 * @return string '' when not valid.
	 */
	public static function length( $value, $negative = false ) {
		if ( ! is_string( $value ) && ! is_numeric( $value ) ) {
			return '';
		}
		$value = trim( (string) $value );
		if ( preg_match( '/^-?\d+(\.\d+)?$/', $value ) ) {
			$value .= 'px';
		}
		if ( ! preg_match( '/^(-?)(\d{1,4}(?:\.\d{1,3})?)(px|%|em|rem|vw|vh)$/', $value, $m ) ) {
			return '';
		}
		if ( '-' === $m[1] && ! $negative ) {
			return '';
		}
		return $value;
	}

	/**
	 * Value of one device.
	 *
	 * @param array  $s      Style attribute.
	 * @param string $group  Group key.
	 * @param string $device d, t or m.
	 * @return mixed
	 */
	private static function at( $s, $group, $device ) {
		return isset( $s[ $group ] ) && is_array( $s[ $group ] ) && isset( $s[ $group ][ $device ] ) ? $s[ $group ][ $device ] : null;
	}

	/**
	 * Builds the CSS of one block. The same rules are built by the editor script for the preview.
	 *
	 * @param array  $s    Style attribute.
	 * @param string $name Block name.
	 * @param array  $root Root selectors (one or more).
	 * @return string
	 */
	public static function css( $s, $name, $root ) {
		$root  = (array) $root;
		$sel   = static function ( $suffix = '' ) use ( $root ) {
			$out = array();
			foreach ( $root as $r ) {
				foreach ( (array) $suffix as $part ) {
					$out[] = $r . $part;
				}
			}
			return implode( ',', $out );
		};
		$fn    = in_array( $name, self::LAYOUT, true ) ? ':where' : ':is';
		$text  = array( '', ' ' . $fn . '(p,li,dd,dt,blockquote,figcaption,label,small,button,.babl-btn,.bapro-btn,[class*="__btn"],[class*="__text"],[class*="__desc"],[class*="__content"],[class*="__message"],[class*="__excerpt"])' );
		$heads = ' ' . $fn . '(h1,h2,h3,h4,h5,h6,[class*="__title"],[class*="__heading"],[class*="__name"])';
		$sides = array( 'top', 'right', 'bottom', 'left' );
		$flex  = array(
			'dir'  => array( 'flex-direction', array( 'column', 'row', 'column-reverse', 'row-reverse' ) ),
			'jc'   => array( 'justify-content', array( 'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly' ) ),
			'ai'   => array( 'align-items', array( 'stretch', 'flex-start', 'center', 'flex-end' ) ),
			'wrap' => array( 'flex-wrap', array( 'nowrap', 'wrap' ) ),
		);
		$css   = '';
		foreach ( self::DEVICES as $device => $media ) {
			$rules = array();
			$add   = static function ( $selector, $decl ) use ( &$rules ) {
				if ( '' !== $decl ) {
					$rules[] = $selector . '{' . $decl . '}';
				}
			};
			$fs    = self::length( self::at( $s, 'fs', $device ) );
			if ( '' !== $fs ) {
				$add( $sel( $text ), 'font-size:' . $fs );
			}
			$hs = self::length( self::at( $s, 'hs', $device ) );
			if ( '' !== $hs ) {
				$add( $sel( $heads ), 'font-size:' . $hs );
			}
			// Font size of each text item of the block.
			if ( isset( $s['ty'] ) && is_array( $s['ty'] ) ) {
				foreach ( array_slice( $s['ty'], 0, 20, true ) as $cls => $sizes ) {
					$size = is_array( $sizes ) && isset( $sizes[ $device ] ) ? self::length( $sizes[ $device ] ) : '';
					if ( '' !== $size && self::item_class( $cls ) ) {
						$add( $sel( ' .' . $cls ), 'font-size:' . $size );
					}
				}
			}
			$boxes = array(
				'mg' => 'margin',
				'pd' => 'padding',
			);
			foreach ( $boxes as $group => $prop ) {
				$box  = self::at( $s, $group, $device );
				$decl = '';
				foreach ( $sides as $side ) {
					$v = is_array( $box ) && isset( $box[ $side ] ) ? self::length( $box[ $side ], 'mg' === $group ) : '';
					if ( '' !== $v ) {
						$decl .= $prop . '-' . $side . ':' . $v . ';';
					}
				}
				$add( $sel(), $decl );
			}
			if ( 'bright-addons/dual-button' === $name ) {
				$buttons = array( ' .babl-dualbtn__primary', ' .babl-dualbtn__secondary' );
				$full    = self::at( $s, 'bf', $device );
				$width   = self::length( self::at( $s, 'bw', $device ) );
				if ( true === $full ) {
					$add( $sel(), 'width:100%;align-self:stretch' );
					$add( $sel( $buttons ), 'width:100%;flex:1 1 100%;justify-content:center' );
				} elseif ( '' !== $width ) {
					$add( $sel( $buttons ), 'width:' . $width . ';max-width:100%;flex:0 0 auto;justify-content:center' );
				} elseif ( false === $full && 'd' !== $device ) {
					// "Full width" switched off on a smaller screen after it was on for a larger one.
					$add( $sel(), 'width:auto;align-self:auto' );
					$add( $sel( $buttons ), 'width:auto;flex:0 0 auto' );
				}
			}
			if ( in_array( $name, array( 'bright-addons/column', 'bright-addons/section' ), true ) ) {
				$inner = 'bright-addons/column' === $name ? '.babl-column > .babl-column__inner' : '.babl-section > .babl-section__inner';
				$vals  = self::at( $s, 'fl', $device );
				$decl  = '';
				foreach ( $flex as $key => $def ) {
					if ( 'bright-addons/section' === $name && 'dir' === $key ) {
						continue;
					}
					$v = is_array( $vals ) && isset( $vals[ $key ] ) ? (string) $vals[ $key ] : '';
					if ( in_array( $v, $def[1], true ) ) {
						$decl .= $def[0] . ':' . $v . ';';
					}
				}
				if ( '' !== $decl && 'bright-addons/column' === $name ) {
					$decl = 'display:flex;' . $decl;
				}
				$add( $sel( $inner ), $decl );
			}
			if ( in_array( $name, self::LAYOUT, true ) ) {
				$mw = self::length( self::at( $s, 'mw', $device ) );
				$mh = self::length( self::at( $s, 'mh', $device ) );
				$add( $sel(), ( '' !== $mw ? 'min-width:' . $mw . ';' : '' ) . ( '' !== $mh ? 'min-height:' . $mh . ';' : '' ) );
				$rows = self::at( $s, 'gr', $device );
				if ( is_numeric( $rows ) && (int) $rows >= 1 && (int) $rows <= 12 && false !== strpos( $name, 'container' ) ) {
					$add( $sel( ' > .babl-con__inner' ), 'grid-template-rows:repeat(' . (int) $rows . ',minmax(0,1fr))' );
				}
			}
			if ( $rules ) {
				$css .= '' === $media ? implode( '', $rules ) : $media . '{' . implode( '', $rules ) . '}';
			}
		}
		// Share of the row (container presets), for screens wider than phones.
		$share = isset( $s['fr'] ) && is_numeric( $s['fr'] ) ? (float) $s['fr'] : 0;
		if ( $share > 0 && $share <= 100 && false !== strpos( $name, 'container' ) ) {
			$css .= '@media (min-width:768px){' . implode(
				',',
				array_map(
					static function ( $r ) {
						return '.babl-con--flex > .babl-con__inner > ' . $r;
					},
					$root
				)
			) . '{flex:' . round( $share, 2 ) . ' 1 0%;min-width:0}}';
		}
		return $css;
	}

	/**
	 * Adds the class and the CSS to a block on the page.
	 *
	 * @param string $html  Block HTML.
	 * @param array  $block Block.
	 * @return string
	 */
	public static function render( $html, $block ) {
		if ( '' === $html || ! is_array( $block ) || empty( $block['blockName'] ) || ! self::applies( $block['blockName'] ) ) {
			return $html;
		}
		$s = isset( $block['attrs'][ self::ATTR ] ) && is_array( $block['attrs'][ self::ATTR ] ) ? $block['attrs'][ self::ATTR ] : array();
		if ( ! $s ) {
			return $html;
		}
		// The block editor draws the preview itself (assets/js/style-ext-editor.js).
		if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			return $html;
		}
		$class = 'babl-st-' . substr( md5( $block['blockName'] . wp_json_encode( $s ) ), 0, 10 );
		$css   = self::css( $s, $block['blockName'], '.' . $class . '.' . $class );
		if ( '' === $css ) {
			return $html;
		}
		$tags = new WP_HTML_Tag_Processor( $html );
		while ( $tags->next_tag() ) {
			// The root of the block (skip a style element printed before it).
			if ( in_array( $tags->get_tag(), array( 'STYLE', 'SCRIPT', 'LINK' ), true ) ) {
				continue;
			}
			$tags->add_class( $class );
			break;
		}
		$css = wp_strip_all_tags( $css );
		if ( ! isset( self::$printed[ $class ] ) ) {
			self::$printed[ $class ] = true;
			if ( is_admin() ) {
				return '<style id="' . esc_attr( $class ) . '">' . $css . '</style>' . $tags->get_updated_html();
			}
			if ( ! wp_style_is( 'babl-style-ext', 'registered' ) ) {
				wp_register_style( 'babl-style-ext', false, array(), BABL_VERSION );
			}
			wp_enqueue_style( 'babl-style-ext' );
			wp_add_inline_style( 'babl-style-ext', $css );
		}
		return $tags->get_updated_html();
	}
}

BABL_Style_Ext::init();
