<?php
/**
 * SVG Draw – front-end markup. The drawing is printed complete; view.js hides
 * the lines and draws them. Without JavaScript (and in the editor preview, or
 * with reduced motion) the finished drawing simply shows.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_is_rest = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_svg     = '';

if ( 'file' === babl_attr( $babl_a, 'source', 'library' ) ) {
	$babl_svg = babl_svg_draw_file( babl_attr( $babl_a, 'file', array() ) );
	if ( '' === $babl_svg ) {
		if ( $babl_is_rest ) {
			echo '<p class="babl-svgd__note">' . esc_html__( 'Pick an SVG file from the Media Library (your site must allow SVG uploads).', 'bright-addons-blocks-library' ) . '</p>';
		}
		return;
	}
} else {
	$babl_drawings = babl_svg_draw_drawings();
	$babl_key      = (string) babl_attr( $babl_a, 'drawing', 'rocket' );
	$babl_key      = isset( $babl_drawings[ $babl_key ] ) ? $babl_key : 'rocket';
	$babl_svg      = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' . esc_attr( $babl_drawings[ $babl_key ][0] ) . '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' . $babl_drawings[ $babl_key ][1] . '</svg>';
}

$babl_num = function ( $key, $default, $min, $max ) use ( $babl_a ) {
	$value = babl_attr( $babl_a, $key, $default );
	return is_numeric( $value ) ? max( $min, min( $max, (float) $value ) ) : $default;
};

$babl_trigger = babl_choice( babl_attr( $babl_a, 'trigger', 'view' ), array( 'view', 'load', 'hover', 'scroll' ), 'view' );
$babl_label   = trim( (string) babl_attr( $babl_a, 'label' ) );
$babl_href    = trim( (string) babl_attr( $babl_a, 'linkUrl' ) );
$babl_recolor = (bool) babl_attr( $babl_a, 'recolor', true );
$babl_align   = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );

$babl_vars                       = babl_color_vars(
	$babl_a,
	array(
		'--babl-svgd-stroke' => 'strokeColor',
		'--babl-svgd-fill'   => 'fillColor',
	)
);
$babl_vars['--babl-svgd-w']     = (int) $babl_num( 'width', 160, 20, 1000 ) . 'px';
$babl_vars['--babl-svgd-width'] = (string) $babl_num( 'strokeWidth', 1.5, 0.25, 12 );
$babl_vars['--babl-svgd-cap']   = babl_choice( babl_attr( $babl_a, 'linecap', 'round' ), array( 'round', 'square', 'butt' ), 'round' );

$babl_data = array(
	'data-trigger'  => $babl_trigger,
	'data-duration' => (string) round( $babl_num( 'duration', 2.5, 0.2, 20 ) * 1000 ),
	'data-delay'    => (string) round( $babl_num( 'delay', 0, 0, 10 ) * 1000 ),
	'data-order'    => 'together' === babl_attr( $babl_a, 'order', 'sequence' ) ? 'together' : 'sequence',
	'data-easing'   => babl_choice( babl_attr( $babl_a, 'easing', 'ease-in-out' ), array( 'ease-in-out', 'linear', 'ease-out' ), 'ease-in-out' ),
	'data-loop'     => babl_attr( $babl_a, 'loop', false ) ? 'yes' : 'no',
	'data-pause'    => (string) round( $babl_num( 'pause', 1.5, 0, 20 ) * 1000 ),
	'data-fill'     => babl_attr( $babl_a, 'fillAfter', true ) ? 'yes' : 'no',
);

$babl_classes = array( 'babl-svgd', 'babl-svgd--' . $babl_align, $babl_recolor ? 'is-recolor' : '' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_data ) ); ?>>
	<?php if ( '' !== $babl_href ) : ?>
		<a class="babl-svgd__link" <?php babl_the_href( $babl_href, (bool) babl_attr( $babl_a, 'newTab', false ) ); ?><?php echo '' === $babl_label ? ' aria-label="' . esc_attr__( 'Open link', 'bright-addons-blocks-library' ) . '"' : ''; ?>>
	<?php endif; ?>
	<?php if ( '' !== $babl_label ) : ?>
		<div class="babl-svgd__art" role="img" aria-label="<?php echo esc_attr( $babl_label ); ?>">
	<?php else : ?>
		<div class="babl-svgd__art" aria-hidden="true">
	<?php endif; ?>
		<?php echo wp_kses( $babl_svg, babl_svg_draw_kses() ); ?>
	</div>
	<?php if ( '' !== $babl_href ) : ?>
		</a>
	<?php endif; ?>
</div>
