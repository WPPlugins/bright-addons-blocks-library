<?php
/**
 * Advanced Divider – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_style = babl_choice(
	babl_attr( $babl_a, 'lineStyle', 'solid' ),
	array( 'solid', 'dashed', 'dotted', 'double', 'fade', 'gradient', 'zigzag', 'wave', 'slashes', 'dots', 'chevrons' ),
	'solid'
);
$babl_type  = babl_choice( babl_attr( $babl_a, 'contentType', 'text' ), array( 'none', 'text', 'icon', 'icon_text' ), 'none' );
$babl_pos   = babl_choice( babl_attr( $babl_a, 'contentPosition', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_align = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_ttag  = babl_choice( babl_attr( $babl_a, 'textTag', 'span' ), array( 'span', 'p', 'div', 'h2', 'h3', 'h4', 'h5', 'h6' ), 'span' );
$babl_text  = trim( (string) babl_attr( $babl_a, 'text' ) );
$babl_icon  = (string) babl_attr( $babl_a, 'icon' );
$babl_stxt  = in_array( $babl_type, array( 'text', 'icon_text' ), true ) && '' !== $babl_text;
$babl_sico  = in_array( $babl_type, array( 'icon', 'icon_text' ), true ) && '' !== babl_icon( $babl_icon );
$babl_mid   = $babl_stxt || $babl_sico;

$babl_classes = array( 'babl-divider', 'babl-divider--' . $babl_style, 'babl-divider--pos-' . $babl_pos, 'babl-divider--' . $babl_align );
if ( babl_attr( $babl_a, 'grow', false ) ) {
	$babl_classes[] = 'babl-divider--grow';
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-dv-color'   => 'lineColor',
		'--babl-dv-color-2' => 'lineColor2',
		'--babl-dv-text'    => 'textColor',
		'--babl-dv-icon'    => 'iconColor',
	)
);

$babl_vars['--babl-dv-width']   = max( 5, min( 100, absint( babl_attr( $babl_a, 'width', 100 ) ) ) ) . '%';
$babl_vars['--babl-dv-weight']  = max( 1, min( 20, absint( babl_attr( $babl_a, 'weight', 2 ) ) ) ) . 'px';
$babl_vars['--babl-dv-pattern'] = max( 4, min( 40, absint( babl_attr( $babl_a, 'patternHeight', 10 ) ) ) ) . 'px';
$babl_vars['--babl-dv-gap']     = min( 80, absint( babl_attr( $babl_a, 'gap', 16 ) ) ) . 'px';
$babl_vars['--babl-dv-offset']  = min( 300, absint( babl_attr( $babl_a, 'offset', 30 ) ) ) . 'px';
$babl_vars['--babl-dv-space']   = min( 120, absint( babl_attr( $babl_a, 'spacing', 16 ) ) ) . 'px';

$babl_extra = $babl_stxt ? array() : array( 'role' => 'separator' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<div class="babl-divider__inner">
		<span class="babl-divider__line babl-divider__line--before" aria-hidden="true"></span>
		<?php if ( $babl_mid ) : ?>
			<span class="babl-divider__content">
				<?php if ( $babl_sico ) : ?>
					<span class="babl-divider__icon"><?php babl_the_icon( $babl_icon ); ?></span>
				<?php endif; ?>
				<?php if ( $babl_stxt ) : ?>
					<<?php echo esc_html( $babl_ttag ); ?> class="babl-divider__text"><?php echo wp_kses_post( babl_kses( $babl_text ) ); ?></<?php echo esc_html( $babl_ttag ); ?>>
				<?php endif; ?>
			</span>
			<span class="babl-divider__line babl-divider__line--after" aria-hidden="true"></span>
		<?php endif; ?>
	</div>
</div>
