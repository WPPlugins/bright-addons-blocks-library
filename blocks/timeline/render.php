<?php

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_items  = array_values( array_filter( (array) babl_attr( $babl_a, 'items', array() ), 'is_array' ) );
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'alternate' ), array( 'alternate', 'left', 'carousel' ), 'alternate' );
$babl_marker = babl_choice( babl_attr( $babl_a, 'marker', 'icon' ), array( 'icon', 'number', 'dot' ), 'icon' );
$babl_tag    = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
if ( ! $babl_items ) {
	return;
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-tl-line'        => 'lineColor',
		'--babl-tl-marker'      => 'markerBg',
		'--babl-tl-marker-icon' => 'markerColor',
		'--babl-tl-card'        => 'cardBg',
		'--babl-tl-date'        => 'dateColor',
	)
);
$babl_extra   = array();
$babl_classes = array( 'babl-tl', 'babl-tl--' . $babl_layout, 'babl-tl--marker-' . $babl_marker );
if ( 'carousel' === $babl_layout ) {
	$babl_vars  = array_merge( $babl_vars, babl_carousel_vars( $babl_a, 3 ) );
	$babl_extra = babl_carousel_attrs( $babl_a );
} elseif ( babl_attr( $babl_a, 'reveal', true ) && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
	$babl_classes[] = 'has-reveal';
}
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<ol class="babl-tl__list<?php echo 'carousel' === $babl_layout ? ' babl-car__track' : ''; ?>"<?php echo 'carousel' === $babl_layout ? ' tabindex="0" aria-label="' . esc_attr__( 'Timeline', 'bright-addons-blocks-library' ) . '"' : ''; ?>>
		<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
			<?php
			$babl_icon  = (string) babl_attr( $babl_item, 'icon', '' );
			$babl_image = babl_image( babl_attr( $babl_item, 'image', array() ), 'medium_large', 'babl-tl__img' );
			?>
			<li class="babl-tl__item">
				<span class="babl-tl__marker" aria-hidden="true">
					<?php if ( 'number' === $babl_marker ) : ?>
						<?php echo esc_html( (string) ( $babl_i + 1 ) ); ?>
					<?php elseif ( 'icon' === $babl_marker && '' !== $babl_icon ) : ?>
						<?php babl_the_icon( $babl_icon ); ?>
					<?php endif; ?>
				</span>
				<div class="babl-tl__card">
					<?php if ( $babl_image ) : ?>
						<div class="babl-tl__media"><?php echo wp_kses_post( $babl_image ); ?></div>
					<?php endif; ?>
					<?php if ( '' !== trim( (string) babl_attr( $babl_item, 'date', '' ) ) ) : ?>
						<span class="babl-tl__date"><?php echo esc_html( babl_attr( $babl_item, 'date', '' ) ); ?></span>
					<?php endif; ?>
					<<?php echo esc_html( $babl_tag ); ?> class="babl-tl__title"><?php echo esc_html( babl_attr( $babl_item, 'title', '' ) ); ?></<?php echo esc_html( $babl_tag ); ?>>
					<div class="babl-tl__text"><?php echo wp_kses_post( wpautop( (string) babl_attr( $babl_item, 'content', '' ) ) ); ?></div>
				</div>
			</li>
		<?php endforeach; ?>
	</ol>
	<?php
	if ( 'carousel' === $babl_layout ) {
		echo babl_carousel_nav( $babl_a, __( 'Earlier', 'bright-addons-blocks-library' ), __( 'Later', 'bright-addons-blocks-library' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	}
	?>
</div>
