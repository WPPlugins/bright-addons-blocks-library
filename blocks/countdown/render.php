<?php
/**
 * Countdown Timer – front-end markup. The end time is converted from the site
 * time zone to a UTC timestamp; view.js updates the numbers every second.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_style = babl_choice( babl_attr( $babl_a, 'variant', 'boxed' ), array( 'boxed', 'plain', 'dark' ), 'boxed' );
$babl_align = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_date  = trim( (string) babl_attr( $babl_a, 'date' ) );
$babl_end   = 0;
if ( '' !== $babl_date ) {
	try {
		$babl_dt  = new DateTimeImmutable( $babl_date, wp_timezone() );
		$babl_end = $babl_dt->getTimestamp();
	} catch ( Exception $babl_e ) {
		$babl_end = 0;
	}
}
if ( ! $babl_end ) {
	$babl_end = time() + 7 * DAY_IN_SECONDS;
}
$babl_left  = max( 0, $babl_end - time() );
$babl_units = array(
	'days'    => array( 'showDays', 'labelDays', (int) floor( $babl_left / DAY_IN_SECONDS ) ),
	'hours'   => array( 'showHours', 'labelHours', (int) floor( ( $babl_left % DAY_IN_SECONDS ) / HOUR_IN_SECONDS ) ),
	'minutes' => array( 'showMinutes', 'labelMinutes', (int) floor( ( $babl_left % HOUR_IN_SECONDS ) / MINUTE_IN_SECONDS ) ),
	'seconds' => array( 'showSeconds', 'labelSeconds', (int) ( $babl_left % MINUTE_IN_SECONDS ) ),
);
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-box-bg' => 'boxBg',
		'--babl-number' => 'numberColor',
		'--babl-label'  => 'labelColor',
	)
);
$babl_extra = array( 'data-end' => (string) $babl_end );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-countdown', 'babl-countdown--' . $babl_style, 'babl-countdown--' . $babl_align ), $babl_vars, $babl_extra ) ); ?>>
	<div class="babl-countdown__units" role="timer"<?php echo $babl_left <= 0 ? ' hidden' : ''; ?>>
		<?php foreach ( $babl_units as $babl_key => $babl_unit ) : ?>
			<?php
			if ( ! babl_attr( $babl_a, $babl_unit[0], true ) ) {
				continue;
			}
			?>
			<span class="babl-countdown__unit">
				<span class="babl-countdown__num" data-unit="<?php echo esc_attr( $babl_key ); ?>"><?php echo esc_html( str_pad( (string) $babl_unit[2], 2, '0', STR_PAD_LEFT ) ); ?></span>
				<span class="babl-countdown__label"><?php echo esc_html( babl_attr( $babl_a, $babl_unit[1] ) ); ?></span>
			</span>
		<?php endforeach; ?>
	</div>
	<p class="babl-countdown__done"<?php echo $babl_left > 0 ? ' hidden' : ''; ?>><?php echo esc_html( babl_attr( $babl_a, 'expiredText' ) ); ?></p>
</div>
