<?php
/**
 * Button colors for every block that shows buttons: background, text and border, each with a hover
 * color, plus the border width. Added in one place for all blocks (and for the blocks of add-ons
 * through the "babl_button_color_blocks" filter), so every button works the same way.
 *
 * The settings appear in a "Button colors" panel of the block sidebar. Blocks with two kinds of
 * buttons (for example a main and a second button) get a second panel. Nothing is printed for a
 * block until one of its button colors is set, so pages that do not use them do not change.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Button colors for blocks.
 */
final class BABL_Button_Colors {

	/**
	 * Setting names: attribute suffix => CSS property group.
	 */
	const FIELDS = array( 'Bg', 'Text', 'Border', 'BorderW', 'BgH', 'TextH', 'BorderH' );

	/**
	 * Counter for the class of each block on the page.
	 *
	 * @var int
	 */
	private static $count = 0;

	/**
	 * Hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_filter( 'block_type_metadata', array( __CLASS__, 'metadata' ) );
		add_action( 'init', array( __CLASS__, 'editor_panel' ), 30 );
		add_filter( 'render_block', array( __CLASS__, 'render' ), 20, 2 );
	}

	/**
	 * Blocks with buttons. "primary" and "secondary" are CSS selectors of the buttons inside the block
	 * (or of the block itself); "active" marks buttons that also have a selected state (filters).
	 *
	 * @return array
	 */
	public static function blocks() {
		static $blocks = null;
		if ( null !== $blocks ) {
			return $blocks;
		}
		$blocks = array(
			'bright-addons/ajax-search'          => array( 'primary' => '.babl-as__btn' ),
			'bright-addons/call-to-action'       => array( 'primary' => '.babl-cta__btn' ),
			'bright-addons/coupon-code'          => array( 'primary' => '.babl-coupon__copy' ),
			'bright-addons/dual-button'          => array(
				'primary'   => '.babl-dualbtn__primary',
				'secondary' => '.babl-dualbtn__secondary',
				'labels'    => array( __( 'First button colors', 'bright-addons-blocks-library' ), __( 'Second button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/event-card'           => array( 'primary' => '.babl-ev__button' ),
			'bright-addons/flip-box'             => array( 'primary' => '.babl-flip__btn' ),
			'bright-addons/floating-contact'     => array(
				'primary'   => '.babl-fc__main',
				'secondary' => '.babl-fc__button:not(.babl-fc__main)',
				'labels'    => array( __( 'Main button colors', 'bright-addons-blocks-library' ), __( 'Contact button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/form'                 => array( 'primary' => '.babl-fm__submit' ),
			'bright-addons/hero-slider'          => array(
				'primary'   => '.babl-hero__btn:not(.babl-hero__btn--ghost)',
				'secondary' => '.babl-hero__btn--ghost',
				'labels'    => array( __( 'First button colors', 'bright-addons-blocks-library' ), __( 'Second button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/image-gallery'        => array(
				'primary' => '.babl-gal__filter',
				'active'  => true,
				'labels'  => array( __( 'Filter button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/job-listing'          => array(
				'primary'   => '.babl-jl__apply',
				'secondary' => '.babl-jl__chip',
				'active'    => true,
				'labels'    => array( __( 'Apply button colors', 'bright-addons-blocks-library' ), __( 'Filter button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/pdf-viewer'           => array(
				'primary'   => '.babl-pdf__btn--download',
				'secondary' => '.babl-pdf__btn--open',
				'labels'    => array( __( 'Download button colors', 'bright-addons-blocks-library' ), __( 'Open button colors', 'bright-addons-blocks-library' ) ),
			),
			'bright-addons/pricing-table'        => array( 'primary' => '.babl-price__btn' ),
			'bright-addons/qr-code'              => array( 'primary' => '.babl-qr__download' ),
			'bright-addons/recipe-card'          => array( 'primary' => '.babl-rc__print' ),
			'bright-addons/cf7-styler'           => array( 'primary' => '.wpcf7-submit, input[type="submit"], button[type="submit"]' ),
			'bright-addons/wpforms-styler'       => array( 'primary' => '.wpforms-submit, button[type="submit"], input[type="submit"]' ),
			'bright-addons/gravity-forms-styler' => array( 'primary' => '.gform_button, input[type="submit"], button[type="submit"]' ),
			'bright-addons/fluent-forms-styler'  => array( 'primary' => '.ff-btn-submit, button[type="submit"], input[type="submit"]' ),
		);
		/**
		 * Blocks with buttons that get the Button colors panel.
		 *
		 * @param array $blocks Block name => array( 'primary' => selector, 'secondary' => selector, 'labels' => panel titles, 'active' => bool ).
		 */
		$blocks = (array) apply_filters( 'babl_button_color_blocks', $blocks );
		return $blocks;
	}

	/**
	 * Attribute names of one set ("btnc" for the first buttons, "btnc2" for the second ones).
	 *
	 * @param string $prefix Prefix.
	 * @return string[]
	 */
	private static function names( $prefix ) {
		$out = array();
		foreach ( self::FIELDS as $field ) {
			$out[ $field ] = $prefix . $field;
		}
		return $out;
	}

	/**
	 * Adds the attributes to the blocks with buttons, so the editor and the REST API accept them.
	 *
	 * @param array $metadata Block metadata.
	 * @return array
	 */
	public static function metadata( $metadata ) {
		if ( ! is_array( $metadata ) || empty( $metadata['name'] ) ) {
			return $metadata;
		}
		$blocks = self::blocks();
		if ( ! isset( $blocks[ $metadata['name'] ] ) ) {
			return $metadata;
		}
		$prefixes = array( 'btnc' );
		if ( ! empty( $blocks[ $metadata['name'] ]['secondary'] ) ) {
			$prefixes[] = 'btnc2';
		}
		if ( ! isset( $metadata['attributes'] ) || ! is_array( $metadata['attributes'] ) ) {
			$metadata['attributes'] = array();
		}
		foreach ( $prefixes as $prefix ) {
			foreach ( self::names( $prefix ) as $field => $name ) {
				if ( isset( $metadata['attributes'][ $name ] ) ) {
					continue;
				}
				$metadata['attributes'][ $name ] = 'BorderW' === $field
					? array(
						'type'    => array( 'number', 'string' ),
						'default' => '',
					)
					: array(
						'type'    => 'string',
						'default' => '',
					);
			}
		}
		return $metadata;
	}

	/**
	 * Adds the Button colors panels to the block sidebar settings (window.bablBlocksConfig), before
	 * the block editor script builds the sidebars.
	 *
	 * @return void
	 */
	public static function editor_panel() {
		if ( ! wp_script_is( 'babl-editor', 'registered' ) ) {
			return;
		}
		$panels = array();
		foreach ( self::blocks() as $name => $block ) {
			$labels = isset( $block['labels'] ) && is_array( $block['labels'] ) ? $block['labels'] : array();
			$list   = array( self::panel( 'btnc', isset( $labels[0] ) ? $labels[0] : __( 'Button colors', 'bright-addons-blocks-library' ) ) );
			if ( ! empty( $block['secondary'] ) ) {
				$list[] = self::panel( 'btnc2', isset( $labels[1] ) ? $labels[1] : __( 'Second button colors', 'bright-addons-blocks-library' ) );
			}
			$panels[ $name ] = $list;
		}
		$js = '(function(){var C=window.bablBlocksConfig;if(!C){return;}var P=' . wp_json_encode( $panels ) . ';'
			. 'Object.keys(P).forEach(function(n){var c=C[n];if(!c||!Array.isArray(c.panels)){return;}'
			. 'var keys={};c.panels.forEach(function(p){(p.controls||[]).forEach(function(x){keys[x.key]=1;});});'
			. 'var add=P[n].filter(function(p){return !keys[p.controls[0].key];});if(!add.length){return;}'
			. 'var at=c.panels.length;c.panels.forEach(function(p,i){if(at===c.panels.length&&(p.controls||[]).some(function(x){return x.key==="bablAnim";})){at=i;}});'
			. 'Array.prototype.splice.apply(c.panels,[at,0].concat(add));});}());';
		wp_add_inline_script( 'babl-editor', $js, 'before' );
	}

	/**
	 * One sidebar panel.
	 *
	 * @param string $prefix Attribute prefix.
	 * @param string $title  Panel title.
	 * @return array
	 */
	private static function panel( $prefix, $title ) {
		$n = self::names( $prefix );
		return array(
			'title'    => $title,
			'controls' => array(
				array(
					'key'   => $n['Bg'],
					'label' => __( 'Background', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
				array(
					'key'   => $n['Text'],
					'label' => __( 'Text', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
				array(
					'key'   => $n['Border'],
					'label' => __( 'Border', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
				array(
					'key'   => $n['BorderW'],
					'label' => __( 'Border width (px)', 'bright-addons-blocks-library' ),
					'type'    => 'select',
					'options' => self::width_options(),
					'help'    => __( 'Default keeps the block\'s own border. A border color uses 1 px when no width is chosen.', 'bright-addons-blocks-library' ),
				),
				array(
					'key'   => $n['BgH'],
					'label' => __( 'Hover background', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
				array(
					'key'   => $n['TextH'],
					'label' => __( 'Hover text', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
				array(
					'key'   => $n['BorderH'],
					'label' => __( 'Hover border', 'bright-addons-blocks-library' ),
					'type'  => 'color',
				),
			),
		);
	}

	/**
	 * Choices for the border width.
	 *
	 * @return array
	 */
	private static function width_options() {
		$out = array(
			array(
				'label' => __( 'Default', 'bright-addons-blocks-library' ),
				'value' => '',
			),
		);
		foreach ( array( 0, 1, 2, 3, 4, 5, 6, 8 ) as $px ) {
			$out[] = array(
				'label' => $px . ' px',
				'value' => (string) $px,
			);
		}
		return $out;
	}

	/**
	 * A color from the settings, or '' when it is not a color.
	 *
	 * @param mixed $value Saved value.
	 * @return string
	 */
	public static function color( $value ) {
		if ( ! is_string( $value ) ) {
			return '';
		}
		$value = trim( $value );
		if ( preg_match( '/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i', $value )
			|| preg_match( '/^(?:rgb|rgba|hsl|hsla)\(\s*[0-9.,%\s\/deg-]+\)$/i', $value )
			|| preg_match( '/^var\(--[a-z0-9-]+\)$/i', $value )
			|| in_array( strtolower( $value ), array( 'transparent', 'currentcolor', 'inherit', 'white', 'black' ), true ) ) {
			return $value;
		}
		return '';
	}

	/**
	 * CSS rules of one set of buttons.
	 *
	 * @param array  $attrs  Block attributes.
	 * @param string $prefix Attribute prefix.
	 * @param string $scope  Class of this block on the page.
	 * @param string $sel    Button selector.
	 * @param bool   $active Buttons also have a selected state.
	 * @return string
	 */
	private static function rules( $attrs, $prefix, $scope, $sel, $active ) {
		$n   = self::names( $prefix );
		$get = static function ( $field ) use ( $attrs, $n ) {
			return isset( $attrs[ $n[ $field ] ] ) ? $attrs[ $n[ $field ] ] : '';
		};
		$bg      = self::color( $get( 'Bg' ) );
		$text    = self::color( $get( 'Text' ) );
		$border  = self::color( $get( 'Border' ) );
		$bg_h    = self::color( $get( 'BgH' ) );
		$text_h  = self::color( $get( 'TextH' ) );
		$border_h = self::color( $get( 'BorderH' ) );
		$width   = $get( 'BorderW' );
		$width   = is_numeric( $width ) ? max( 0, min( 20, (float) $width ) ) : '';

		// The selector matches buttons inside the block and the block itself when it is the button.
		$parts = array_filter( array_map( 'trim', explode( ',', $sel ) ) );
		$base  = array();
		$hover = array();
		$inner = array();
		foreach ( $parts as $part ) {
			$base[]  = $scope . $scope . ' ' . $part;
			$base[]  = $scope . $scope . $part;
			$hover[] = $scope . $scope . ' ' . $part . ':hover';
			$hover[] = $scope . $scope . ' ' . $part . ':focus-visible';
			$hover[] = $scope . $scope . $part . ':hover';
			$hover[] = $scope . $scope . $part . ':focus-visible';
			if ( $active ) {
				$hover[] = $scope . $scope . ' ' . $part . '.is-active';
				$hover[] = $scope . $scope . ' ' . $part . '[aria-pressed="true"]';
				$hover[] = $scope . $scope . ' ' . $part . '[aria-selected="true"]';
			}
			$inner[] = $scope . $scope . ' ' . $part . ' :is(.bapro-btn__text,.bapro-btn__icon,.babl-fm__submit-text,svg)';
		}

		$css   = '';
		$props = array();
		if ( '' !== $bg ) {
			$props[] = 'background:' . $bg;
		}
		if ( '' !== $text ) {
			$props[] = 'color:' . $text;
		}
		if ( '' !== $border || '' !== $width ) {
			$props[] = 'border-style:solid';
			$props[] = 'border-width:' . ( '' !== $width ? $width : 1 ) . 'px';
		}
		if ( '' !== $border ) {
			$props[] = 'border-color:' . $border;
		}
		if ( $props ) {
			$css .= implode( ',', $base ) . '{' . implode( ';', $props ) . '}';
		}
		if ( '' !== $text || '' !== $text_h ) {
			$css .= implode( ',', $inner ) . '{color:inherit;fill:currentColor}';
		}
		$hprops = array();
		if ( '' !== $bg_h ) {
			$hprops[] = 'background:' . $bg_h;
		}
		if ( '' !== $text_h ) {
			$hprops[] = 'color:' . $text_h;
		}
		if ( '' !== $border_h ) {
			$hprops[] = 'border-color:' . $border_h;
			if ( '' === $border && '' === $width ) {
				$hprops[] = 'border-style:solid';
				$hprops[] = 'border-width:1px';
			}
		}
		if ( $hprops ) {
			$css .= implode( ',', $hover ) . '{' . implode( ';', $hprops ) . '}';
		}
		return $css;
	}

	/**
	 * Prints the button colors of a block in front of it.
	 *
	 * @param string $html  Block output.
	 * @param array  $block Parsed block.
	 * @return string
	 */
	public static function render( $html, $block ) {
		if ( '' === $html || ! is_array( $block ) || empty( $block['blockName'] ) || empty( $block['attrs'] ) || ! is_array( $block['attrs'] ) ) {
			return $html;
		}
		$blocks = self::blocks();
		if ( ! isset( $blocks[ $block['blockName'] ] ) ) {
			return $html;
		}
		$attrs = $block['attrs'];
		$set   = false;
		foreach ( $attrs as $key => $value ) {
			if ( 0 === strpos( (string) $key, 'btnc' ) && '' !== $value && null !== $value ) {
				$set = true;
				break;
			}
		}
		if ( ! $set || ! class_exists( 'WP_HTML_Tag_Processor' ) ) {
			return $html;
		}
		$info  = $blocks[ $block['blockName'] ];
		$class = 'babl-bc-' . ( ++self::$count );
		$scope = '.' . $class;
		$css   = '';
		if ( ! empty( $info['primary'] ) ) {
			$css .= self::rules( $attrs, 'btnc', $scope, (string) $info['primary'], ! empty( $info['active'] ) && empty( $info['secondary'] ) );
		}
		if ( ! empty( $info['secondary'] ) ) {
			$css .= self::rules( $attrs, 'btnc2', $scope, (string) $info['secondary'], ! empty( $info['active'] ) );
		}
		if ( '' === $css ) {
			return $html;
		}
		$tags = new WP_HTML_Tag_Processor( $html );
		if ( ! $tags->next_tag() ) {
			return $html;
		}
		$tags->add_class( $class );
		$css = wp_strip_all_tags( $css );
		// Block editor previews (REST) have no page footer, so they get the rules next to the block.
		if ( ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || is_admin() ) {
			return '<style id="' . esc_attr( $class ) . '">' . $css . '</style>' . $tags->get_updated_html();
		}
		if ( ! wp_style_is( 'babl-button-colors', 'registered' ) ) {
			wp_register_style( 'babl-button-colors', false, array(), BABL_VERSION );
		}
		wp_enqueue_style( 'babl-button-colors' );
		wp_add_inline_style( 'babl-button-colors', $css );
		return $tags->get_updated_html();
	}
}

BABL_Button_Colors::init();
