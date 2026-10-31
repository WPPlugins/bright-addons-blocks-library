<?php
/**
 * Feature List – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_items = is_array( babl_attr( $babl_a, 'items', array() ) ) ? babl_attr( $babl_a, 'items', array() ) : array();
$babl_shape = babl_choice( babl_attr( $babl_a, 'iconShape', 'circle' ), array( 'circle', 'square' ), 'circle' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-icon'    => 'iconColor',
		'--babl-icon-bg' => 'iconBg',
		'--babl-title'   => 'titleColor',
		'--babl-body'    => 'bodyColor',
	)
);
$babl_vars['--babl-icon-size'] = max( 24, min( 120, absint( babl_attr( $babl_a, 'iconSize', 48 ) ) ) ) . 'px';
$babl_classes                  = array( 'babl-features', 'babl-features--' . $babl_shape );
if ( babl_attr( $babl_a, 'connector', true ) ) {
	$babl_classes[] = 'has-connector';
}
?>
<ul <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_item ) : ?>
		<li class="babl-features__item">
			<span class="babl-features__icon"><?php babl_the_icon( babl_attr( $babl_item, 'icon', 'check' ) ); ?></span>
			<div class="babl-features__body">
				<h3 class="babl-features__title"><?php echo esc_html( babl_attr( $babl_item, 'title' ) ); ?></h3>
				<p class="babl-features__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_item, 'text' ) ) ); ?></p>
			</div>
		</li>
	<?php endforeach; ?>
</ul>
