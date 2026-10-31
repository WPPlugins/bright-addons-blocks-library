<?php
/**
 * Advanced Heading – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_tag   = babl_tag( babl_attr( $babl_a, 'tag', 'h2' ), 'h2' );
$babl_align = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_style = babl_choice( babl_attr( $babl_a, 'highlightStyle', 'gradient' ), array( 'gradient', 'solid', 'underline', 'marker' ), 'gradient' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-title'    => 'titleColor',
		'--babl-accent'   => 'accent',
		'--babl-accent-2' => 'accent2',
		'--babl-pre'      => 'preColor',
		'--babl-sub'      => 'subColor',
	)
);
$babl_vars['--babl-title-size'] = absint( babl_attr( $babl_a, 'titleSize', 44 ) ) . 'px';
$babl_pre   = (string) babl_attr( $babl_a, 'preTitle' );
$babl_title = (string) babl_attr( $babl_a, 'title' );
$babl_hl    = (string) babl_attr( $babl_a, 'highlight' );
$babl_after = (string) babl_attr( $babl_a, 'afterTitle' );
$babl_sub   = (string) babl_attr( $babl_a, 'subtitle' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-heading', 'babl-heading--' . $babl_align, 'babl-heading--hl-' . $babl_style ), $babl_vars ) ); ?>>
	<?php if ( '' !== $babl_pre ) : ?>
		<p class="babl-heading__pre"><?php echo esc_html( $babl_pre ); ?></p>
	<?php endif; ?>
	<<?php echo esc_html( $babl_tag ); ?> class="babl-heading__title">
		<?php echo esc_html( $babl_title ); ?>
		<?php if ( '' !== $babl_hl ) : ?>
			<span class="babl-heading__hl"><?php echo esc_html( $babl_hl ); ?></span>
		<?php endif; ?>
		<?php echo esc_html( $babl_after ); ?>
	</<?php echo esc_html( $babl_tag ); ?>>
	<?php if ( babl_attr( $babl_a, 'separator', false ) ) : ?>
		<span class="babl-heading__sep" aria-hidden="true"></span>
	<?php endif; ?>
	<?php if ( '' !== $babl_sub ) : ?>
		<p class="babl-heading__sub"><?php echo wp_kses_post( babl_text( $babl_sub ) ); ?></p>
	<?php endif; ?>
</div>
