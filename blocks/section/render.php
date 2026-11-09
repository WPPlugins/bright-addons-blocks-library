<?php
/**
 * Section – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered columns.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_tag     = babl_choice( babl_attr( $babl_a, 'tag', 'section' ), array( 'section', 'div', 'header', 'footer', 'main', 'article', 'aside' ), 'section' );
$babl_vars    = array();
$babl_classes = array( 'babl-section' );

$babl_classes[] = 'full' === babl_attr( $babl_a, 'contentWidth', 'boxed' ) ? 'is-content-full' : 'is-content-boxed';
// Full width / 100% width: the section breaks out of the theme's content container.
if ( babl_attr( $babl_a, 'stretch', true ) ) {
	$babl_classes[] = 'is-stretched';
}
$babl_classes[] = 'babl-stack-' . babl_choice( babl_attr( $babl_a, 'stackOn', 'mobile' ), array( 'none', 'tablet', 'mobile' ), 'mobile' );
$babl_classes[] = 'babl-valign-' . babl_choice( babl_attr( $babl_a, 'vAlign', 'stretch' ), array( 'top', 'center', 'bottom', 'stretch' ), 'stretch' );
$babl_classes[] = 'babl-justify-' . babl_choice( babl_attr( $babl_a, 'justify', 'start' ), array( 'start', 'center', 'end', 'space-between', 'space-around' ), 'start' );
$babl_classes[] = 'babl-pos-' . babl_choice( babl_attr( $babl_a, 'contentPosition', 'center' ), array( 'top', 'center', 'bottom' ), 'center' );
if ( babl_attr( $babl_a, 'equalContent', false ) ) {
	$babl_classes[] = 'has-equal-content';
}
if ( babl_attr( $babl_a, 'reverseOnStack', false ) ) {
	$babl_classes[] = 'is-reversed';
}
if ( 'hidden' === babl_attr( $babl_a, 'overflow', 'visible' ) ) {
	$babl_classes[] = 'has-overflow-hidden';
}

$babl_max = babl_layout_num( babl_attr( $babl_a, 'maxWidth', 1200 ), 200, 4000 );
if ( '' !== $babl_max ) {
	$babl_vars['--bs-maxw'] = $babl_max . 'px';
}
$babl_z = babl_layout_num( babl_attr( $babl_a, 'zIndex', '' ), -100, 9999 );
if ( '' !== $babl_z ) {
	$babl_vars['--bs-z'] = $babl_z;
	$babl_classes[]      = 'has-z';
}

babl_layout_responsive_vars( $babl_vars, '--bs-gap', babl_attr( $babl_a, 'gap', array() ), 'px', 0, 400 );
$babl_mh_unit = 'vh' === babl_attr( $babl_a, 'minHeightUnit', 'px' ) ? 'vh' : 'px';
if ( babl_layout_responsive_vars( $babl_vars, '--bs-minh', babl_attr( $babl_a, 'minHeight', array() ), $babl_mh_unit, 0, 4000 ) ) {
	$babl_classes[] = 'has-min-height';
}
babl_layout_box_vars( $babl_vars, '--bs-p', babl_attr( $babl_a, 'padding', array() ), babl_attr( $babl_a, 'paddingUnit', 'px' ) );
foreach ( babl_layout_box_vars( $babl_vars, '--bs-m', babl_attr( $babl_a, 'margin', array() ), babl_attr( $babl_a, 'marginUnit', 'px' ) ) as $babl_side ) {
	$babl_classes[] = 'has-m-' . $babl_side;
}

$babl_overlay = babl_layout_decor( $babl_a, '--bs', $babl_vars, $babl_classes );
$babl_top     = babl_attr( $babl_a, 'shapeTop', array() );
$babl_bottom  = babl_attr( $babl_a, 'shapeBottom', array() );
?>
<<?php echo esc_html( $babl_tag ); ?> <?php echo wp_kses_data( babl_wrapper( array_unique( $babl_classes ), $babl_vars ) ); ?>>
	<?php if ( $babl_overlay ) : ?>
		<span class="babl-section__overlay" aria-hidden="true"></span>
	<?php endif; ?>
	<?php babl_layout_the_shape( $babl_top, 'top' ); ?>
	<div class="babl-section__inner">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered and escaped by their own render callbacks. ?>
	</div>
	<?php babl_layout_the_shape( $babl_bottom, 'bottom' ); ?>
</<?php echo esc_html( $babl_tag ); ?>>
