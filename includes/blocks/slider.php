<?php

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'babl_slider_register', 5 );

function babl_slider_register() {
	wp_register_style( 'babl-slider', BABL_URL . 'assets/css/slider.css', array( 'babl-common' ), BABL_VERSION );
	wp_register_script(
		'babl-slider',
		BABL_URL . 'assets/js/slider.js',
		array(),
		BABL_VERSION,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}

function babl_slider_effects() {
	return array( 'none', 'zoom-in', 'zoom-out', 'pan-left', 'pan-right', 'pan-up', 'pan-down', 'random' );
}

function babl_slider_effect( $effect, $index ) {
	$effect = babl_choice( $effect, babl_slider_effects(), 'none' );
	if ( 'random' === $effect ) {
		$list   = array( 'zoom-in', 'pan-left', 'zoom-out', 'pan-right', 'pan-up', 'pan-down' );
		$effect = $list[ $index % count( $list ) ];
	}
	return $effect;
}

function babl_slider_attrs( $a, $count ) {
	return array(
		'data-babl-slider'     => '1',
		'data-autoplay'        => babl_attr( $a, 'autoplay', true ) && $count > 1 ? 'true' : 'false',
		'data-interval'        => (string) max( 2000, min( 20000, absint( babl_attr( $a, 'interval', 6000 ) ) ) ),
		'data-loop'            => babl_attr( $a, 'loop', true ) ? 'true' : 'false',
		'data-pause'           => babl_attr( $a, 'pauseOnHover', true ) ? 'true' : 'false',
		'role'                 => 'region',
		'aria-roledescription' => __( 'carousel', 'bright-addons-blocks-library' ),
	);
}

function babl_slider_vars( $a ) {
	return array(
		'--babl-sl-speed'    => max( 200, min( 3000, absint( babl_attr( $a, 'speed', 800 ) ) ) ) . 'ms',
		'--babl-sl-interval' => max( 2000, min( 20000, absint( babl_attr( $a, 'interval', 6000 ) ) ) ) . 'ms',
	);
}

function babl_slider_nav( $a, $count ) {
	if ( $count < 2 ) {
		return '';
	}
	ob_start();
	if ( babl_attr( $a, 'showArrows', true ) ) :
		?>
		<button type="button" class="babl-slider__arrow babl-slider__prev" aria-label="<?php esc_attr_e( 'Previous slide', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-left' ); ?></button>
		<button type="button" class="babl-slider__arrow babl-slider__next" aria-label="<?php esc_attr_e( 'Next slide', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-right' ); ?></button>
		<?php
	endif;
	if ( babl_attr( $a, 'showDots', true ) ) :
		?>
		<div class="babl-slider__dots">
			<?php for ( $i = 0; $i < $count; $i++ ) : ?>
				<button type="button" class="babl-slider__dot" aria-label="<?php echo esc_attr( sprintf( /* translators: %d: slide number. */ __( 'Go to slide %d', 'bright-addons-blocks-library' ), $i + 1 ) ); ?>"<?php echo 0 === $i ? ' aria-current="true"' : ''; ?>></button>
			<?php endfor; ?>
		</div>
		<?php
	endif;
	return ob_get_clean();
}

function babl_slider_slide_label( $index, $count ) {
	return sprintf( /* translators: 1: slide number, 2: number of slides. */ __( '%1$d of %2$d', 'bright-addons-blocks-library' ), $index + 1, $count );
}
