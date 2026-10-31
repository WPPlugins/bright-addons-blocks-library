<?php
/**
 * Coupon Code – front-end markup with a copy button.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a    = $attributes;
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent' => 'accent',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_code    = (string) babl_attr( $babl_a, 'code' );
$babl_expires = (string) babl_attr( $babl_a, 'expires' );
$babl_lt      = (string) babl_attr( $babl_a, 'linkText' );
$babl_lu      = (string) babl_attr( $babl_a, 'linkUrl' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-coupon' ), $babl_vars ) ); ?>>
	<div class="babl-coupon__info">
		<span class="babl-coupon__icon"><?php babl_the_icon( 'gift' ); ?></span>
		<div>
			<p class="babl-coupon__title"><?php echo esc_html( babl_attr( $babl_a, 'title' ) ); ?></p>
			<p class="babl-coupon__text"><?php echo esc_html( babl_attr( $babl_a, 'text' ) ); ?></p>
			<?php if ( '' !== $babl_expires ) : ?>
				<p class="babl-coupon__expires"><?php babl_the_icon( 'clock' ); ?> <?php echo esc_html( $babl_expires ); ?></p>
			<?php endif; ?>
		</div>
	</div>
	<div class="babl-coupon__action">
		<code class="babl-coupon__code"><?php echo esc_html( $babl_code ); ?></code>
		<button type="button" class="babl-btn babl-coupon__copy" data-code="<?php echo esc_attr( $babl_code ); ?>" data-copied="<?php echo esc_attr( babl_attr( $babl_a, 'copiedText' ) ); ?>"><?php babl_the_icon( 'copy' ); ?><span><?php echo esc_html( babl_attr( $babl_a, 'copyText' ) ); ?></span></button>
		<?php if ( '' !== $babl_lt && '' !== $babl_lu ) : ?>
			<a class="babl-coupon__link" href="<?php echo esc_url( $babl_lu ); ?>"><?php echo esc_html( $babl_lt ); ?> <?php babl_the_icon( 'arrow-up-right' ); ?></a>
		<?php endif; ?>
		<span class="babl-sr-only" aria-live="polite"></span>
	</div>
</div>
