<?php

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_items   = array_values( array_filter( (array) babl_attr( $babl_a, 'items', array() ), 'is_array' ) );
$babl_variant = babl_choice( babl_attr( $babl_a, 'variant', 'switch' ), array( 'switch', 'pills', 'buttons', 'underline' ), 'switch' );
if ( 'switch' === $babl_variant ) {
	$babl_items = array_slice( $babl_items, 0, 2 );
}
if ( ! $babl_items ) {
	return;
}
$babl_id   = wp_unique_id( 'babl-sw-' );
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-sw-active'      => 'activeBg',
		'--babl-sw-active-text' => 'activeText',
		'--babl-sw-track'       => 'trackBg',
		'--babl-sw-label'       => 'labelColor',
		'--babl-sw-badge'       => 'badgeBg',
	)
);

$babl_vars['--babl-sw-gap'] = min( 80, absint( babl_attr( $babl_a, 'gap', 32 ) ) ) . 'px';

$babl_classes = array(
	'babl-sw',
	'babl-sw--' . $babl_variant,
	'babl-sw--align-' . babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' ),
	'babl-sw--fx-' . babl_choice( babl_attr( $babl_a, 'animation', 'fade' ), array( 'fade', 'slide', 'none' ), 'fade' ),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<div class="babl-sw__bar">
		<div class="babl-sw__tabs" role="tablist">
			<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
				<?php if ( 'switch' === $babl_variant && 1 === $babl_i ) : ?>
					<span class="babl-sw__toggle" aria-hidden="true"><span class="babl-sw__knob"></span></span>
				<?php endif; ?>
				<button type="button" class="babl-sw__tab" role="tab" id="<?php echo esc_attr( $babl_id . '-tab-' . $babl_i ); ?>" aria-controls="<?php echo esc_attr( $babl_id . '-panel-' . $babl_i ); ?>" aria-selected="<?php echo 0 === $babl_i ? 'true' : 'false'; ?>" tabindex="<?php echo 0 === $babl_i ? '0' : '-1'; ?>">
					<span class="babl-sw__label"><?php echo esc_html( babl_attr( $babl_item, 'label', '' ) ); ?></span>
					<?php if ( '' !== trim( (string) babl_attr( $babl_item, 'badge', '' ) ) ) : ?>
						<span class="babl-sw__badge"><?php echo esc_html( babl_attr( $babl_item, 'badge', '' ) ); ?></span>
					<?php endif; ?>
				</button>
			<?php endforeach; ?>
		</div>
	</div>
	<div class="babl-sw__panels">
		<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
			<div class="babl-sw__panel" role="tabpanel" id="<?php echo esc_attr( $babl_id . '-panel-' . $babl_i ); ?>" aria-labelledby="<?php echo esc_attr( $babl_id . '-tab-' . $babl_i ); ?>"<?php echo 0 === $babl_i ? '' : ' hidden'; ?>>
				<?php
				if ( 'pattern' === babl_attr( $babl_item, 'source', 'text' ) ) {
					$babl_html = babl_switcher_pattern_html( babl_attr( $babl_item, 'pattern', '' ) );
					if ( '' === $babl_html && defined( 'REST_REQUEST' ) && REST_REQUEST ) {
						echo '<p class="babl-sw__empty">' . esc_html__( 'Choose a synced pattern for this content in the block settings.', 'bright-addons-blocks-library' ) . '</p>';
					}
					echo $babl_html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				} else {
					echo wp_kses_post( wpautop( (string) babl_attr( $babl_item, 'content', '' ) ) );
				}
				?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
