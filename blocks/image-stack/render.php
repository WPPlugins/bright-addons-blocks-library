<?php
/**
 * Image Stack – front-end markup. Layers are placed with percentages inside
 * an area of a fixed shape. Image layers without an image show a soft
 * gradient, so a freshly inserted block already looks finished.
 * view.js only runs the entrance animation; floating is pure CSS.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layers = babl_attr( $babl_a, 'layers', array() );
$babl_layers = is_array( $babl_layers ) ? array_slice( $babl_layers, 0, 8 ) : array();
if ( empty( $babl_layers ) ) {
	if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
		echo '<p class="babl-is__note">' . esc_html__( 'Add a layer in the block settings.', 'bright-addons-blocks-library' ) . '</p>';
	}
	return;
}

$babl_clamp = function ( $source, $key, $default, $min, $max ) {
	$value = babl_attr( is_array( $source ) ? $source : array(), $key, $default );
	return is_numeric( $value ) ? max( $min, min( $max, (float) $value ) ) : $default;
};

$babl_entrance = babl_choice( babl_attr( $babl_a, 'entrance', 'rise' ), array( 'none', 'rise', 'fade', 'scale' ), 'rise' );
$babl_vars     = babl_color_vars(
	$babl_a,
	array(
		'--babl-is-card-bg'   => 'cardBg',
		'--babl-is-card-text' => 'cardText',
		'--babl-accent'       => 'accent',
	)
);

$babl_vars['--babl-is-ratio']  = babl_choice( babl_attr( $babl_a, 'boxRatio', '1/1' ), array( '1/1', '5/4', '4/3', '4/5', '16/9' ), '1/1' );
$babl_vars['--babl-is-max']    = (int) $babl_clamp( $babl_a, 'maxWidth', 520, 200, 1200 ) . 'px';
$babl_vars['--babl-is-speed']  = $babl_clamp( $babl_a, 'floatSpeed', 6, 2, 16 ) . 's';
$babl_vars['--babl-is-dist']   = (int) $babl_clamp( $babl_a, 'floatDistance', 12, 2, 40 ) . 'px';
$babl_vars['--babl-is-radius'] = (int) $babl_clamp( $babl_a, 'imageRadius', 18, 0, 60 ) . 'px';

$babl_classes = array(
	'babl-is',
	'babl-is--' . babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' ),
	'babl-is--enter-' . $babl_entrance,
	'babl-is--hover-' . babl_choice( babl_attr( $babl_a, 'hover', 'lift' ), array( 'none', 'lift', 'flat' ), 'lift' ),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<div class="babl-is__area">
		<?php
		foreach ( $babl_layers as $babl_i => $babl_layer ) :
			if ( ! is_array( $babl_layer ) ) {
				continue;
			}
			$babl_type  = 'card' === babl_attr( $babl_layer, 'type', 'image' ) ? 'card' : 'image';
			$babl_float = babl_choice( babl_attr( $babl_layer, 'float', 'none' ), array( 'none', 'up', 'side', 'swing' ), 'none' );
			$babl_title = (string) babl_attr( $babl_layer, 'title' );
			$babl_z     = (int) $babl_clamp( $babl_layer, 'z', 0, 0, 20 );
			$babl_style = babl_vars(
				array(
					'--babl-is-i'     => (string) $babl_i,
					'left'            => $babl_clamp( $babl_layer, 'x', 0, 0, 95 ) . '%',
					'top'             => $babl_clamp( $babl_layer, 'y', 0, 0, 95 ) . '%',
					'width'           => $babl_clamp( $babl_layer, 'w', 55, 10, 100 ) . '%',
					'--babl-is-r'     => $babl_clamp( $babl_layer, 'rotate', 0, -30, 30 ) . 'deg',
					'--babl-is-delay' => '-' . $babl_clamp( $babl_layer, 'floatDelay', 0, 0, 10 ) . 's',
					'z-index'         => $babl_z ? (string) $babl_z : '',
				)
			);
			$babl_class = 'babl-is__layer babl-is__layer--' . $babl_type . ' babl-is__layer--float-' . $babl_float;
			?>
			<div class="<?php echo esc_attr( $babl_class ); ?>" style="<?php echo esc_attr( $babl_style ); ?>">
				<div class="babl-is__float">
					<?php if ( 'card' === $babl_type ) : ?>
						<?php
						$babl_icon = (string) babl_attr( $babl_layer, 'icon' );
						$babl_text = (string) babl_attr( $babl_layer, 'text' );
						?>
						<div class="babl-is__card">
							<?php if ( '' !== $babl_icon && '' !== babl_icon( $babl_icon ) ) : ?>
								<span class="babl-is__card-icon"><?php babl_the_icon( $babl_icon ); ?></span>
							<?php endif; ?>
							<span class="babl-is__card-body">
								<?php if ( '' !== $babl_title ) : ?>
									<span class="babl-is__card-title"><?php echo esc_html( $babl_title ); ?></span>
								<?php endif; ?>
								<?php if ( '' !== $babl_text ) : ?>
									<span class="babl-is__card-text"><?php echo esc_html( $babl_text ); ?></span>
								<?php endif; ?>
							</span>
						</div>
					<?php else : ?>
						<?php
						$babl_ratio = babl_choice( babl_attr( $babl_layer, 'ratio', '4/5' ), array( 'auto', '1/1', '4/5', '3/4', '4/3', '16/9' ), '4/5' );
						$babl_img   = babl_image( babl_attr( $babl_layer, 'image', array() ), 'large', 'babl-is__img', $babl_title );
						$babl_shape = 'auto' === $babl_ratio ? ( $babl_img ? '' : '4/5' ) : $babl_ratio;
						?>
						<div class="babl-is__media babl-is__media--<?php echo esc_attr( (string) ( $babl_i % 4 ) ); ?>"<?php echo '' !== $babl_shape ? ' style="' . esc_attr( 'aspect-ratio:' . $babl_shape ) . '"' : ''; ?>>
							<?php if ( $babl_img ) : ?>
								<?php echo wp_kses_post( $babl_img ); ?>
							<?php else : ?>
								<span class="babl-is__ph" aria-hidden="true"><?php babl_the_icon( 'image' ); ?></span>
							<?php endif; ?>
						</div>
					<?php endif; ?>
				</div>
			</div>
		<?php endforeach; ?>
	</div>
</div>
