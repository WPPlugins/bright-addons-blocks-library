<?php

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_list    = babl_attr( $babl_a, 'images', array() );
$babl_list    = is_array( $babl_list ) ? array_slice( $babl_list, 0, 60 ) : array();
$babl_size    = babl_choice( babl_attr( $babl_a, 'imageSize', 'large' ), array( 'medium_large', 'large', 'full' ), 'large' );
$babl_source  = babl_choice( babl_attr( $babl_a, 'captionSource', 'caption' ), array( 'none', 'caption', 'title', 'alt' ), 'caption' );
$babl_link_to = babl_choice( babl_attr( $babl_a, 'linkTo', 'none' ), array( 'none', 'file', 'attachment' ), 'none' );
$babl_effect  = babl_attr( $babl_a, 'motion', 'zoom-in' );
$babl_preview = defined( 'REST_REQUEST' ) && REST_REQUEST;

$babl_items = array();
foreach ( $babl_list as $babl_image ) {
	if ( ! is_array( $babl_image ) ) {
		continue;
	}
	$babl_id  = isset( $babl_image['id'] ) ? absint( $babl_image['id'] ) : 0;
	$babl_url = isset( $babl_image['url'] ) ? (string) $babl_image['url'] : '';
	if ( $babl_id && ! wp_attachment_is_image( $babl_id ) ) {
		continue;
	}
	if ( ! $babl_id && '' === $babl_url ) {
		continue;
	}
	$babl_alt = $babl_id ? (string) get_post_meta( $babl_id, '_wp_attachment_image_alt', true ) : (string) babl_attr( $babl_image, 'alt' );
	$babl_cap = '';
	if ( 'caption' === $babl_source ) {
		$babl_cap = $babl_id ? (string) wp_get_attachment_caption( $babl_id ) : (string) babl_attr( $babl_image, 'caption' );
	} elseif ( 'title' === $babl_source && $babl_id ) {
		$babl_cap = (string) get_the_title( $babl_id );
	} elseif ( 'alt' === $babl_source ) {
		$babl_cap = $babl_alt;
	}
	$babl_items[] = array(
		'id'      => $babl_id,
		'url'     => $babl_id ? (string) wp_get_attachment_image_url( $babl_id, 'full' ) : $babl_url,
		'alt'     => $babl_alt,
		'caption' => trim( wp_strip_all_tags( $babl_cap ) ),
	);
}

$babl_count = count( $babl_items );
if ( ! $babl_count && ! $babl_preview ) {
	return;
}
$babl_vars = array_merge(
	babl_slider_vars( $babl_a ),
	babl_color_vars(
		$babl_a,
		array(
			'--babl-is-cap-bg'     => 'captionBg',
			'--babl-is-cap'        => 'captionColor',
			'--babl-sl-arrow-bg'   => 'arrowBg',
			'--babl-sl-arrow'      => 'arrowColor',
			'--babl-sl-dot-active' => 'dotColor',
		)
	)
);

$babl_vars['--babl-is-ratio']  = babl_choice( babl_attr( $babl_a, 'ratio', '16/9' ), array( '16/9', '21/9', '3/2', '4/3', '1/1', '3/4' ), '16/9' );
$babl_vars['--babl-is-radius'] = min( 40, absint( babl_attr( $babl_a, 'radius', 16 ) ) ) . 'px';
$babl_vars['--babl-sl-motion'] = ( max( 2000, min( 20000, absint( babl_attr( $babl_a, 'interval', 5000 ) ) ) ) + 2000 ) . 'ms';

$babl_classes = array(
	'babl-islider',
	'babl-slider',
	'babl-slider--' . ( 'slide' === babl_attr( $babl_a, 'transition', 'fade' ) ? 'slide' : 'fade' ),
	'babl-islider--cap-' . ( 'below' === babl_attr( $babl_a, 'captionStyle', 'overlay' ) ? 'below' : 'overlay' ),
);
if ( ! $babl_count ) {
	$babl_classes[] = 'is-placeholder';
}
$babl_extra = array_merge( babl_slider_attrs( $babl_a, max( 1, $babl_count ) ), array( 'aria-label' => __( 'Image slider', 'bright-addons-blocks-library' ) ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<div class="babl-slider__viewport">
		<div class="babl-slider__track">
			<?php if ( ! $babl_count ) : ?>
				<div class="babl-slider__slide is-active">
					<div class="babl-islider__frame babl-islider__ph"><?php babl_the_icon( 'images' ); ?><span><?php esc_html_e( 'Choose images in the block settings (Images).', 'bright-addons-blocks-library' ); ?></span></div>
				</div>
			<?php endif; ?>
			<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
				<?php
				$babl_motion = babl_slider_effect( $babl_effect, $babl_i );
				$babl_img    = $babl_item['id']
					? wp_get_attachment_image(
						$babl_item['id'],
						$babl_size,
						false,
						array(
							'class'    => 'babl-slider__media babl-motion--' . $babl_motion,
							'alt'      => $babl_item['alt'],
							'loading'  => 0 === $babl_i ? 'eager' : 'lazy',
							'decoding' => 'async',
						)
					)
					: '<img class="babl-slider__media babl-motion--' . esc_attr( $babl_motion ) . '" src="' . esc_url( $babl_item['url'] ) . '" alt="' . esc_attr( $babl_item['alt'] ) . '" decoding="async">';
				$babl_href   = '';
				if ( 'file' === $babl_link_to ) {
					$babl_href = $babl_item['url'];
				} elseif ( 'attachment' === $babl_link_to && $babl_item['id'] ) {
					$babl_href = (string) get_attachment_link( $babl_item['id'] );
				}
				?>
				<figure class="babl-slider__slide babl-islider__slide<?php echo 0 === $babl_i ? ' is-active' : ''; ?>" role="group" aria-roledescription="<?php esc_attr_e( 'slide', 'bright-addons-blocks-library' ); ?>" aria-label="<?php echo esc_attr( babl_slider_slide_label( $babl_i, $babl_count ) ); ?>"<?php echo 0 === $babl_i ? '' : ' aria-hidden="true" inert'; ?>>
					<?php if ( '' !== $babl_href ) : ?>
						<a class="babl-islider__frame" href="<?php echo esc_url( $babl_href ); ?>">
					<?php else : ?>
						<div class="babl-islider__frame">
					<?php endif; ?>
						<?php echo wp_kses_post( $babl_img ); ?>
					<?php if ( '' !== $babl_href ) : ?>
						</a>
					<?php else : ?>
						</div>
					<?php endif; ?>
					<?php if ( '' !== $babl_item['caption'] ) : ?>
						<figcaption class="babl-islider__caption"><?php echo esc_html( $babl_item['caption'] ); ?></figcaption>
					<?php endif; ?>
				</figure>
			<?php endforeach; ?>
		</div>
	</div>
	<?php echo babl_slider_nav( $babl_a, $babl_count ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
</div>
