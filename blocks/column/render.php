<?php
/**
 * Column – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_vars    = array();
$babl_classes = array( 'babl-column' );

$babl_classes[] = 'babl-cvalign-' . babl_choice( babl_attr( $babl_a, 'vAlign', 'top' ), array( 'top', 'center', 'bottom', 'space-between' ), 'top' );
$babl_text      = babl_choice( babl_attr( $babl_a, 'contentAlign', '' ), array( '', 'left', 'center', 'right' ), '' );
if ( '' !== $babl_text ) {
	$babl_classes[] = 'has-text-' . $babl_text;
}

foreach ( babl_layout_responsive_vars( $babl_vars, '--bc-w', babl_attr( $babl_a, 'width', array() ), '', 1, 100 ) as $babl_device ) {
	$babl_classes[] = 'has-w-' . $babl_device;
}
babl_layout_box_vars( $babl_vars, '--bc-p', babl_attr( $babl_a, 'padding', array() ), babl_attr( $babl_a, 'paddingUnit', 'px' ) );

$babl_order = babl_attr( $babl_a, 'order', array() );
foreach ( array( 't', 'm' ) as $babl_device ) {
	$babl_num = babl_layout_num( babl_layout_dev( $babl_order, $babl_device ), -20, 20 );
	if ( '' !== $babl_num ) {
		$babl_vars[ '--bc-order-' . $babl_device ] = (string) (int) $babl_num;
		$babl_classes[]                            = 'has-order-' . $babl_device;
	}
}
if ( babl_attr( $babl_a, 'sticky', false ) ) {
	$babl_classes[]          = 'is-sticky';
	$babl_vars['--bc-stick'] = (int) babl_layout_num( babl_attr( $babl_a, 'stickyTop', 24 ), 0, 400 ) . 'px';
}

$babl_overlay = babl_layout_decor( $babl_a, '--bc', $babl_vars, $babl_classes );
?>
<div <?php echo wp_kses_data( babl_wrapper( array_unique( $babl_classes ), $babl_vars ) ); ?>>
	<?php if ( $babl_overlay ) : ?>
		<span class="babl-column__overlay" aria-hidden="true"></span>
	<?php endif; ?>
	<div class="babl-column__inner is-layout-flow">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered and escaped by their own render callbacks. ?>
	</div>
</div>
