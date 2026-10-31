<?php
/**
 * Flip Box – front-end markup. Flips on hover, keyboard focus and tap.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a   = $attributes;
$babl_dir = babl_choice( babl_attr( $babl_a, 'direction', 'left' ), array( 'left', 'right', 'up', 'down' ), 'left' );
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-front-bg'   => 'frontBg',
		'--babl-front-text' => 'frontText2',
		'--babl-back-bg'    => 'backBg',
		'--babl-back-text'  => 'backText2',
	)
);
$babl_vars['--babl-flip-h'] = max( 120, min( 900, absint( babl_attr( $babl_a, 'height', 300 ) ) ) ) . 'px';
$babl_btn                   = (string) babl_attr( $babl_a, 'buttonText' );
$babl_url                   = (string) babl_attr( $babl_a, 'buttonUrl' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-flip', 'babl-flip--' . $babl_dir ), $babl_vars, array( 'tabindex' => '0' ) ) ); ?>>
	<div class="babl-flip__inner">
		<div class="babl-flip__side babl-flip__front">
			<?php if ( babl_attr( $babl_a, 'frontIcon' ) ) : ?>
				<span class="babl-flip__icon"><?php babl_the_icon( babl_attr( $babl_a, 'frontIcon' ) ); ?></span>
			<?php endif; ?>
			<h3 class="babl-flip__title"><?php echo esc_html( babl_attr( $babl_a, 'frontTitle' ) ); ?></h3>
			<p class="babl-flip__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_a, 'frontText' ) ) ); ?></p>
		</div>
		<div class="babl-flip__side babl-flip__back">
			<h3 class="babl-flip__title"><?php echo esc_html( babl_attr( $babl_a, 'backTitle' ) ); ?></h3>
			<p class="babl-flip__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_a, 'backText' ) ) ); ?></p>
			<?php if ( '' !== $babl_btn && '' !== $babl_url ) : ?>
				<a class="babl-btn babl-flip__btn" href="<?php echo esc_url( $babl_url ); ?>"><?php echo esc_html( $babl_btn ); ?></a>
			<?php endif; ?>
		</div>
	</div>
</div>
