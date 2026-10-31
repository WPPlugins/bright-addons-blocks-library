<?php
/**
 * Image Mask – front-end markup. The shape is a CSS mask (built-in SVG shapes
 * in style.css); motion and hover effects are pure CSS.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_shapes = array( 'circle', 'squircle', 'blob-1', 'blob-2', 'blob-3', 'blob-morph', 'hexagon', 'diamond', 'triangle', 'star', 'heart', 'arch', 'leaf', 'brush' );
$babl_shape  = babl_choice( babl_attr( $babl_a, 'shape', 'blob-1' ), $babl_shapes, 'blob-1' );
$babl_ratio  = babl_choice( babl_attr( $babl_a, 'ratio', '1/1' ), array( '1/1', '4/5', '3/4', '2/3', '4/3', '3/2', '16/9' ), '1/1' );
$babl_pos    = babl_choice( babl_attr( $babl_a, 'imagePosition', 'center center' ), array( 'center center', 'center top', 'center bottom', 'left center', 'right center' ), 'center center' );
$babl_fit    = babl_choice( babl_attr( $babl_a, 'maskFit', 'stretch' ), array( 'stretch', 'contain', 'cover' ), 'stretch' );
$babl_motion = babl_choice( babl_attr( $babl_a, 'motion', 'none' ), array( 'none', 'float', 'sway', 'pulse', 'orbit' ), 'none' );
$babl_hover  = babl_choice( babl_attr( $babl_a, 'hover', 'zoom' ), array( 'none', 'zoom', 'zoom-out', 'color', 'tilt' ), 'zoom' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_href   = trim( (string) babl_attr( $babl_a, 'linkUrl' ) );
$babl_img    = babl_image( babl_attr( $babl_a, 'image', array() ), 'large', 'babl-im__img' );

$babl_clamp = function ( $key, $default, $min, $max ) use ( $babl_a ) {
	$value = babl_attr( $babl_a, $key, $default );
	return is_numeric( $value ) ? max( $min, min( $max, (float) $value ) ) : $default;
};

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-im-back'         => 'backdropColor',
		'--babl-im-shadow-color' => 'shadowColor',
	)
);

$babl_vars['--babl-im-w']         = (int) $babl_clamp( 'width', 420, 60, 1200 ) . 'px';
$babl_vars['--babl-im-ratio']     = $babl_ratio;
$babl_vars['--babl-im-pos']       = $babl_pos;
$babl_vars['--babl-im-mask-size'] = 'stretch' === $babl_fit ? '100% 100%' : $babl_fit;
$babl_vars['--babl-im-back-x']    = (int) $babl_clamp( 'backdropX', 6, -30, 30 ) . '%';
$babl_vars['--babl-im-back-y']    = (int) $babl_clamp( 'backdropY', 5, -30, 30 ) . '%';
$babl_vars['--babl-im-back-r']    = (int) $babl_clamp( 'backdropRotate', 0, -45, 45 ) . 'deg';
$babl_vars['--babl-im-speed']     = $babl_clamp( 'motionSpeed', 6, 2, 20 ) . 's';
$babl_vars['--babl-im-shadow']    = (int) $babl_clamp( 'shadow', 0, 0, 60 ) . 'px';

$babl_classes = array(
	'babl-im',
	'babl-im--' . $babl_align,
	'babl-im--shape-' . $babl_shape,
	'babl-im--motion-' . $babl_motion,
	'babl-im--hover-' . $babl_hover,
	babl_attr( $babl_a, 'backdrop', true ) ? 'has-backdrop' : '',
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( '' !== $babl_href ) : ?>
		<a class="babl-im__link" <?php babl_the_href( $babl_href, (bool) babl_attr( $babl_a, 'newTab', false ) ); ?><?php echo '' === $babl_img ? ' aria-label="' . esc_attr__( 'Open link', 'bright-addons-blocks-library' ) . '"' : ''; ?>>
	<?php endif; ?>
	<div class="babl-im__frame">
		<span class="babl-im__back" aria-hidden="true"></span>
		<span class="babl-im__mask">
			<?php if ( '' !== $babl_img ) : ?>
				<?php echo wp_kses_post( $babl_img ); ?>
			<?php else : ?>
				<span class="babl-im__img babl-im__ph" aria-hidden="true"><?php babl_the_icon( 'image' ); ?></span>
			<?php endif; ?>
		</span>
	</div>
	<?php if ( '' !== $babl_href ) : ?>
		</a>
	<?php endif; ?>
</div>
