<?php

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_source  = 'custom' === babl_attr( $babl_a, 'source', 'auto' ) ? 'custom' : 'auto';
$babl_preview = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_items   = array();
if ( 'custom' === $babl_source ) {
	foreach ( (array) babl_attr( $babl_a, 'items', array() ) as $babl_item ) {
		$babl_anchor = sanitize_html_class( ltrim( (string) babl_attr( $babl_item, 'anchor', '' ), '#' ) );
		if ( '' !== $babl_anchor ) {
			$babl_items[] = array(
				'anchor' => $babl_anchor,
				'label'  => (string) babl_attr( $babl_item, 'label', '' ),
			);
		}
	}
}
$babl_name    = trim( (string) babl_attr( $babl_a, 'menuLabel', '' ) );
$babl_classes = array(
	'babl-ops',
	'babl-ops--' . ( 'left' === babl_attr( $babl_a, 'position', 'right' ) ? 'left' : 'right' ),
	'babl-ops--' . babl_choice( babl_attr( $babl_a, 'variant', 'dots' ), array( 'dots', 'lines', 'numbers' ), 'dots' ),
	'babl-ops--labels-' . babl_choice( babl_attr( $babl_a, 'showLabels', 'hover' ), array( 'hover', 'always', 'never' ), 'hover' ),
	babl_attr( $babl_a, 'hideOnMobile', true ) ? 'babl-ops--hide-m' : '',
	$babl_preview ? 'is-preview' : '',
);
$babl_vars    = babl_color_vars(
	$babl_a,
	array(
		'--babl-ops-dot'      => 'dotColor',
		'--babl-ops-active'   => 'activeColor',
		'--babl-ops-label-bg' => 'labelBg',
		'--babl-ops-label'    => 'labelColor',
	)
);
$babl_extra   = array(
	'aria-label'    => '' !== $babl_name ? $babl_name : __( 'Page sections', 'bright-addons-blocks-library' ),
	'data-settings' => wp_json_encode(
		array(
			'source'   => $babl_source,
			'offset'   => min( 200, absint( babl_attr( $babl_a, 'offset', 0 ) ) ),
			'snap'     => (bool) babl_attr( $babl_a, 'snap', false ),
			'keyboard' => (bool) babl_attr( $babl_a, 'keyboard', true ),
			/* translators: %d: section number. */
			'section'  => __( 'Section %d', 'bright-addons-blocks-library' ),
		)
	),
);
if ( $babl_preview && ! $babl_items ) {
	$babl_items = array(
		array( 'anchor' => 'a', 'label' => __( 'Home', 'bright-addons-blocks-library' ) ),
		array( 'anchor' => 'b', 'label' => __( 'Services', 'bright-addons-blocks-library' ) ),
		array( 'anchor' => 'c', 'label' => __( 'Work', 'bright-addons-blocks-library' ) ),
		array( 'anchor' => 'd', 'label' => __( 'Contact', 'bright-addons-blocks-library' ) ),
	);
}
?>
<nav <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<?php if ( $babl_preview ) : ?>
		<p class="babl-ops__note"><?php esc_html_e( 'One Page Scroller: fixed to the side of the screen on the live page.', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
	<ul class="babl-ops__list">
		<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
			<li class="babl-ops__item">
				<a class="babl-ops__link<?php echo 0 === $babl_i && $babl_preview ? ' is-active' : ''; ?>" href="#<?php echo esc_attr( $babl_item['anchor'] ); ?>"<?php echo 0 === $babl_i && $babl_preview ? ' aria-current="true"' : ''; ?>>
					<span class="babl-ops__dot" aria-hidden="true"><?php echo esc_html( (string) ( $babl_i + 1 ) ); ?></span>
					<span class="babl-ops__label"><?php echo esc_html( '' !== $babl_item['label'] ? $babl_item['label'] : sprintf( /* translators: %d: section number. */ __( 'Section %d', 'bright-addons-blocks-library' ), $babl_i + 1 ) ); ?></span>
				</a>
			</li>
		<?php endforeach; ?>
	</ul>
</nav>
