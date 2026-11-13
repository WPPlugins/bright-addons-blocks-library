<?php
/**
 * Section, Column and Container blocks: shared assets and helpers.
 *
 * Both blocks print their settings as CSS custom properties on the wrapper.
 * Each responsive setting has a desktop (-d), tablet (-t) and phone (-m)
 * value; the stylesheet picks the right one with media queries and falls
 * back to the larger screen when a smaller one is left empty.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'babl_layout_register_assets', 4 );
add_action( 'enqueue_block_editor_assets', 'babl_layout_editor_data' );
add_filter( 'babl_admin_hidden_blocks', 'babl_layout_admin_hidden' );

/**
 * Scripts and styles shared by the Section and Column blocks.
 *
 * @return void
 */
function babl_layout_register_assets() {
	wp_register_script(
		'babl-layout-editor',
		BABL_URL . 'assets/js/layout-editor.js',
		array( 'babl-blocks-config', 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-data', 'wp-i18n', 'wp-compose' ),
		BABL_VERSION,
		true
	);
	wp_set_script_translations( 'babl-layout-editor', 'bright-addons-blocks-library', BABL_PATH . 'languages' );
	wp_register_style( 'babl-layout-editor-style', BABL_URL . 'assets/css/layout-editor.css', array(), BABL_VERSION );
	wp_register_script( 'babl-layout-view', BABL_URL . 'assets/js/layout-view.js', array(), BABL_VERSION, true );
}

/**
 * Shape divider paths for the editor preview (same source as the front end).
 *
 * @return void
 */
function babl_layout_editor_data() {
	$registry = WP_Block_Type_Registry::get_instance();
	$blocks   = array();
	foreach ( array( 'bright-addons/section', 'bright-addons/column', 'bright-addons/container' ) as $name ) {
		if ( $registry->is_registered( $name ) ) {
			$blocks[] = $name;
		}
	}
	wp_add_inline_script(
		'babl-layout-editor',
		'window.bablLayoutData = ' . wp_json_encode(
			array(
				'shapes' => babl_layout_shapes(),
				'blocks' => $blocks,
			)
		) . ';',
		'before'
	);
}

/**
 * Column is part of Section, so it is not switched on or off on its own.
 *
 * @param string[] $hidden Slugs hidden on the settings page.
 * @return string[]
 */
function babl_layout_admin_hidden( $hidden ) {
	$hidden[] = 'column';
	return $hidden;
}

/**
 * Shape dividers. Each shape is drawn for the bottom edge in a 1200 × 120 box;
 * the top divider is the same shape turned upside down.
 *
 * @return array Key => array( label, svg inner markup ).
 */
function babl_layout_shapes() {
	return array(
		'wave'      => array( __( 'Wave', 'bright-addons-blocks-library' ), '<path d="M0 64C150 112 350 120 600 72S1050 16 1200 64V120H0Z"/>' ),
		'waves'     => array( __( 'Layered waves', 'bright-addons-blocks-library' ), '<path opacity="0.35" d="M0 40C200 100 400 0 600 50S1000 110 1200 40V120H0Z"/><path opacity="0.6" d="M0 70C220 120 420 30 620 72S1020 112 1200 64V120H0Z"/><path d="M0 92C240 124 460 64 680 92S1040 120 1200 90V120H0Z"/>' ),
		'curve'     => array( __( 'Curve', 'bright-addons-blocks-library' ), '<path d="M0 120V40Q600 160 1200 40V120Z"/>' ),
		'arc'       => array( __( 'Arc', 'bright-addons-blocks-library' ), '<path d="M0 120Q600 -40 1200 120Z"/>' ),
		'tilt'      => array( __( 'Tilt', 'bright-addons-blocks-library' ), '<path d="M0 120L1200 8V120Z"/>' ),
		'triangle'  => array( __( 'Triangle', 'bright-addons-blocks-library' ), '<path d="M0 120V96H520L600 24L680 96H1200V120Z"/>' ),
		'mountains' => array( __( 'Mountains', 'bright-addons-blocks-library' ), '<path opacity="0.4" d="M0 120L180 40L380 96L620 16L860 88L1040 30L1200 80V120Z"/><path d="M0 120L240 70L460 108L700 52L960 104L1200 64V120Z"/>' ),
		'zigzag'    => array( __( 'Zigzag', 'bright-addons-blocks-library' ), '<path d="M0 120V80L50 104L100 80L150 104L200 80L250 104L300 80L350 104L400 80L450 104L500 80L550 104L600 80L650 104L700 80L750 104L800 80L850 104L900 80L950 104L1000 80L1050 104L1100 80L1150 104L1200 80V120Z"/>' ),
		'book'      => array( __( 'Open book', 'bright-addons-blocks-library' ), '<path d="M0 120V60Q300 60 600 112Q900 60 1200 60V120Z"/>' ),
	);
}

/**
 * A number from a responsive attribute, or '' when empty / not numeric.
 *
 * @param mixed $value Value.
 * @param float $min   Minimum.
 * @param float $max   Maximum.
 * @return string
 */
function babl_layout_num( $value, $min = -10000, $max = 10000 ) {
	if ( '' === $value || null === $value || is_array( $value ) || ! is_numeric( $value ) ) {
		return '';
	}
	$value = max( $min, min( $max, (float) $value ) );
	return (string) ( round( $value, 2 ) + 0 );
}

/**
 * Value for one device from a { d, t, m } attribute.
 *
 * @param mixed  $attr   Attribute.
 * @param string $device d|t|m.
 * @return mixed
 */
function babl_layout_dev( $attr, $device ) {
	return is_array( $attr ) && isset( $attr[ $device ] ) ? $attr[ $device ] : '';
}

/**
 * Variables for a responsive single value, e.g. gap or width.
 *
 * @param array  $vars   Variables (by reference).
 * @param string $prefix Variable prefix, e.g. --bs-gap.
 * @param mixed  $attr   { d, t, m } attribute.
 * @param string $unit   Unit to add ('' for none).
 * @param float  $min    Minimum.
 * @param float  $max    Maximum.
 * @return string[] Devices that have a value.
 */
function babl_layout_responsive_vars( &$vars, $prefix, $attr, $unit, $min = 0, $max = 10000 ) {
	$set = array();
	foreach ( array( 'd', 't', 'm' ) as $device ) {
		$num = babl_layout_num( babl_layout_dev( $attr, $device ), $min, $max );
		if ( '' !== $num ) {
			$vars[ $prefix . '-' . $device ] = $num . $unit;
			$set[]                           = $device;
		}
	}
	return $set;
}

/**
 * Variables for responsive padding or margin: { d: { top, right, bottom, left }, t: …, m: … }.
 *
 * @param array  $vars   Variables (by reference).
 * @param string $prefix Prefix, e.g. --bs-p.
 * @param mixed  $attr   Attribute.
 * @param string $unit   Unit.
 * @return string[] List like array( 'top-d', 'bottom-t' ) of sides that have a value.
 */
function babl_layout_box_vars( &$vars, $prefix, $attr, $unit ) {
	$unit  = babl_choice( $unit, array( 'px', 'em', 'rem', '%', 'vw', 'vh' ), 'px' );
	$sides = array(
		'top'    => 't',
		'right'  => 'r',
		'bottom' => 'b',
		'left'   => 'l',
	);
	$set   = array();
	foreach ( array( 'd', 't', 'm' ) as $device ) {
		$box = babl_layout_dev( $attr, $device );
		if ( ! is_array( $box ) ) {
			continue;
		}
		foreach ( $sides as $side => $short ) {
			$num = babl_layout_num( isset( $box[ $side ] ) ? $box[ $side ] : '', -2000, 2000 );
			if ( '' !== $num ) {
				$vars[ $prefix . $short . '-' . $device ] = '0' === $num ? '0' : $num . $unit;
				$set[]                                    = $side . '-' . $device;
			}
		}
	}
	return $set;
}

/**
 * Background, border, radius and shadow variables and classes shared by both blocks.
 *
 * @param array  $a       Attributes.
 * @param string $prefix  Variable prefix (--bs or --bc).
 * @param array  $vars    Variables (by reference).
 * @param array  $classes Classes (by reference).
 * @return bool Whether an overlay should be printed.
 */
function babl_layout_decor( $a, $prefix, &$vars, &$classes ) {
	$type = babl_choice( babl_attr( $a, 'bgType', 'none' ), array( 'none', 'color', 'gradient', 'image' ), 'none' );
	if ( 'color' === $type ) {
		$vars[ $prefix . '-bgc' ] = babl_color( babl_attr( $a, 'bgColor' ) );
	} elseif ( 'gradient' === $type ) {
		$from  = babl_color( babl_attr( $a, 'gradFrom', '#6F4EFB' ) );
		$to    = babl_color( babl_attr( $a, 'gradTo', '#F54D94' ) );
		$angle = (int) babl_layout_num( babl_attr( $a, 'gradAngle', 135 ), 0, 360 );
		if ( $from && $to ) {
			$vars[ $prefix . '-bgi' ] = 'radial' === babl_attr( $a, 'gradType', 'linear' )
				? 'radial-gradient(circle at center, ' . $from . ', ' . $to . ')'
				: 'linear-gradient(' . $angle . 'deg, ' . $from . ', ' . $to . ')';
		}
	} elseif ( 'image' === $type ) {
		$image = babl_attr( $a, 'bgImage', array() );
		$url   = is_array( $image ) && ! empty( $image['url'] ) ? esc_url_raw( $image['url'] ) : '';
		if ( is_array( $image ) && ! empty( $image['id'] ) ) {
			$src = wp_get_attachment_image_url( absint( $image['id'] ), 'full' );
			$url = $src ? esc_url_raw( $src ) : $url;
		}
		if ( $url ) {
			$vars[ $prefix . '-bgi' ]  = 'url("' . $url . '")';
			$vars[ $prefix . '-bgp' ]  = babl_choice( babl_attr( $a, 'bgPosition', 'center center' ), array( 'center center', 'center top', 'center bottom', 'left center', 'right center', 'left top', 'right top', 'left bottom', 'right bottom' ), 'center center' );
			$vars[ $prefix . '-bgs' ]  = babl_choice( babl_attr( $a, 'bgSize', 'cover' ), array( 'cover', 'contain', 'auto' ), 'cover' );
			$vars[ $prefix . '-bgr' ]  = babl_choice( babl_attr( $a, 'bgRepeat', 'no-repeat' ), array( 'no-repeat', 'repeat', 'repeat-x', 'repeat-y' ), 'no-repeat' );
			$vars[ $prefix . '-bgc' ]  = babl_color( babl_attr( $a, 'bgColor' ) );
			if ( babl_attr( $a, 'bgFixed', false ) ) {
				$classes[] = 'has-fixed-bg';
			}
		}
	}
	$classes[] = 'babl-bg-' . $type;

	$overlay = '';
	if ( 'none' !== $type ) {
		$overlay = babl_color( babl_attr( $a, 'overlayColor' ) );
		if ( $overlay ) {
			$vars[ $prefix . '-ov' ]   = $overlay;
			$vars[ $prefix . '-ov-o' ] = (string) ( babl_layout_num( babl_attr( $a, 'overlayOpacity', 50 ), 0, 100 ) / 100 );
		}
	}

	$vars[ $prefix . '-color' ] = babl_color( babl_attr( $a, 'contentColor' ) );
	if ( '' !== $vars[ $prefix . '-color' ] ) {
		$classes[] = 'has-content-color';
	}

	$bw = babl_layout_num( babl_attr( $a, 'borderWidth', 0 ), 0, 40 );
	if ( '' !== $bw && '0' !== $bw ) {
		$style                    = babl_choice( babl_attr( $a, 'borderStyle', 'solid' ), array( 'solid', 'dashed', 'dotted', 'double' ), 'solid' );
		$color                    = babl_color( babl_attr( $a, 'borderColor' ) );
		$vars[ $prefix . '-bd' ]  = $bw . 'px ' . $style . ' ' . ( $color ? $color : 'currentColor' );
		$classes[]                = 'has-border';
	}
	$radius_set = babl_layout_responsive_vars( $vars, $prefix . '-rad', babl_attr( $a, 'radius', array() ), 'px', 0, 1000 );
	if ( $radius_set ) {
		$classes[] = 'has-radius';
	}
	$shadow = babl_choice( babl_attr( $a, 'shadow', 'none' ), array( 'none', 'sm', 'md', 'lg', 'xl', 'glow' ), 'none' );
	if ( 'none' !== $shadow ) {
		$classes[] = 'has-shadow-' . $shadow;
	}

	$hide = babl_attr( $a, 'hide', array() );
	foreach ( array( 'd', 't', 'm' ) as $device ) {
		if ( is_array( $hide ) && ! empty( $hide[ $device ] ) ) {
			$classes[] = 'babl-hide-' . $device;
		}
	}

	// Entrance animation: the same engine as every other block (includes/blocks/animations.php).
	$anim = ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ? null : babl_animations_args( babl_attr( $a, 'animation', '' ), babl_attr( $a, 'animDelay', 0 ), babl_attr( $a, 'animDuration', 1000 ) );
	if ( $anim ) {
		$classes                    = array_merge( $classes, $anim['classes'] );
		$vars['--babl-anim-delay'] = (int) babl_layout_num( babl_attr( $a, 'animDelay', 0 ), 0, 5000 ) . 'ms';
		$vars['--babl-anim-dur']   = (int) babl_layout_num( babl_attr( $a, 'animDuration', 1000 ), 100, 5000 ) . 'ms';
	}

	return '' !== $overlay;
}

/**
 * Print a shape divider.
 *
 * @param mixed  $shape    Shape attribute: { type, color, height, flip, front }.
 * @param string $position top|bottom.
 * @return void
 */
function babl_layout_the_shape( $shape, $position ) {
	if ( ! is_array( $shape ) || empty( $shape['type'] ) ) {
		return;
	}
	$shapes = babl_layout_shapes();
	if ( ! isset( $shapes[ $shape['type'] ] ) ) {
		return;
	}
	$color  = babl_color( isset( $shape['color'] ) ? $shape['color'] : '' );
	$height = babl_layout_num( isset( $shape['height'] ) ? $shape['height'] : 80, 10, 400 );
	$class  = 'babl-shape babl-shape--' . $position . ( ! empty( $shape['flip'] ) ? ' is-flipped' : '' ) . ( ! empty( $shape['front'] ) ? ' is-front' : '' );
	$style  = babl_vars(
		array(
			'--shape-color' => $color,
			'--shape-h'     => '' === $height ? '' : $height . 'px',
		)
	);
	echo '<div class="' . esc_attr( $class ) . '" style="' . esc_attr( $style ) . '" aria-hidden="true">';
	echo wp_kses(
		'<svg viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" focusable="false">' . $shapes[ $shape['type'] ][1] . '</svg>',
		babl_svg_kses()
	);
	echo '</div>';
}
