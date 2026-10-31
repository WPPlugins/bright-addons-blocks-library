<?php
/**
 * Progress Bars – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_items = is_array( babl_attr( $babl_a, 'items', array() ) ) ? babl_attr( $babl_a, 'items', array() ) : array();
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-bar'   => 'barColor',
		'--babl-bar-2' => 'barColor2',
		'--babl-track' => 'trackColor',
		'--babl-label' => 'labelColor',
	)
);
$babl_vars['--babl-bar-h'] = max( 2, min( 60, absint( babl_attr( $babl_a, 'height', 10 ) ) ) ) . 'px';
$babl_classes              = array( 'babl-progress' );
if ( babl_attr( $babl_a, 'useGradient', true ) ) {
	$babl_classes[] = 'is-gradient';
}
if ( babl_attr( $babl_a, 'striped', false ) ) {
	$babl_classes[] = 'is-striped';
}
$babl_show = (bool) babl_attr( $babl_a, 'showPercent', true );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_item ) : ?>
		<?php
		$babl_value = max( 0, min( 100, (float) babl_attr( $babl_item, 'value', 0 ) ) );
		$babl_label = (string) babl_attr( $babl_item, 'label' );
		?>
		<div class="babl-progress__item">
			<div class="babl-progress__head">
				<span class="babl-progress__label"><?php echo esc_html( $babl_label ); ?></span>
				<?php if ( $babl_show ) : ?>
					<span class="babl-progress__value"><?php echo esc_html( round( $babl_value ) . '%' ); ?></span>
				<?php endif; ?>
			</div>
			<div class="babl-progress__track" role="progressbar" aria-label="<?php echo esc_attr( $babl_label ); ?>" aria-valuemin="0" aria-valuemax="100" aria-valuenow="<?php echo esc_attr( round( $babl_value ) ); ?>">
				<span class="babl-progress__bar" style="<?php echo esc_attr( '--babl-value:' . $babl_value . '%' ); ?>"></span>
			</div>
		</div>
	<?php endforeach; ?>
</div>
