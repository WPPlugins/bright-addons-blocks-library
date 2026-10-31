<?php
/**
 * Social Icons – front-end markup. Profile links, or share links for the page being viewed.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_items  = babl_attr( $babl_a, 'items', array() );
$babl_items  = is_array( $babl_items ) ? $babl_items : array();
$babl_share  = 'share' === babl_attr( $babl_a, 'mode', 'profile' );
$babl_shape  = babl_choice( babl_attr( $babl_a, 'shape', 'circle' ), array( 'circle', 'rounded', 'square' ), 'circle' );
$babl_colors = babl_choice( babl_attr( $babl_a, 'colorMode', 'brand' ), array( 'brand', 'outline', 'custom' ), 'brand' );
$babl_dir    = babl_choice( babl_attr( $babl_a, 'direction', 'row' ), array( 'row', 'column' ), 'row' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_label  = (bool) babl_attr( $babl_a, 'showLabel', false );
$babl_newtab = (bool) babl_attr( $babl_a, 'newTab', true );
$babl_nets   = babl_social_icons_networks();

$babl_classes = array( 'babl-social', 'babl-social--' . $babl_shape, 'babl-social--' . $babl_colors, 'babl-social--' . $babl_dir, 'babl-social--' . $babl_align );
if ( $babl_label ) {
	$babl_classes[] = 'has-labels';
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-si-color'       => 'iconColor',
		'--babl-si-bg'          => 'iconBg',
		'--babl-si-hover-color' => 'hoverColor',
		'--babl-si-hover-bg'    => 'hoverBg',
	)
);

$babl_vars['--babl-si-size'] = max( 28, min( 80, absint( babl_attr( $babl_a, 'size', 42 ) ) ) ) . 'px';
$babl_vars['--babl-si-gap']  = min( 40, absint( babl_attr( $babl_a, 'gap', 10 ) ) ) . 'px';

list( $babl_page_url, $babl_page_title ) = $babl_share ? babl_social_icons_current_page() : array( '', '' );
?>
<ul <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_item ) : ?>
		<?php
		if ( ! is_array( $babl_item ) ) {
			continue;
		}
		$babl_net  = (string) babl_attr( $babl_item, 'network', 'custom' );
		$babl_net  = isset( $babl_nets[ $babl_net ] ) ? $babl_net : 'custom';
		$babl_name = trim( (string) babl_attr( $babl_item, 'label' ) );
		$babl_name = '' !== $babl_name ? $babl_name : $babl_nets[ $babl_net ][0];
		$babl_tab  = $babl_newtab;
		if ( $babl_share ) {
			$babl_url = babl_social_icons_share_url( $babl_net, $babl_page_url, $babl_page_title );
			$babl_tab = 'email' !== $babl_net;
			/* translators: %s: network name. */
			$babl_aria = sprintf( __( 'Share on %s', 'bright-addons-blocks-library' ), $babl_name );
		} else {
			$babl_url = trim( (string) babl_attr( $babl_item, 'url' ) );
			if ( 'email' === $babl_net && is_email( $babl_url ) ) {
				$babl_url = 'mailto:' . $babl_url;
			}
			if ( 0 === strpos( $babl_url, 'mailto:' ) ) {
				$babl_tab = false;
			}
			$babl_aria = $babl_name;
		}
		$babl_url = esc_url_raw( $babl_url, array( 'http', 'https', 'mailto' ) );
		if ( '' === $babl_url ) {
			continue;
		}
		$babl_item_color = babl_color( babl_attr( $babl_item, 'color' ) );
		$babl_brand      = '' !== $babl_item_color ? $babl_item_color : $babl_nets[ $babl_net ][2];
		?>
		<li class="<?php echo esc_attr( 'babl-social__item babl-social__item--' . $babl_net ); ?>" style="<?php echo esc_attr( '--babl-brand:' . $babl_brand ); ?>">
			<a class="babl-social__link" href="<?php echo esc_url( $babl_url, array( 'http', 'https', 'mailto' ) ); ?>"<?php echo $babl_tab ? ' target="_blank" rel="noopener noreferrer' . ( $babl_share ? ' nofollow' : '' ) . '"' : ''; ?><?php echo $babl_label ? '' : ' aria-label="' . esc_attr( $babl_aria ) . '"'; ?>>
				<?php babl_the_icon( $babl_nets[ $babl_net ][1], 'babl-social__icon' ); ?>
				<?php if ( $babl_label ) : ?>
					<span class="babl-social__label"><?php echo esc_html( $babl_name ); ?></span>
					<?php if ( $babl_share ) : ?>
						<span class="babl-sr-only"><?php esc_html_e( '(share this page)', 'bright-addons-blocks-library' ); ?></span>
					<?php endif; ?>
				<?php endif; ?>
			</a>
		</li>
	<?php endforeach; ?>
</ul>
