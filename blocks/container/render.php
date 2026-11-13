<?php

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_tag     = babl_choice( babl_attr( $babl_a, 'tag', 'div' ), array( 'div', 'section', 'header', 'footer', 'main', 'article', 'aside', 'nav' ), 'div' );
$babl_display = 'grid' === babl_attr( $babl_a, 'display', 'flex' ) ? 'grid' : 'flex';
$babl_vars    = array();
$babl_classes = array( 'babl-con', 'babl-con--' . $babl_display );

$babl_classes[] = 'full' === babl_attr( $babl_a, 'contentWidth', 'boxed' ) ? 'is-content-full' : 'is-content-boxed';
if ( babl_attr( $babl_a, 'stretch', false ) ) {
	$babl_classes[] = 'is-stretched';
}
if ( 'flex' === $babl_display && babl_attr( $babl_a, 'grow', true ) ) {
	$babl_classes[] = 'has-grow';
}
$babl_classes[] = 'babl-con--pos-' . babl_choice( babl_attr( $babl_a, 'contentPosition', 'center' ), array( 'top', 'center', 'bottom' ), 'center' );
if ( 'hidden' === babl_attr( $babl_a, 'overflow', 'visible' ) ) {
	$babl_classes[] = 'has-overflow-hidden';
}

$babl_keywords = array(
	'direction'  => array( '--bx-dir', array( 'row', 'row-reverse', 'column', 'column-reverse' ) ),
	'justify'    => array( '--bx-jc', array( 'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly' ) ),
	'alignItems' => array( '--bx-ai', array( 'stretch', 'flex-start', 'center', 'flex-end', 'baseline' ) ),
	'wrap'       => array( '--bx-wrap', array( 'nowrap', 'wrap' ) ),
);
foreach ( $babl_keywords as $babl_key => $babl_def ) {
	$babl_value = babl_attr( $babl_a, $babl_key, array() );
	foreach ( array( 'd', 't', 'm' ) as $babl_device ) {
		$babl_one = babl_layout_dev( $babl_value, $babl_device );
		if ( is_string( $babl_one ) && in_array( $babl_one, $babl_def[1], true ) ) {
			$babl_vars[ $babl_def[0] . '-' . $babl_device ] = $babl_one;
		}
	}
}

babl_layout_responsive_vars( $babl_vars, '--bx-cols', babl_attr( $babl_a, 'gridCols', array() ), '', 1, 12 );
babl_layout_responsive_vars( $babl_vars, '--bx-gap', babl_attr( $babl_a, 'gap', array() ), 'px', 0, 400 );
babl_layout_responsive_vars( $babl_vars, '--bx-rgap', babl_attr( $babl_a, 'rowGap', array() ), 'px', 0, 400 );
$babl_vars['--bx-flow'] = babl_choice( babl_attr( $babl_a, 'gridFlow', 'row' ), array( 'row', 'column', 'row dense' ), 'row' );
$babl_vars['--bx-ji']   = babl_choice( babl_attr( $babl_a, 'justifyItems', 'stretch' ), array( 'stretch', 'start', 'center', 'end' ), 'stretch' );

$babl_max = babl_layout_num( babl_attr( $babl_a, 'maxWidth', 1200 ), 200, 4000 );
if ( '' !== $babl_max ) {
	$babl_vars['--bx-maxw'] = $babl_max . 'px';
}
$babl_z = babl_layout_num( babl_attr( $babl_a, 'zIndex', '' ), -100, 9999 );
if ( '' !== $babl_z ) {
	$babl_vars['--bx-z'] = $babl_z;
	$babl_classes[]      = 'has-z';
}
$babl_mh_unit = 'vh' === babl_attr( $babl_a, 'minHeightUnit', 'px' ) ? 'vh' : 'px';
if ( babl_layout_responsive_vars( $babl_vars, '--bx-minh', babl_attr( $babl_a, 'minHeight', array() ), $babl_mh_unit, 0, 4000 ) ) {
	$babl_classes[] = 'has-min-height';
}
babl_layout_box_vars( $babl_vars, '--bx-p', babl_attr( $babl_a, 'padding', array() ), babl_attr( $babl_a, 'paddingUnit', 'px' ) );
foreach ( babl_layout_box_vars( $babl_vars, '--bx-m', babl_attr( $babl_a, 'margin', array() ), babl_attr( $babl_a, 'marginUnit', 'px' ) ) as $babl_side ) {
	$babl_classes[] = 'has-m-' . $babl_side;
}

$babl_overlay = babl_layout_decor( $babl_a, '--bx', $babl_vars, $babl_classes );
?>
<<?php echo esc_html( $babl_tag ); ?> <?php echo wp_kses_data( babl_wrapper( array_unique( $babl_classes ), $babl_vars ) ); ?>>
	<?php if ( $babl_overlay ) : ?>
		<span class="babl-con__overlay" aria-hidden="true"></span>
	<?php endif; ?>
	<div class="babl-con__inner">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
</<?php echo esc_html( $babl_tag ); ?>>
