<?php
/**
 * Stat Card – front-end markup with an inline SVG sparkline.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_trend = babl_choice( babl_attr( $babl_a, 'trend', 'up' ), array( 'up', 'down', 'flat' ), 'up' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent' => 'accent',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_points = array();
foreach ( explode( ',', (string) babl_attr( $babl_a, 'sparkline' ) ) as $babl_v ) {
	if ( is_numeric( trim( $babl_v ) ) ) {
		$babl_points[] = (float) trim( $babl_v );
	}
}
$babl_line = '';
$babl_area = '';
if ( count( $babl_points ) > 1 ) {
	$babl_min   = min( $babl_points );
	$babl_range = max( $babl_points ) - $babl_min;
	$babl_range = $babl_range > 0 ? $babl_range : 1;
	$babl_xy    = array();
	foreach ( $babl_points as $babl_i => $babl_p ) {
		$babl_x    = round( $babl_i / ( count( $babl_points ) - 1 ) * 200, 2 );
		$babl_y    = round( 52 - ( $babl_p - $babl_min ) / $babl_range * 44, 2 );
		$babl_xy[] = $babl_x . ',' . $babl_y;
	}
	$babl_line = implode( ' ', $babl_xy );
	$babl_area = '0,60 ' . $babl_line . ' 200,60';
}
$babl_trend_icon = array(
	'up'   => 'trending-up',
	'down' => 'trending-down',
	'flat' => 'arrow-right',
);
$babl_change = (string) babl_attr( $babl_a, 'change' );
$babl_grad   = wp_unique_id( 'babl-spark-' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-stat', 'babl-stat--' . $babl_trend ), $babl_vars ) ); ?>>
	<div class="babl-stat__head">
		<p class="babl-stat__label"><?php echo esc_html( babl_attr( $babl_a, 'label' ) ); ?></p>
		<?php if ( babl_attr( $babl_a, 'icon' ) ) : ?>
			<span class="babl-stat__icon"><?php babl_the_icon( babl_attr( $babl_a, 'icon' ) ); ?></span>
		<?php endif; ?>
	</div>
	<p class="babl-stat__value"><?php echo esc_html( babl_attr( $babl_a, 'value' ) ); ?></p>
	<p class="babl-stat__meta">
		<?php if ( '' !== $babl_change ) : ?>
			<span class="babl-stat__change"><?php babl_the_icon( $babl_trend_icon[ $babl_trend ] ); ?><?php echo esc_html( $babl_change ); ?></span>
		<?php endif; ?>
		<span class="babl-stat__period"><?php echo esc_html( babl_attr( $babl_a, 'period' ) ); ?></span>
	</p>
	<?php if ( $babl_line ) : ?>
		<svg class="babl-stat__chart" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
			<defs>
				<linearGradient id="<?php echo esc_attr( $babl_grad ); ?>" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stop-color="currentColor" stop-opacity="0.22"/>
					<stop offset="1" stop-color="currentColor" stop-opacity="0"/>
				</linearGradient>
			</defs>
			<polygon points="<?php echo esc_attr( $babl_area ); ?>" fill="url(#<?php echo esc_attr( $babl_grad ); ?>)"/>
			<polyline points="<?php echo esc_attr( $babl_line ); ?>" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
		</svg>
	<?php endif; ?>
</div>
