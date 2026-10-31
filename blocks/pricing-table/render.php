<?php
/**
 * Pricing Table – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a        = $attributes;
$babl_features = is_array( babl_attr( $babl_a, 'features', array() ) ) ? babl_attr( $babl_a, 'features', array() ) : array();
$babl_align    = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_featured = (bool) babl_attr( $babl_a, 'featured', false );
$babl_vars     = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent' => 'accent',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_classes  = array( 'babl-price', 'babl-price--' . $babl_align );
if ( $babl_featured ) {
	$babl_classes[] = 'is-featured';
}
$babl_old   = (string) babl_attr( $babl_a, 'originalPrice' );
$babl_btn   = (string) babl_attr( $babl_a, 'buttonText' );
$babl_url   = (string) babl_attr( $babl_a, 'buttonUrl' );
$babl_badge = (string) babl_attr( $babl_a, 'badge' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( $babl_featured && '' !== $babl_badge ) : ?>
		<span class="babl-price__badge"><?php echo esc_html( $babl_badge ); ?></span>
	<?php endif; ?>
	<h3 class="babl-price__title"><?php echo esc_html( babl_attr( $babl_a, 'title' ) ); ?></h3>
	<p class="babl-price__desc"><?php echo esc_html( babl_attr( $babl_a, 'description' ) ); ?></p>
	<p class="babl-price__amount">
		<?php if ( '' !== $babl_old ) : ?>
			<del class="babl-price__old"><?php echo esc_html( babl_attr( $babl_a, 'currency' ) . $babl_old ); ?></del>
		<?php endif; ?>
		<span class="babl-price__currency"><?php echo esc_html( babl_attr( $babl_a, 'currency' ) ); ?></span><span class="babl-price__value"><?php echo esc_html( babl_attr( $babl_a, 'price' ) ); ?></span>
		<span class="babl-price__period"><?php echo esc_html( babl_attr( $babl_a, 'period' ) ); ?></span>
	</p>
	<ul class="babl-price__features">
		<?php foreach ( $babl_features as $babl_feature ) : ?>
			<?php $babl_in = (bool) babl_attr( $babl_feature, 'included', true ); ?>
			<li class="<?php echo $babl_in ? 'is-included' : 'is-excluded'; ?>">
				<?php babl_the_icon( $babl_in ? 'check' : 'x' ); ?>
				<span><?php echo esc_html( babl_attr( $babl_feature, 'text' ) ); ?></span>
				<?php if ( ! $babl_in ) : ?>
					<span class="babl-sr-only"><?php esc_html_e( '(not included)', 'bright-addons-blocks-library' ); ?></span>
				<?php endif; ?>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php if ( '' !== $babl_btn ) : ?>
		<a class="babl-btn babl-price__btn<?php echo $babl_featured ? '' : ' babl-btn--outline'; ?>" href="<?php echo esc_url( $babl_url ? $babl_url : '#' ); ?>"><?php echo esc_html( $babl_btn ); ?></a>
	<?php endif; ?>
</div>
