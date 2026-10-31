<?php
/**
 * Logo Carousel – an endless CSS marquee (no JavaScript). The list is printed
 * twice for a seamless loop; the copy is hidden from screen readers.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_logos = is_array( babl_attr( $babl_a, 'logos', array() ) ) ? babl_attr( $babl_a, 'logos', array() ) : array();
$babl_vars  = array(
	'--babl-speed'  => max( 4, min( 300, absint( babl_attr( $babl_a, 'speed', 30 ) ) ) ) . 's',
	'--babl-logo-h' => max( 12, min( 200, absint( babl_attr( $babl_a, 'logoHeight', 40 ) ) ) ) . 'px',
	'--babl-gap'    => max( 0, min( 300, absint( babl_attr( $babl_a, 'gap', 64 ) ) ) ) . 'px',
);
$babl_classes = array( 'babl-logos' );
foreach ( array( 'grayscale' => 'is-gray', 'pauseOnHover' => 'is-pausable', 'fadeEdges' => 'has-fade', 'reverse' => 'is-reverse' ) as $babl_key => $babl_class ) {
	if ( babl_attr( $babl_a, $babl_key, 'reverse' !== $babl_key ) ) {
		$babl_classes[] = $babl_class;
	}
}
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<div class="babl-logos__track">
		<?php for ( $babl_copy = 0; $babl_copy < 2; $babl_copy++ ) : ?>
			<ul class="babl-logos__list"<?php echo $babl_copy ? ' aria-hidden="true"' : ''; ?>>
				<?php foreach ( $babl_logos as $babl_logo ) : ?>
					<?php
					$babl_name = (string) babl_attr( $babl_logo, 'name' );
					$babl_url  = (string) babl_attr( $babl_logo, 'url' );
					$babl_img  = babl_image( babl_attr( $babl_logo, 'image', array() ), 'medium', 'babl-logos__img', $babl_name );
					$babl_body = $babl_img ? $babl_img : '<span class="babl-logos__name">' . esc_html( $babl_name ) . '</span>';
					?>
					<li class="babl-logos__item">
						<?php if ( $babl_url ) : ?>
							<a href="<?php echo esc_url( $babl_url ); ?>"<?php echo $babl_copy ? ' tabindex="-1"' : ''; ?>><?php echo wp_kses_post( $babl_body ); ?></a>
						<?php else : ?>
							<?php echo wp_kses_post( $babl_body ); ?>
						<?php endif; ?>
					</li>
				<?php endforeach; ?>
			</ul>
		<?php endfor; ?>
	</div>
</div>
