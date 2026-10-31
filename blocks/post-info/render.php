<?php
/**
 * Post Info – author, dates, reading time, terms and comments of the current
 * post. Helpers live in includes/blocks/post-info.php.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array    $attributes Block attributes.
 * @var WP_Block $block      Block instance.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_post  = babl_post_info_post( isset( $block ) ? $block : null );
$babl_items = babl_attr( $babl_a, 'items', array() );
$babl_items = is_array( $babl_items ) ? $babl_items : array();
$babl_wpm   = max( 50, min( 1000, absint( babl_attr( $babl_a, 'wpm', 220 ) ) ) );
$babl_lay   = babl_choice( babl_attr( $babl_a, 'layout', 'inline' ), array( 'inline', 'stacked' ), 'inline' );
$babl_sep   = 'inline' === $babl_lay ? babl_choice( babl_attr( $babl_a, 'separator', 'dot' ), array( 'none', 'dot', 'slash', 'pipe' ), 'dot' ) : 'none';
$babl_align = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-pi-color' => 'bodyColor',
		'--babl-pi-link'  => 'linkColor',
		'--babl-pi-icon'  => 'iconColor',
		'--babl-pi-sep'   => 'sepColor',
	)
);
$babl_vars['--babl-pi-size'] = max( 11, min( 24, absint( babl_attr( $babl_a, 'textSize', 15 ) ) ) ) . 'px';

$babl_rows = array();
if ( $babl_post instanceof WP_Post ) {
	foreach ( $babl_items as $babl_item ) {
		if ( ! is_array( $babl_item ) ) {
			continue;
		}
		$babl_html = babl_post_info_item( $babl_item, $babl_post, $babl_wpm );
		if ( '' === $babl_html ) {
			continue;
		}
		$babl_rows[] = array(
			'html'   => $babl_html,
			'before' => trim( babl_post_info_str( $babl_item, 'before', '' ) ),
			'type'   => sanitize_html_class( babl_post_info_str( $babl_item, 'type', 'date' ) ),
			'icon'   => babl_post_info_str( $babl_item, 'icon', '' ),
		);
	}
}
// Nothing to show on the front end: print nothing. The editor preview explains why.
if ( ! $babl_rows && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
	return;
}
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-pi', 'babl-pi--' . $babl_lay, 'babl-pi--sep-' . $babl_sep, 'babl-pi--' . $babl_align ), $babl_vars ) ); ?>>
	<?php if ( $babl_rows ) : ?>
		<ul class="babl-pi__list">
			<?php foreach ( $babl_rows as $babl_row ) : ?>
				<li class="babl-pi__item babl-pi__item--<?php echo esc_attr( $babl_row['type'] ); ?>">
					<?php if ( '' !== $babl_row['icon'] ) : ?>
						<span class="babl-pi__icon" aria-hidden="true"><?php babl_the_icon( $babl_row['icon'] ); ?></span>
					<?php endif; ?>
					<?php if ( '' !== $babl_row['before'] ) : ?>
						<span class="babl-pi__before"><?php echo esc_html( $babl_row['before'] ); ?></span>
					<?php endif; ?>
					<?php echo wp_kses( $babl_row['html'], babl_post_info_kses() ); ?>
				</li>
			<?php endforeach; ?>
		</ul>
	<?php else : ?>
		<p class="babl-pi__empty"><?php esc_html_e( 'Post details show here when the block is inside a post.', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
</div>
