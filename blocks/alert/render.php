<?php
/**
 * Alert / Notice – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_type  = babl_choice( babl_attr( $babl_a, 'type', 'info' ), array( 'info', 'success', 'warning', 'error' ), 'info' );
$babl_style = babl_choice( babl_attr( $babl_a, 'variant', 'soft' ), array( 'soft', 'outline', 'solid' ), 'soft' );
$babl_icons = array(
	'info'    => 'info',
	'success' => 'check-circle',
	'warning' => 'alert-triangle',
	'error'   => 'alert-circle',
);
$babl_title = (string) babl_attr( $babl_a, 'title' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-alert', 'babl-alert--' . $babl_type, 'babl-alert--' . $babl_style ), array(), array( 'role' => 'error' === $babl_type || 'warning' === $babl_type ? 'alert' : 'status' ) ) ); ?>>
	<?php if ( babl_attr( $babl_a, 'showIcon', true ) ) : ?>
		<span class="babl-alert__icon"><?php babl_the_icon( $babl_icons[ $babl_type ] ); ?></span>
	<?php endif; ?>
	<div class="babl-alert__body">
		<?php if ( '' !== $babl_title ) : ?>
			<p class="babl-alert__title"><?php echo esc_html( $babl_title ); ?></p>
		<?php endif; ?>
		<p class="babl-alert__text"><?php echo wp_kses_post( babl_text( babl_attr( $babl_a, 'text' ) ) ); ?></p>
	</div>
	<?php if ( babl_attr( $babl_a, 'dismissible', true ) ) : ?>
		<button type="button" class="babl-alert__close" aria-label="<?php esc_attr_e( 'Close this message', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'x' ); ?></button>
	<?php endif; ?>
</div>
