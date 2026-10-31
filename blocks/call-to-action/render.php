<?php
/**
 * Call to Action – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'stacked' ), array( 'stacked', 'inline' ), 'stacked' );
$babl_bg     = babl_choice( babl_attr( $babl_a, 'background', 'gradient' ), array( 'gradient', 'dark', 'light' ), 'gradient' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_tag    = babl_tag( babl_attr( $babl_a, 'titleTag', 'h2' ), 'h2' );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-cta-bg'   => 'bgColor',
		'--babl-cta-bg-2' => 'bgColor2',
		'--babl-cta-text' => 'bodyColor',
	)
);
$babl_eyebrow = (string) babl_attr( $babl_a, 'eyebrow' );
$babl_text    = (string) babl_attr( $babl_a, 'text' );
$babl_b1      = (string) babl_attr( $babl_a, 'buttonText' );
$babl_b2      = (string) babl_attr( $babl_a, 'secondaryText' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-cta', 'babl-cta--' . $babl_layout, 'babl-cta--' . $babl_bg, 'babl-cta--' . $babl_align ), $babl_vars ) ); ?>>
	<div class="babl-cta__content">
		<?php if ( '' !== $babl_eyebrow ) : ?>
			<p class="babl-cta__eyebrow"><?php echo esc_html( $babl_eyebrow ); ?></p>
		<?php endif; ?>
		<<?php echo esc_html( $babl_tag ); ?> class="babl-cta__title"><?php echo esc_html( babl_attr( $babl_a, 'title' ) ); ?></<?php echo esc_html( $babl_tag ); ?>>
		<?php if ( '' !== $babl_text ) : ?>
			<p class="babl-cta__text"><?php echo wp_kses_post( babl_text( $babl_text ) ); ?></p>
		<?php endif; ?>
	</div>
	<?php if ( '' !== $babl_b1 || '' !== $babl_b2 ) : ?>
		<div class="babl-cta__actions">
			<?php if ( '' !== $babl_b1 ) : ?>
				<a class="babl-btn babl-cta__btn" href="<?php echo esc_url( babl_attr( $babl_a, 'buttonUrl' ) ? babl_attr( $babl_a, 'buttonUrl' ) : '#' ); ?>"><?php echo esc_html( $babl_b1 ); ?></a>
			<?php endif; ?>
			<?php if ( '' !== $babl_b2 ) : ?>
				<a class="babl-cta__link" href="<?php echo esc_url( babl_attr( $babl_a, 'secondaryUrl' ) ? babl_attr( $babl_a, 'secondaryUrl' ) : '#' ); ?>"><?php echo esc_html( $babl_b2 ); ?> <?php babl_the_icon( 'arrow-right' ); ?></a>
			<?php endif; ?>
		</div>
	<?php endif; ?>
</div>
