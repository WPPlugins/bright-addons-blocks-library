<?php
/**
 * Copyright – front-end markup. The year is filled in when the page is shown.
 *
 * Tags in the text: {year}, {years}, {site}, {site_link}, {tagline}.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'split' ), array( 'inline', 'stacked', 'split' ), 'split' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_year   = (int) wp_date( 'Y' );
$babl_start  = absint( babl_attr( $babl_a, 'startYear', 0 ) );
$babl_years  = ( $babl_start >= 1900 && $babl_start < $babl_year ) ? $babl_start . '–' . $babl_year : (string) $babl_year;
$babl_site   = get_bloginfo( 'name', 'display' );

$babl_text = str_replace(
	array( '{years}', '{year}', '{site_link}', '{site}', '{tagline}' ),
	array(
		esc_html( $babl_years ),
		esc_html( (string) $babl_year ),
		'<a href="' . esc_url( home_url( '/' ) ) . '" rel="home">' . esc_html( $babl_site ) . '</a>',
		esc_html( $babl_site ),
		esc_html( get_bloginfo( 'description', 'display' ) ),
	),
	babl_kses( (string) babl_attr( $babl_a, 'text' ) )
);

$babl_links = array();
if ( babl_attr( $babl_a, 'privacy', true ) ) {
	$babl_privacy = get_privacy_policy_url();
	if ( '' !== $babl_privacy ) {
		$babl_page_id = (int) get_option( 'wp_page_for_privacy_policy' );
		$babl_ptitle  = $babl_page_id ? get_the_title( $babl_page_id ) : '';
		$babl_links[] = '<a href="' . esc_url( $babl_privacy ) . '">' . esc_html( '' !== $babl_ptitle ? $babl_ptitle : __( 'Privacy Policy', 'bright-addons-blocks-library' ) ) . '</a>';
	}
}
$babl_items = babl_attr( $babl_a, 'links', array() );
$babl_items = is_array( $babl_items ) ? array_slice( $babl_items, 0, 12 ) : array();
foreach ( $babl_items as $babl_item ) {
	if ( ! is_array( $babl_item ) ) {
		continue;
	}
	$babl_label = trim( (string) babl_attr( $babl_item, 'label' ) );
	$babl_href  = trim( (string) babl_attr( $babl_item, 'url' ) );
	if ( '' === $babl_label ) {
		continue;
	}
	if ( '' === $babl_href ) {
		$babl_links[] = '<span>' . esc_html( $babl_label ) . '</span>';
		continue;
	}
	$babl_target  = babl_attr( $babl_item, 'newTab', false ) ? ' target="_blank" rel="noopener noreferrer"' : '';
	$babl_links[] = '<a href="' . esc_url( $babl_href ) . '"' . $babl_target . '>' . esc_html( $babl_label ) . '</a>';
}
$babl_sep_text = trim( (string) babl_attr( $babl_a, 'separator', '·' ) );
$babl_sep      = '' !== $babl_sep_text ? '<span class="babl-cr__sep" aria-hidden="true">' . esc_html( $babl_sep_text ) . '</span>' : '';

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-cr-text'  => 'textColor',
		'--babl-cr-link'  => 'linkColor',
		'--babl-cr-hover' => 'linkHover',
		'--babl-cr-sep'   => 'sepColor',
	)
);

$babl_vars['--babl-cr-gap'] = min( 60, absint( babl_attr( $babl_a, 'gap', 16 ) ) ) . 'px';

$babl_allowed = array(
	'a'      => array(
		'href'   => true,
		'rel'    => true,
		'target' => true,
	),
	'span'   => array(
		'class'       => true,
		'aria-hidden' => true,
	),
	'strong' => array(),
	'b'      => array(),
	'em'     => array(),
	'i'      => array(),
	'br'     => array(),
	'code'   => array(),
	'mark'   => array(),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-cr', 'babl-cr--' . $babl_layout, 'babl-cr--' . $babl_align ), $babl_vars ) ); ?>>
	<?php if ( '' !== trim( wp_strip_all_tags( $babl_text ) ) ) : ?>
		<p class="babl-cr__text"><?php echo wp_kses( $babl_text, $babl_allowed ); ?></p>
	<?php endif; ?>
	<?php if ( $babl_links ) : ?>
		<nav class="babl-cr__links" aria-label="<?php esc_attr_e( 'Footer links', 'bright-addons-blocks-library' ); ?>">
			<?php echo wp_kses( implode( $babl_sep, $babl_links ), $babl_allowed ); ?>
		</nav>
	<?php endif; ?>
</div>
