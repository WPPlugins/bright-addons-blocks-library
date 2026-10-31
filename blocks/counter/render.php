<?php
/**
 * Counter – front-end markup. The final number is printed so it is correct
 * without JavaScript; view.js animates it from the start number.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_start = (float) babl_attr( $babl_a, 'start', 0 );
$babl_end   = (float) babl_attr( $babl_a, 'end', 0 );
$babl_dec   = max( strlen( substr( strrchr( (string) $babl_end, '.' ), 1 ) ), 0 );
$babl_sep   = (bool) babl_attr( $babl_a, 'thousands', true );
$babl_align = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_label = (string) babl_attr( $babl_a, 'label' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-number' => 'numberColor',
		'--babl-label'  => 'labelColor',
		'--babl-icon'   => 'iconColor',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_vars['--babl-number-size'] = absint( babl_attr( $babl_a, 'numberSize', 52 ) ) . 'px';
$babl_classes                    = array( 'babl-counter', 'babl-counter--' . $babl_align );
if ( babl_attr( $babl_a, 'boxed', false ) ) {
	$babl_classes[] = 'is-boxed';
}
$babl_shown = number_format( $babl_end, $babl_dec, '.', $babl_sep ? ',' : '' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( babl_attr( $babl_a, 'icon' ) ) : ?>
		<span class="babl-counter__icon"><?php babl_the_icon( babl_attr( $babl_a, 'icon' ) ); ?></span>
	<?php endif; ?>
	<p class="babl-counter__number">
		<span class="babl-counter__prefix"><?php echo esc_html( babl_attr( $babl_a, 'prefix' ) ); ?></span><span class="babl-counter__value" data-start="<?php echo esc_attr( $babl_start ); ?>" data-end="<?php echo esc_attr( $babl_end ); ?>" data-decimals="<?php echo esc_attr( $babl_dec ); ?>" data-separator="<?php echo $babl_sep ? ',' : ''; ?>" data-duration="<?php echo esc_attr( absint( babl_attr( $babl_a, 'duration', 2000 ) ) ); ?>"><?php echo esc_html( $babl_shown ); ?></span><span class="babl-counter__suffix"><?php echo esc_html( babl_attr( $babl_a, 'suffix' ) ); ?></span>
	</p>
	<?php if ( '' !== $babl_label ) : ?>
		<p class="babl-counter__label"><?php echo esc_html( $babl_label ); ?></p>
	<?php endif; ?>
</div>
