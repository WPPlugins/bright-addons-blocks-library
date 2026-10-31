<?php
/**
 * Card – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'vertical' ), array( 'vertical', 'horizontal' ), 'vertical' );
$babl_ratio  = babl_choice( babl_attr( $babl_a, 'ratio', '16/10' ), array( '16/10', '4/3', '1/1', '3/4' ), '16/10' );
$babl_tag    = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_title  = (string) babl_attr( $babl_a, 'title' );
$babl_badge  = (string) babl_attr( $babl_a, 'badge' );
$babl_btn    = (string) babl_attr( $babl_a, 'buttonText' );
$babl_url    = (string) babl_attr( $babl_a, 'buttonUrl' );
$babl_img    = babl_image( babl_attr( $babl_a, 'image', array() ), 'large', 'babl-card__img', $babl_title );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-box-bg'   => 'boxBg',
		'--babl-badge-bg' => 'badgeBg',
		'--babl-title'    => 'titleColor',
	)
);
$babl_vars['--babl-ratio'] = $babl_ratio;
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-card', 'babl-card--' . $babl_layout ), $babl_vars ) ); ?>>
	<div class="babl-card__media">
		<?php if ( $babl_img ) : ?>
			<?php echo wp_kses_post( $babl_img ); ?>
		<?php else : ?>
			<span class="babl-card__placeholder" aria-hidden="true"><?php babl_the_icon( 'image' ); ?></span>
		<?php endif; ?>
		<?php if ( '' !== $babl_badge ) : ?>
			<span class="babl-card__badge"><?php echo esc_html( $babl_badge ); ?></span>
		<?php endif; ?>
	</div>
	<div class="babl-card__body">
		<<?php echo esc_html( $babl_tag ); ?> class="babl-card__title"><?php echo esc_html( $babl_title ); ?></<?php echo esc_html( $babl_tag ); ?>>
		<p class="babl-card__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_a, 'text' ) ) ); ?></p>
		<?php if ( '' !== $babl_btn && '' !== $babl_url ) : ?>
			<a class="babl-card__link" <?php babl_the_href( $babl_url, (bool) babl_attr( $babl_a, 'newTab', false ) ); ?>><?php echo esc_html( $babl_btn ); ?> <?php babl_the_icon( 'arrow-right' ); ?></a>
		<?php endif; ?>
	</div>
</div>
