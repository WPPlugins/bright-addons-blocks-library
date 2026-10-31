<?php
/**
 * Image Comparison – front-end markup. A native range input drives the
 * slider, so it works with keyboard and screen readers.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_start  = max( 0, min( 100, absint( babl_attr( $babl_a, 'start', 50 ) ) ) );
$babl_ratio  = babl_choice( babl_attr( $babl_a, 'ratio', '16/9' ), array( '16/9', '4/3', '1/1', 'auto' ), '16/9' );
$babl_bl     = (string) babl_attr( $babl_a, 'beforeLabel' );
$babl_al     = (string) babl_attr( $babl_a, 'afterLabel' );
$babl_before = babl_image( babl_attr( $babl_a, 'before', array() ), 'full', 'babl-compare__img', $babl_bl );
$babl_after  = babl_image( babl_attr( $babl_a, 'after', array() ), 'full', 'babl-compare__img', $babl_al );
$babl_vars   = babl_color_vars( $babl_a, array( '--babl-handle' => 'handleColor' ) );
$babl_vars['--babl-pos'] = $babl_start . '%';
if ( 'auto' !== $babl_ratio ) {
	$babl_vars['--babl-ratio'] = $babl_ratio;
}
$babl_classes = array( 'babl-compare', 'auto' === $babl_ratio ? 'is-auto' : 'is-ratio' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<div class="babl-compare__frame">
		<div class="babl-compare__after">
			<?php if ( $babl_after ) : ?>
				<?php echo wp_kses_post( $babl_after ); ?>
			<?php else : ?>
				<span class="babl-compare__ph babl-compare__ph--after" aria-hidden="true"><?php esc_html_e( 'After image', 'bright-addons-blocks-library' ); ?></span>
			<?php endif; ?>
		</div>
		<div class="babl-compare__before">
			<?php if ( $babl_before ) : ?>
				<?php echo wp_kses_post( $babl_before ); ?>
			<?php else : ?>
				<span class="babl-compare__ph" aria-hidden="true"><?php esc_html_e( 'Before image', 'bright-addons-blocks-library' ); ?></span>
			<?php endif; ?>
		</div>
		<?php if ( babl_attr( $babl_a, 'showLabels', true ) ) : ?>
			<span class="babl-compare__label babl-compare__label--before" aria-hidden="true"><?php echo esc_html( $babl_bl ); ?></span>
			<span class="babl-compare__label babl-compare__label--after" aria-hidden="true"><?php echo esc_html( $babl_al ); ?></span>
		<?php endif; ?>
		<span class="babl-compare__handle" aria-hidden="true"><?php babl_the_icon( 'chevron-left' ); ?><?php babl_the_icon( 'chevron-right' ); ?></span>
		<input class="babl-compare__range" type="range" min="0" max="100" step="0.5" value="<?php echo esc_attr( $babl_start ); ?>" aria-label="<?php esc_attr_e( 'Move to compare the before and after images', 'bright-addons-blocks-library' ); ?>" />
	</div>
</div>
