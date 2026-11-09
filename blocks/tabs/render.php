<?php
/**
 * Advanced Tabs – front-end markup (ARIA tabs pattern; view.js adds switching).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_tabs   = is_array( babl_attr( $babl_a, 'tabs', array() ) ) ? babl_attr( $babl_a, 'tabs', array() ) : array();
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'horizontal' ), array( 'horizontal', 'vertical' ), 'horizontal' );
$babl_style  = babl_choice( babl_attr( $babl_a, 'variant', 'pills' ), array( 'pills', 'underline', 'boxed' ), 'pills' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_id     = wp_unique_id( 'babl-tabs-' );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-tab-active'      => 'activeBg',
		'--babl-tab-active-text' => 'activeText',
		'--babl-panel-bg'        => 'panelBg',
		'--babl-tab-icon'        => 'iconColor',
	)
);
$babl_vars['--babl-tab-icon-size'] = min( 40, max( 12, absint( babl_attr( $babl_a, 'iconSize', 18 ) ) ) ) . 'px';
$babl_ipos = babl_choice( babl_attr( $babl_a, 'iconPosition', 'left' ), array( 'left', 'top', 'right' ), 'left' );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-tabs', 'babl-tabs--' . $babl_layout, 'babl-tabs--' . $babl_style, 'babl-tabs--align-' . $babl_align, 'babl-tabs--icon-' . $babl_ipos ), $babl_vars ) ); ?>>
	<div class="babl-tabs__list" role="tablist" aria-orientation="<?php echo esc_attr( $babl_layout ); ?>">
		<?php foreach ( $babl_tabs as $babl_i => $babl_tab ) : ?>
			<button type="button" class="babl-tabs__tab" role="tab" id="<?php echo esc_attr( $babl_id . '-tab-' . $babl_i ); ?>" aria-controls="<?php echo esc_attr( $babl_id . '-panel-' . $babl_i ); ?>" aria-selected="<?php echo 0 === $babl_i ? 'true' : 'false'; ?>" tabindex="<?php echo 0 === $babl_i ? '0' : '-1'; ?>">
				<?php if ( '' !== (string) babl_attr( $babl_tab, 'icon', '' ) ) : ?>
					<span class="babl-tabs__icon" aria-hidden="true"><?php babl_the_icon( (string) babl_attr( $babl_tab, 'icon', '' ) ); ?></span>
				<?php endif; ?>
				<span class="babl-tabs__label"><?php echo esc_html( babl_attr( $babl_tab, 'title' ) ); ?></span>
			</button>
		<?php endforeach; ?>
	</div>
	<div class="babl-tabs__panels">
		<?php foreach ( $babl_tabs as $babl_i => $babl_tab ) : ?>
			<div class="babl-tabs__panel" role="tabpanel" id="<?php echo esc_attr( $babl_id . '-panel-' . $babl_i ); ?>" aria-labelledby="<?php echo esc_attr( $babl_id . '-tab-' . $babl_i ); ?>" tabindex="0"<?php echo 0 === $babl_i ? '' : ' hidden'; ?>>
				<?php echo wp_kses_post( wpautop( (string) babl_attr( $babl_tab, 'content' ) ) ); ?>
			</div>
		<?php endforeach; ?>
	</div>
</div>
