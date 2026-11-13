<?php

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_slides = array_values( array_filter( (array) babl_attr( $babl_a, 'slides', array() ), 'is_array' ) );
$babl_count  = count( $babl_slides );
if ( ! $babl_count ) {
	return;
}
$babl_unit   = 'px' === babl_attr( $babl_a, 'heightUnit', 'vh' ) ? 'px' : 'vh';
$babl_height = max( 20, min( 'vh' === $babl_unit ? 100 : 1200, absint( babl_attr( $babl_a, 'height', 80 ) ) ) );
$babl_hm     = min( 1200, absint( babl_attr( $babl_a, 'heightMobile', 0 ) ) );
$babl_tag    = babl_tag( babl_attr( $babl_a, 'titleTag', 'h2' ), 'h2' );
$babl_tab    = (bool) babl_attr( $babl_a, 'newTab', false );
$babl_effect = babl_attr( $babl_a, 'motion', 'zoom-in' );
$babl_vars   = array_merge(
	babl_slider_vars( $babl_a ),
	babl_color_vars(
		$babl_a,
		array(
			'--babl-hero-title'    => 'titleColor',
			'--babl-hero-text'     => 'textColor',
			'--babl-hero-btn'      => 'btnBg',
			'--babl-hero-btn-text' => 'btnText',
			'--babl-hero-btn2'     => 'btn2Color',
			'--babl-sl-arrow-bg'   => 'arrowBg',
			'--babl-sl-arrow'      => 'arrowColor',
			'--babl-sl-dot-active' => 'dotColor',
		)
	)
);

$babl_vars['--babl-hero-h']      = $babl_height . $babl_unit;
$babl_vars['--babl-hero-h-m']    = $babl_hm ? $babl_hm . 'px' : $babl_height . $babl_unit;
$babl_vars['--babl-hero-w']      = max( 480, min( 1600, absint( babl_attr( $babl_a, 'contentWidth', 1200 ) ) ) ) . 'px';
$babl_vars['--babl-hero-size']   = max( 24, min( 96, absint( babl_attr( $babl_a, 'titleSize', 56 ) ) ) ) . 'px';
$babl_vars['--babl-sl-motion']   = ( max( 2000, min( 20000, absint( babl_attr( $babl_a, 'interval', 6000 ) ) ) ) + 2000 ) . 'ms';

$babl_classes = array(
	'babl-hero',
	'babl-slider',
	'babl-slider--' . ( 'slide' === babl_attr( $babl_a, 'transition', 'fade' ) ? 'slide' : 'fade' ),
	'babl-hero--anim-' . babl_choice( babl_attr( $babl_a, 'contentAnim', 'fade-up' ), array( 'fade-up', 'fade', 'zoom', 'slide-left', 'none' ), 'fade-up' ),
	babl_attr( $babl_a, 'videoOnMobile', true ) ? '' : 'babl-hero--no-video-m',
	babl_attr( $babl_a, 'showArrows', true ) && $babl_count > 1 ? 'has-arrows' : '',
);
$babl_extra   = array_merge( babl_slider_attrs( $babl_a, $babl_count ), array( 'aria-label' => __( 'Hero slider', 'bright-addons-blocks-library' ) ) );
$babl_ph      = array( 'linear-gradient(135deg, #6f4efb 0%, #f54d94 100%)', 'linear-gradient(135deg, #14122b 0%, #6f4efb 100%)', 'linear-gradient(135deg, #f54d94 0%, #ffd66b 100%)' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<div class="babl-slider__viewport">
		<div class="babl-slider__track">
			<?php foreach ( $babl_slides as $babl_i => $babl_s ) : ?>
				<?php
				$babl_img     = babl_attr( $babl_s, 'image', array() );
				$babl_img_id  = is_array( $babl_img ) && ! empty( $babl_img['id'] ) ? absint( $babl_img['id'] ) : 0;
				$babl_img_url = $babl_img_id ? (string) wp_get_attachment_image_url( $babl_img_id, 'full' ) : ( is_array( $babl_img ) && ! empty( $babl_img['url'] ) ? (string) $babl_img['url'] : '' );
				$babl_video   = babl_attr( $babl_s, 'video', array() );
				$babl_vid_url = 'video' === babl_attr( $babl_s, 'bgType', 'image' ) && is_array( $babl_video ) ? ( ! empty( $babl_video['id'] ) ? (string) wp_get_attachment_url( absint( $babl_video['id'] ) ) : ( ! empty( $babl_video['url'] ) ? (string) $babl_video['url'] : '' ) ) : '';
				$babl_motion  = babl_slider_effect( $babl_effect, $babl_i );
				$babl_ov      = babl_color( babl_attr( $babl_s, 'overlay', '#14122b' ) );
				$babl_ov_o    = min( 95, absint( babl_attr( $babl_s, 'overlayOpacity', 45 ) ) ) / 100;
				$babl_align   = babl_choice( babl_attr( $babl_s, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
				?>
				<div class="babl-slider__slide babl-hero__slide babl-hero__slide--<?php echo esc_attr( $babl_align ); ?><?php echo 0 === $babl_i ? ' is-active' : ''; ?>" role="group" aria-roledescription="<?php esc_attr_e( 'slide', 'bright-addons-blocks-library' ); ?>" aria-label="<?php echo esc_attr( babl_slider_slide_label( $babl_i, $babl_count ) ); ?>"<?php echo 0 === $babl_i ? '' : ' aria-hidden="true" inert'; ?>>
					<div class="babl-slider__bg" aria-hidden="true">
						<?php if ( '' !== $babl_vid_url ) : ?>
							<video class="babl-slider__media babl-slider__video" src="<?php echo esc_url( $babl_vid_url ); ?>"<?php echo '' !== $babl_img_url ? ' poster="' . esc_url( $babl_img_url ) . '"' : ''; ?> muted loop playsinline preload="<?php echo 0 === $babl_i ? 'auto' : 'metadata'; ?>"></video>
							<?php if ( '' !== $babl_img_url ) : ?>
								<img class="babl-slider__media babl-hero__poster" src="<?php echo esc_url( $babl_img_url ); ?>" alt="" loading="lazy" decoding="async">
							<?php endif; ?>
						<?php elseif ( '' !== $babl_img_url ) : ?>
							<?php
							$babl_img_html = $babl_img_id ? wp_get_attachment_image(
								$babl_img_id,
								'full',
								false,
								array(
									'class'         => 'babl-slider__media babl-motion--' . $babl_motion,
									'alt'           => '',
									'loading'       => 0 === $babl_i ? 'eager' : 'lazy',
									'fetchpriority' => 0 === $babl_i ? 'high' : 'auto',
									'decoding'      => 'async',
								)
							) : '<img class="babl-slider__media babl-motion--' . esc_attr( $babl_motion ) . '" src="' . esc_url( $babl_img_url ) . '" alt="" decoding="async">';
							echo wp_kses_post( $babl_img_html );
							?>
						<?php else : ?>
							<span class="babl-slider__media babl-hero__ph babl-motion--<?php echo esc_attr( $babl_motion ); ?>" style="background:<?php echo esc_attr( $babl_ph[ $babl_i % 3 ] ); ?>"></span>
						<?php endif; ?>
						<?php if ( $babl_ov && $babl_ov_o > 0 ) : ?>
							<span class="babl-hero__overlay" style="<?php echo esc_attr( 'background:' . $babl_ov . ';opacity:' . $babl_ov_o ); ?>"></span>
						<?php endif; ?>
					</div>
					<div class="babl-hero__content">
						<div class="babl-hero__inner">
							<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'preTitle', '' ) ) ) : ?>
								<p class="babl-hero__pre"><?php echo esc_html( babl_attr( $babl_s, 'preTitle', '' ) ); ?></p>
							<?php endif; ?>
							<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'title', '' ) ) ) : ?>
								<<?php echo esc_html( $babl_tag ); ?> class="babl-hero__title"><?php echo esc_html( babl_attr( $babl_s, 'title', '' ) ); ?></<?php echo esc_html( $babl_tag ); ?>>
							<?php endif; ?>
							<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'text', '' ) ) ) : ?>
								<p class="babl-hero__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_s, 'text', '' ) ) ); ?></p>
							<?php endif; ?>
							<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'btnText', '' ) ) || '' !== trim( (string) babl_attr( $babl_s, 'btn2Text', '' ) ) ) : ?>
								<div class="babl-hero__buttons">
									<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'btnText', '' ) ) ) : ?>
										<a class="babl-hero__btn" <?php babl_the_href( babl_attr( $babl_s, 'btnUrl', '#' ), $babl_tab ); ?>><?php echo esc_html( babl_attr( $babl_s, 'btnText', '' ) ); ?></a>
									<?php endif; ?>
									<?php if ( '' !== trim( (string) babl_attr( $babl_s, 'btn2Text', '' ) ) ) : ?>
										<a class="babl-hero__btn babl-hero__btn--ghost" <?php babl_the_href( babl_attr( $babl_s, 'btn2Url', '#' ), $babl_tab ); ?>><?php echo esc_html( babl_attr( $babl_s, 'btn2Text', '' ) ); ?></a>
									<?php endif; ?>
								</div>
							<?php endif; ?>
						</div>
					</div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
	<?php echo babl_slider_nav( $babl_a, $babl_count ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
