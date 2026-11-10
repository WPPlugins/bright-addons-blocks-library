<?php

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_src     = babl_lottie_source( $babl_a );
$babl_trigger = babl_choice( babl_attr( $babl_a, 'trigger', 'view' ), array( 'load', 'view', 'hover', 'click', 'scroll' ), 'view' );
$babl_label   = trim( (string) babl_attr( $babl_a, 'label', '' ) );
$babl_link    = trim( (string) babl_attr( $babl_a, 'linkUrl', '' ) );
$babl_vars    = babl_color_vars( $babl_a, array( '--babl-lottie-bg' => 'bgColor' ) );

$babl_vars['--babl-lottie-w'] = max( 40, min( 1200, absint( babl_attr( $babl_a, 'width', 320 ) ) ) ) . 'px';

$babl_settings = array(
	'src'     => esc_url_raw( $babl_src ),
	'trigger' => $babl_trigger,
	'loop'    => (bool) babl_attr( $babl_a, 'loop', true ),
	'count'   => min( 20, absint( babl_attr( $babl_a, 'loopCount', 0 ) ) ),
	'speed'   => max( 0.25, min( 3, (float) babl_attr( $babl_a, 'speed', 1 ) ) ),
	'reverse' => (bool) babl_attr( $babl_a, 'reverse', false ),
);
$babl_classes  = array( 'babl-lottie', 'babl-lottie--' . babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' ) );
$babl_preview  = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_file     = babl_attr( $babl_a, 'file', array() );
$babl_name     = is_array( $babl_file ) && ! empty( $babl_file['name'] ) ? (string) $babl_file['name'] : wp_basename( (string) wp_parse_url( $babl_src, PHP_URL_PATH ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, array( 'data-settings' => wp_json_encode( $babl_settings ) ) ) ); ?>>
	<?php if ( '' !== $babl_link ) : ?>
		<a class="babl-lottie__box" href="<?php echo esc_url( $babl_link ); ?>"<?php echo babl_attr( $babl_a, 'newTab', false ) ? ' target="_blank" rel="noopener noreferrer"' : ''; ?><?php echo '' !== $babl_label ? ' aria-label="' . esc_attr( $babl_label ) . '"' : ''; ?>>
	<?php else : ?>
		<div class="babl-lottie__box"<?php echo '' !== $babl_label ? ' role="img" aria-label="' . esc_attr( $babl_label ) . '"' : ' aria-hidden="true"'; ?>>
	<?php endif; ?>
		<?php if ( $babl_preview ) : ?>
			<span class="babl-lottie__ph">
				<?php babl_the_icon( 'video' ); ?>
				<strong><?php esc_html_e( 'Lottie animation', 'bright-addons-blocks-library' ); ?></strong>
				<span><?php echo esc_html( $babl_name ); ?></span>
			</span>
		<?php endif; ?>
	<?php if ( '' !== $babl_link ) : ?>
		</a>
	<?php else : ?>
		</div>
	<?php endif; ?>
</div>
