<?php
/**
 * Icon List – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_items  = is_array( babl_attr( $babl_a, 'items', array() ) ) ? babl_attr( $babl_a, 'items', array() ) : array();
$babl_pos    = babl_choice( babl_attr( $babl_a, 'tagPosition', 'after' ), array( 'before', 'after' ), 'after' );
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'stacked' ), array( 'stacked', 'inline' ), 'stacked' );
$babl_cols   = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 1 ) ) ) );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-icon'    => 'iconColor',
		'--babl-icon-bg' => 'iconBg',
		'--babl-item'    => 'bodyColor',
	)
);
$babl_vars['--babl-cols'] = $babl_cols;
$babl_vars['--babl-gap']  = absint( babl_attr( $babl_a, 'gap', 12 ) ) . 'px';
$babl_classes             = array( 'babl-iconlist', 'babl-iconlist--' . $babl_layout );
if ( babl_attr( $babl_a, 'divider', false ) ) {
	$babl_classes[] = 'has-divider';
}
if ( babl_attr( $babl_a, 'iconBox', true ) ) {
	$babl_classes[] = 'has-icon-box';
}
?>
<ul <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_item ) : ?>
		<?php
		if ( ! is_array( $babl_item ) ) {
			continue;
		}
		$babl_text  = (string) babl_attr( $babl_item, 'text' );
		$babl_url   = (string) babl_attr( $babl_item, 'url' );
		$babl_badge = babl_tag_badge( babl_attr( $babl_item, 'tagText' ), babl_attr( $babl_item, 'tagStyle', 'none' ), babl_attr( $babl_item, 'tagUrl' ) );
		?>
		<li class="babl-iconlist__item<?php echo $babl_url ? ' is-linked' : ''; ?>">
			<?php if ( babl_attr( $babl_item, 'icon' ) ) : ?>
				<span class="babl-iconlist__icon"><?php babl_the_icon( babl_attr( $babl_item, 'icon' ) ); ?></span>
			<?php endif; ?>
			<span class="babl-iconlist__body">
				<?php
				if ( 'before' === $babl_pos ) {
					echo wp_kses_post( $babl_badge );
				}
				?>
				<?php if ( $babl_url ) : ?>
					<a class="babl-iconlist__text" href="<?php echo esc_url( $babl_url ); ?>"><?php echo esc_html( $babl_text ); ?></a>
				<?php else : ?>
					<span class="babl-iconlist__text"><?php echo esc_html( $babl_text ); ?></span>
				<?php endif; ?>
				<?php
				if ( 'after' === $babl_pos ) {
					echo wp_kses_post( $babl_badge );
				}
				?>
			</span>
		</li>
	<?php endforeach; ?>
</ul>
