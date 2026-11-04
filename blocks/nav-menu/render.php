<?php
/**
 * Nav Menu – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_menu_id = absint( babl_attr( $babl_a, 'menu', '' ) );
if ( $babl_menu_id && ! is_nav_menu( $babl_menu_id ) ) {
	$babl_menu_id = 0;
}
$babl_tree = babl_nav_menu_tree( $babl_menu_id );
if ( empty( $babl_tree['0'] ) ) {
	if ( current_user_can( 'edit_theme_options' ) ) {
		echo '<div ' . wp_kses_data( babl_wrapper( array( 'babl-nav-empty' ) ) ) . '>' . esc_html__( 'This menu has no items yet. Add some in Appearance › Menus.', 'bright-addons-blocks-library' ) . '</div>';
	}
	return;
}

$babl_layout  = babl_choice( babl_attr( $babl_a, 'layout', 'horizontal' ), array( 'horizontal', 'vertical' ), 'horizontal' );
$babl_bp      = babl_choice( babl_attr( $babl_a, 'breakpoint', 'tablet' ), array( 'tablet', 'mobile', 'never' ), 'tablet' );
$babl_mobile  = babl_choice( babl_attr( $babl_a, 'mobileStyle', 'offcanvas' ), array( 'offcanvas', 'dropdown' ), 'offcanvas' );
$babl_side    = babl_choice( babl_attr( $babl_a, 'offcanvasSide', 'right' ), array( 'right', 'left' ), 'right' );
$babl_classes = array(
	'babl-nav',
	'babl-nav--' . $babl_layout,
	'babl-nav--align-' . babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right', 'space-between' ), 'left' ),
	'babl-nav--items-' . babl_choice( babl_attr( $babl_a, 'itemStyle', 'underline' ), array( 'plain', 'underline', 'pill' ), 'underline' ),
	'babl-nav--drop-' . babl_choice( babl_attr( $babl_a, 'dropdownStyle', 'modern' ), array( 'modern', 'simple' ), 'modern' ),
	'babl-nav--anim-' . babl_choice( babl_attr( $babl_a, 'dropdownAnim', 'slide' ), array( 'slide', 'fade', 'scale', 'none' ), 'slide' ),
	'babl-nav--bp-' . $babl_bp,
	'babl-nav--m-' . $babl_mobile,
	'babl-nav--side-' . $babl_side,
);
if ( 'click' === babl_attr( $babl_a, 'dropdownTrigger', 'hover' ) ) {
	$babl_classes[] = 'babl-nav--click';
}
if ( babl_attr( $babl_a, 'uppercase', false ) ) {
	$babl_classes[] = 'is-uppercase';
}
if ( ! babl_attr( $babl_a, 'showIndicator', true ) ) {
	$babl_classes[] = 'no-indicator';
}

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--nav-link'      => 'linkColor',
		'--nav-hover'     => 'hoverColor',
		'--nav-active'    => 'activeColor',
		'--nav-pill'      => 'pillBg',
		'--nav-drop-bg'   => 'dropBg',
		'--nav-drop-link' => 'dropLink',
		'--nav-drop-hov'  => 'dropHover',
		'--nav-drop-hbg'  => 'dropHoverBg',
		'--nav-toggle'    => 'toggleColor',
		'--nav-panel-bg'  => 'panelBg',
		'--nav-panel-lnk' => 'panelLink',
	)
);
$babl_vars['--nav-gap']    = absint( min( 64, max( 0, (int) babl_attr( $babl_a, 'gap', 28 ) ) ) ) . 'px';
$babl_vars['--nav-size']   = absint( min( 24, max( 12, (int) babl_attr( $babl_a, 'itemSize', 16 ) ) ) ) . 'px';
$babl_vars['--nav-weight'] = babl_choice( (string) babl_attr( $babl_a, 'itemWeight', '500' ), array( '400', '500', '600', '700' ), '500' );
$babl_vars['--nav-drop-w'] = absint( min( 400, max( 160, (int) babl_attr( $babl_a, 'dropdownWidth', 230 ) ) ) ) . 'px';
$babl_vars['--nav-mega-w'] = absint( min( 1400, max( 400, (int) babl_attr( $babl_a, 'megaWidth', 820 ) ) ) ) . 'px';

$babl_uid    = wp_unique_id( 'babl-nav-' );
$babl_label  = trim( (string) babl_attr( $babl_a, 'menuLabel', '' ) );
$babl_label  = '' !== $babl_label ? $babl_label : __( 'Main menu', 'bright-addons-blocks-library' );
$babl_toggle = trim( (string) babl_attr( $babl_a, 'toggleLabel', '' ) );
$babl_items  = babl_nav_menu_items_html( $babl_tree, '0', 0, $babl_uid );
?>
<nav <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, array( 'aria-label' => $babl_label ) ) ); ?>>
	<button type="button" class="babl-nav__burger" aria-expanded="false" aria-controls="<?php echo esc_attr( $babl_uid ); ?>-panel">
		<span class="babl-nav__burger-icon" aria-hidden="true"><i></i><i></i><i></i></span>
		<?php if ( '' !== $babl_toggle ) : ?>
			<span class="babl-nav__burger-text"><?php echo esc_html( $babl_toggle ); ?></span>
		<?php else : ?>
			<span class="babl-sr-only"><?php esc_html_e( 'Open menu', 'bright-addons-blocks-library' ); ?></span>
		<?php endif; ?>
	</button>
	<div class="babl-nav__panel" id="<?php echo esc_attr( $babl_uid ); ?>-panel">
		<div class="babl-nav__panel-head">
			<button type="button" class="babl-nav__close">
				<span class="babl-sr-only"><?php esc_html_e( 'Close menu', 'bright-addons-blocks-library' ); ?></span>
				<?php babl_the_icon( 'x' ); ?>
			</button>
		</div>
		<ul class="babl-nav__menu">
			<?php echo $babl_items; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built by babl_nav_menu_items_html(): every value is escaped there and mega menus are rendered blocks. ?>
		</ul>
	</div>
	<div class="babl-nav__overlay"></div>
</nav>
