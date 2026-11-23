<?php
/**
 * More options for the Hero Slider block: full width layout, full width content container, entrance
 * animation of each item (pre-title, title, text, buttons), style of each item and background animation.
 *
 * This file adds attributes, classes, a moving color light and scoped CSS to the block.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

final class BABL_Hero_Ext {

	const BLOCK = 'bright-addons/hero-slider';

	const ANIMS = array( 'fade-up', 'fade-down', 'fade', 'zoom', 'zoom-out', 'slide-left', 'slide-right', 'flip', 'blur', 'bounce', 'none' );

	const BG_ANIMS = array( 'breathe', 'drift', 'rotate', 'sway', 'blur-in', 'none' );

	/**
	 * CSS already added to the page.
	 *
	 * @var array
	 */
	private static $printed = array();

	public static function init() {
		add_filter( 'register_block_type_args', array( __CLASS__, 'args' ), 20, 2 );
		add_filter( 'render_block', array( __CLASS__, 'render' ), 20, 2 );
	}

	/**
	 * Attributes added to the block.
	 *
	 * @return array
	 */
	public static function attributes() {
		$s = array(
			'type'    => 'string',
			'default' => '',
		);
		$n = array(
			'type'    => 'number',
			'default' => -1,
		);
		$z = array(
			'type'    => 'number',
			'default' => 0,
		);
		return array(
			'heroStretch'  => array(
				'type'    => 'boolean',
				'default' => false,
			),
			'heroContent'  => array(
				'type'    => 'string',
				'default' => 'boxed',
			),
			'heroPadX'     => $n,
			'heroPadXM'    => $n,
			'animPre'      => $s,
			'animTitle'    => $s,
			'animText'     => $s,
			'animButtons'  => $s,
			'animDuration' => $z,
			'animStep'     => $n,
			'preColor'     => $s,
			'preBg'        => $s,
			'preSize'      => $z,
			'preWeight'    => $s,
			'preSpacing'   => $n,
			'titleSizeT'   => $z,
			'titleSizeM'   => $z,
			'titleWeight'  => $s,
			'titleSpacing' => $n,
			'titleGrad1'   => $s,
			'titleGrad2'   => $s,
			'textSize'     => $z,
			'textSizeM'    => $z,
			'textWidth'    => $z,
			'textSpacing'  => $n,
			'btnSize'      => $z,
			'btnWeight'    => $s,
			'btnRadius'    => $n,
			'btnPadY'      => $n,
			'btnPadX'      => $n,
			'btnGap'       => $n,
			'bgAnim'       => $s,
			'bgAnimSpeed'  => $z,
			'glow'         => array(
				'type'    => 'boolean',
				'default' => false,
			),
			'glowColor1'   => $s,
			'glowColor2'   => $s,
			'glowColor3'   => $s,
			'glowOpacity'  => array(
				'type'    => 'number',
				'default' => 35,
			),
			'glowSpeed'    => array(
				'type'    => 'number',
				'default' => 10,
			),
			'glowBlend'    => array(
				'type'    => 'string',
				'default' => 'soft-light',
			),
		);
	}

	/**
	 * Adds the attributes.
	 *
	 * @param array  $args Block type arguments.
	 * @param string $name Block name.
	 * @return array
	 */
	public static function args( $args, $name ) {
		if ( self::BLOCK !== $name || ! is_array( $args ) ) {
			return $args;
		}
		if ( ! isset( $args['attributes'] ) || ! is_array( $args['attributes'] ) ) {
			$args['attributes'] = array();
		}
		foreach ( self::attributes() as $key => $def ) {
			if ( ! isset( $args['attributes'][ $key ] ) ) {
				$args['attributes'][ $key ] = $def;
			}
		}
		return $args;
	}

	/**
	 * Classes, light layers and CSS of one Hero Slider.
	 *
	 * @param string $html  Block HTML.
	 * @param array  $block Block.
	 * @return string
	 */
	public static function render( $html, $block ) {
		if ( '' === $html || ! is_array( $block ) || empty( $block['blockName'] ) || self::BLOCK !== $block['blockName'] ) {
			return $html;
		}
		$a = array_merge( wp_list_pluck( self::attributes(), 'default' ), isset( $block['attrs'] ) && is_array( $block['attrs'] ) ? $block['attrs'] : array() );
		foreach ( self::attributes() as $key => $def ) {
			// Values of the wrong type (hand edited block markup) fall back to the default.
			if ( ! is_scalar( $a[ $key ] ) || ( 'string' === $def['type'] && ! is_string( $a[ $key ] ) ) ) {
				$a[ $key ] = $def['default'];
			}
		}
		$classes = array();
		$vars    = '';
		if ( ! empty( $a['heroStretch'] ) ) {
			$classes[] = 'babl-hero--stretch';
		}
		if ( 'full' === $a['heroContent'] ) {
			$classes[] = 'babl-hero--content-full';
		}
		foreach ( array(
			'pre'     => 'animPre',
			'title'   => 'animTitle',
			'text'    => 'animText',
			'buttons' => 'animButtons',
		) as $part => $key ) {
			if ( in_array( $a[ $key ], self::ANIMS, true ) ) {
				$classes[] = 'babl-ha-' . $part . '-' . $a[ $key ];
			}
		}
		$dur = babl_css_num( $a, 'animDuration', 200, 3000 );
		if ( null !== $dur ) {
			$classes[] = 'babl-ha-on';
			$vars     .= '--babl-hero-dur:' . (int) $dur . 'ms;';
		}
		$step = babl_css_num( $a, 'animStep', 0, 1500, true );
		if ( null !== $step ) {
			$classes[] = 'babl-hero--step';
			$vars     .= '--babl-hero-step:' . (int) $step . 'ms;';
		}
		if ( in_array( $a['bgAnim'], self::BG_ANIMS, true ) ) {
			$classes[] = 'babl-hbg-' . $a['bgAnim'];
			$speed     = babl_css_num( $a, 'bgAnimSpeed', 4, 60 );
			if ( null !== $speed ) {
				$vars .= '--babl-hbg-speed:' . $speed . 's;';
			}
		}
		$glow = '';
		if ( ! empty( $a['glow'] ) ) {
			$gvars = '';
			foreach ( array( 1, 2, 3 ) as $i ) {
				$c = babl_color( (string) $a[ 'glowColor' . $i ] );
				if ( '' !== $c ) {
					$gvars .= '--babl-hg-' . $i . ':' . $c . ';';
				}
			}
			$op     = babl_css_num( $a, 'glowOpacity', 0, 100, true );
			$gvars .= null === $op ? '' : '--babl-hg-op:' . round( $op / 100, 2 ) . ';';
			$sp     = babl_css_num( $a, 'glowSpeed', 3, 60 );
			$gvars .= null === $sp ? '' : '--babl-hg-speed:' . $sp . 's;';
			if ( in_array( $a['glowBlend'], array( 'normal', 'soft-light', 'overlay', 'screen', 'color', 'multiply' ), true ) ) {
				$gvars .= '--babl-hg-blend:' . $a['glowBlend'] . ';';
			}
			$glow = '<span class="babl-hero__glow" aria-hidden="true"' . ( '' !== $gvars ? ' style="' . esc_attr( $gvars ) . '"' : '' ) . '></span>';
		}

		$css   = self::css( $a );
		$class = '' !== $css ? 'babl-hx-' . substr( md5( $css ), 0, 10 ) : '';
		if ( '' !== $class ) {
			$classes[] = $class;
		}
		if ( ! $classes && '' === $glow ) {
			return $html;
		}

		$tags = new WP_HTML_Tag_Processor( $html );
		if ( $tags->next_tag( array( 'class_name' => 'babl-hero' ) ) ) {
			foreach ( $classes as $c ) {
				$tags->add_class( $c );
			}
			if ( '' !== $vars ) {
				$style = (string) $tags->get_attribute( 'style' );
				$tags->set_attribute( 'style', rtrim( $style, '; ' ) . ( '' !== trim( $style ) ? ';' : '' ) . $vars );
			}
		}
		$html = $tags->get_updated_html();
		if ( '' !== $glow ) {
			$html = str_replace( '<div class="babl-slider__bg" aria-hidden="true">', '<div class="babl-slider__bg" aria-hidden="true">' . $glow, $html );
		}

		$out = '';
		if ( ! isset( self::$printed['base'] ) || self::preview() ) {
			self::$printed['base'] = true;
			$file                  = BABL_PATH . 'assets/css/hero-ext.css';
			$out                  .= babl_css_print( is_readable( $file ) ? (string) file_get_contents( $file ) : '', 'babl-hero-ext' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- local plugin file.
		}
		if ( '' !== $class && ( ! isset( self::$printed[ $class ] ) || self::preview() ) ) {
			self::$printed[ $class ] = true;
			$out                    .= babl_css_print( str_replace( '%R%', '.babl-hero.' . $class, $css ), $class );
		}
		return $out . $html;
	}

	/**
	 * Whether the block is drawn for the block editor (each preview needs its own styles).
	 *
	 * @return bool
	 */
	private static function preview() {
		return ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || is_admin();
	}

	/**
	 * Style of each item, with %R% as the root selector.
	 *
	 * @param array $a Attributes.
	 * @return string
	 */
	private static function css( $a ) {
		$r      = array();
		$root   = '%R%';
		$px     = static function ( $key, $min, $max, $zero_ok = false ) use ( $a ) {
			$v = babl_css_num( $a, $key, $min, $max, $zero_ok );
			return null === $v ? null : $v . 'px';
		};
		$color  = static function ( $key ) use ( $a ) {
			return babl_color( (string) $a[ $key ] );
		};
		$weight = static function ( $key ) use ( $a ) {
			return in_array( (string) $a[ $key ], array( '300', '400', '500', '600', '700', '800', '900' ), true ) ? (string) $a[ $key ] : null;
		};
		$tablet = array();
		$phone  = array();

		$content = $root . ' .babl-hero__content';
		babl_css_add( $r, $content, 'padding-left', $px( 'heroPadX', 0, 200, true ) );
		babl_css_add( $r, $content, 'padding-right', $px( 'heroPadX', 0, 200, true ) );
		babl_css_add( $phone, $content . ',' . $root . '.has-arrows .babl-hero__content', 'padding-left', $px( 'heroPadXM', 0, 80, true ) );
		babl_css_add( $phone, $content . ',' . $root . '.has-arrows .babl-hero__content', 'padding-right', $px( 'heroPadXM', 0, 80, true ) );

		$pre = $root . ' .babl-hero__pre';
		babl_css_add( $r, $pre, 'color', $color( 'preColor' ) );
		$bg = $color( 'preBg' );
		if ( '' !== $bg ) {
			babl_css_add( $r, $pre, 'display', 'inline-block' );
			babl_css_add( $r, $pre, 'padding', '6px 14px' );
			babl_css_add( $r, $pre, 'border-radius', '999px' );
			babl_css_add( $r, $pre, 'background', $bg );
		}
		babl_css_add( $r, $pre, 'font-size', $px( 'preSize', 8, 40 ) );
		babl_css_add( $r, $pre, 'font-weight', $weight( 'preWeight' ) );
		babl_css_add( $r, $pre, 'margin-bottom', $px( 'preSpacing', 0, 80, true ) );

		$title = $root . ' .babl-hero__title';
		babl_css_add( $r, $title, 'font-weight', $weight( 'titleWeight' ) );
		babl_css_add( $r, $title, 'margin-bottom', $px( 'titleSpacing', 0, 80, true ) );
		babl_css_add( $tablet, $title, 'font-size', $px( 'titleSizeT', 16, 120 ) );
		babl_css_add( $phone, $title, 'font-size', $px( 'titleSizeM', 14, 96 ) );
		$g1 = $color( 'titleGrad1' );
		$g2 = $color( 'titleGrad2' );
		if ( '' !== $g1 && '' !== $g2 ) {
			babl_css_add( $r, $title, 'background', 'linear-gradient(90deg,' . $g1 . ',' . $g2 . ')' );
			babl_css_add( $r, $title, '-webkit-background-clip', 'text' );
			babl_css_add( $r, $title, 'background-clip', 'text' );
			babl_css_add( $r, $title, '-webkit-text-fill-color', 'transparent' );
			babl_css_add( $r, $title, 'color', 'transparent' );
		}

		$text = $root . ' .babl-hero__text';
		babl_css_add( $r, $text, 'font-size', $px( 'textSize', 10, 40 ) );
		babl_css_add( $phone, $text, 'font-size', $px( 'textSizeM', 10, 32 ) );
		babl_css_add( $r, $text, 'margin-bottom', $px( 'textSpacing', 0, 80, true ) );
		$width = $px( 'textWidth', 200, 1600 );
		if ( null !== $width ) {
			babl_css_add( $r, $root . ' .babl-hero__inner > .babl-hero__text', 'max-width', $width );
		}

		$btn = $root . ' .babl-hero__btn';
		babl_css_add( $r, $btn, 'font-size', $px( 'btnSize', 10, 32 ) );
		babl_css_add( $r, $btn, 'font-weight', $weight( 'btnWeight' ) );
		babl_css_add( $r, $btn, 'border-radius', $px( 'btnRadius', 0, 999, true ) );
		$py  = $px( 'btnPadY', 0, 60, true );
		$pxx = $px( 'btnPadX', 0, 120, true );
		babl_css_add( $r, $btn, 'padding-top', $py );
		babl_css_add( $r, $btn, 'padding-bottom', $py );
		babl_css_add( $r, $btn, 'padding-left', $pxx );
		babl_css_add( $r, $btn, 'padding-right', $pxx );
		babl_css_add( $r, $root . ' .babl-hero__buttons', 'gap', $px( 'btnGap', 0, 80, true ) );

		$css = babl_css_join( $r );
		if ( $tablet ) {
			$css .= '@media (max-width:1024px){' . babl_css_join( $tablet ) . '}';
		}
		if ( $phone ) {
			$css .= '@media (max-width:767px){' . babl_css_join( $phone ) . '}';
		}
		return $css;
	}
}

BABL_Hero_Ext::init();
