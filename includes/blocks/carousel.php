<?php

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'babl_carousel_register', 5 );

function babl_carousel_register() {
	wp_register_style( 'babl-carousel', BABL_URL . 'assets/css/carousel.css', array( 'babl-common' ), BABL_VERSION );
	wp_register_script(
		'babl-carousel',
		BABL_URL . 'assets/js/carousel.js',
		array(),
		BABL_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}

function babl_carousel_attrs( $a, $per_default = 3 ) {
	return array(
		'data-babl-carousel' => '1',
		'data-autoplay'      => babl_attr( $a, 'autoplay', false ) ? 'true' : 'false',
		'data-interval'      => (string) max( 2000, min( 15000, absint( babl_attr( $a, 'interval', 5000 ) ) ) ),
		'data-loop'          => babl_attr( $a, 'loop', true ) ? 'true' : 'false',
	);
}

function babl_carousel_vars( $a, $per_default = 3 ) {
	$per = max( 1, min( 6, absint( babl_attr( $a, 'perView', $per_default ) ) ) );
	return array(
		'--babl-car-per'   => $per,
		'--babl-car-per-t' => min( $per, max( 1, absint( babl_attr( $a, 'perViewTablet', min( 2, $per ) ) ) ) ),
		'--babl-car-per-m' => max( 1, min( 2, absint( babl_attr( $a, 'perViewMobile', 1 ) ) ) ),
		'--babl-car-gap'   => min( 60, absint( babl_attr( $a, 'gap', 24 ) ) ) . 'px',
	);
}

function babl_carousel_nav( $a, $label_prev, $label_next ) {
	$arrows = babl_attr( $a, 'showArrows', true );
	$dots   = babl_attr( $a, 'showDots', true );
	if ( ! $arrows && ! $dots ) {
		return '';
	}
	ob_start();
	?>
	<div class="babl-car__nav">
		<?php if ( $arrows ) : ?>
			<button type="button" class="babl-car__arrow babl-car__prev" aria-label="<?php echo esc_attr( $label_prev ); ?>"><?php babl_the_icon( 'chevron-left' ); ?></button>
		<?php endif; ?>
		<?php if ( $dots ) : ?>
			<div class="babl-car__dots"></div>
		<?php endif; ?>
		<?php if ( $arrows ) : ?>
			<button type="button" class="babl-car__arrow babl-car__next" aria-label="<?php echo esc_attr( $label_next ); ?>"><?php babl_the_icon( 'chevron-right' ); ?></button>
		<?php endif; ?>
	</div>
	<?php
	return ob_get_clean();
}
