<?php
/**
 * Dual Button – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_size   = babl_choice( babl_attr( $babl_a, 'size', 'md' ), array( 'sm', 'md', 'lg' ), 'md' );
$babl_second = babl_choice( babl_attr( $babl_a, 'secondaryStyle', 'outline' ), array( 'outline', 'soft', 'link' ), 'outline' );
$babl_newtab = (bool) babl_attr( $babl_a, 'newTab', false );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-btn1-bg'    => 'primaryColor',
		'--babl-btn1-color' => 'primaryText2',
		'--babl-btn2'       => 'secondaryColor',
	)
);
$babl_vars['--babl-btn-radius'] = absint( babl_attr( $babl_a, 'radius', 12 ) ) . 'px';
$babl_classes                   = array( 'babl-dualbtn', 'babl-dualbtn--' . $babl_align, 'babl-dualbtn--' . $babl_size, 'babl-dualbtn--second-' . $babl_second );
if ( babl_attr( $babl_a, 'stackMobile', true ) ) {
	$babl_classes[] = 'is-stack-mobile';
}
$babl_t1 = (string) babl_attr( $babl_a, 'primaryText' );
$babl_t2 = (string) babl_attr( $babl_a, 'secondaryText' );
$babl_u1 = (string) babl_attr( $babl_a, 'primaryUrl' );
$babl_u2 = (string) babl_attr( $babl_a, 'secondaryUrl' );
$babl_cn = (string) babl_attr( $babl_a, 'connector' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( '' !== $babl_t1 ) : ?>
		<a class="babl-btn babl-dualbtn__primary" <?php babl_the_href( $babl_u1 ? $babl_u1 : '#', $babl_newtab ); ?>><?php echo esc_html( $babl_t1 ); ?></a>
	<?php endif; ?>
	<?php if ( '' !== $babl_cn && '' !== $babl_t1 && '' !== $babl_t2 ) : ?>
		<span class="babl-dualbtn__connector"><?php echo esc_html( $babl_cn ); ?></span>
	<?php endif; ?>
	<?php if ( '' !== $babl_t2 ) : ?>
		<a class="babl-btn babl-dualbtn__secondary" <?php babl_the_href( $babl_u2 ? $babl_u2 : '#', $babl_newtab ); ?>><?php echo esc_html( $babl_t2 ); ?><?php if ( 'link' === $babl_second ) : ?> <?php babl_the_icon( 'arrow-right' ); ?><?php endif; ?></a>
	<?php endif; ?>
</div>
