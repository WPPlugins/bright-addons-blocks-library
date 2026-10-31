<?php
/**
 * Site Logo – front-end markup. Uses the site logo (or a chosen image),
 * with the site title as a fallback.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_source  = babl_choice( babl_attr( $babl_a, 'source', 'site' ), array( 'site', 'custom' ), 'site' );
$babl_link_to = babl_choice( babl_attr( $babl_a, 'linkTo', 'home' ), array( 'home', 'custom', 'none' ), 'home' );
$babl_align   = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_fall    = babl_choice( babl_attr( $babl_a, 'fallback', 'title' ), array( 'title', 'none' ), 'title' );
$babl_name    = get_bloginfo( 'name', 'display' );
$babl_tagline = babl_attr( $babl_a, 'showTagline', false ) ? get_bloginfo( 'description', 'display' ) : '';

if ( 'custom' === $babl_source ) {
	$babl_media = babl_attr( $babl_a, 'image', array() );
	$babl_media = is_array( $babl_media ) ? $babl_media : array();
} else {
	$babl_logo_id = (int) get_theme_mod( 'custom_logo' );
	if ( ! $babl_logo_id ) {
		$babl_logo_id = (int) get_option( 'site_logo' );
	}
	$babl_media = $babl_logo_id ? array( 'id' => $babl_logo_id ) : array();
}
$babl_logo = babl_image( $babl_media, 'full', 'babl-sitelogo__img', $babl_name );

$babl_editor = defined( 'REST_REQUEST' ) && REST_REQUEST;
if ( '' === $babl_logo && 'none' === $babl_fall && '' === $babl_tagline ) {
	if ( $babl_editor ) {
		echo '<p class="babl babl-sitelogo__note">' . esc_html__( 'No logo is set. Add one in Appearance, Customize or Site Identity, or choose an image.', 'bright-addons-blocks-library' ) . '</p>';
	}
	return;
}

$babl_href = '';
if ( 'home' === $babl_link_to ) {
	$babl_href = home_url( '/' );
} elseif ( 'custom' === $babl_link_to ) {
	$babl_href = trim( (string) babl_attr( $babl_a, 'linkUrl' ) );
}
$babl_new_tab = 'custom' === $babl_link_to && babl_attr( $babl_a, 'newTab', false );

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-sl-title'   => 'titleColor',
		'--babl-sl-tagline' => 'taglineColor',
	)
);

$babl_vars['--babl-sl-w'] = max( 20, min( 600, absint( babl_attr( $babl_a, 'width', 160 ) ) ) ) . 'px';
$babl_maxh                = min( 300, absint( babl_attr( $babl_a, 'maxHeight', 0 ) ) );
if ( $babl_maxh ) {
	$babl_vars['--babl-sl-maxh'] = $babl_maxh . 'px';
	$babl_vars['--babl-sl-w']    = 'auto';
}
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-sitelogo', 'babl-sitelogo--' . $babl_align ), $babl_vars ) ); ?>>
	<?php if ( '' !== $babl_href ) : ?>
		<a class="babl-sitelogo__link" <?php babl_the_href( $babl_href, $babl_new_tab ); ?><?php echo 'home' === $babl_link_to ? ' rel="home"' : ''; ?>>
	<?php else : ?>
		<span class="babl-sitelogo__link">
	<?php endif; ?>
		<?php if ( '' !== $babl_logo ) : ?>
			<?php echo wp_kses_post( $babl_logo ); ?>
		<?php elseif ( 'title' === $babl_fall ) : ?>
			<span class="babl-sitelogo__title"><?php echo esc_html( $babl_name ); ?></span>
		<?php else : ?>
			<span class="babl-sr-only"><?php echo esc_html( $babl_name ); ?></span>
		<?php endif; ?>
		<?php if ( '' !== $babl_tagline ) : ?>
			<span class="babl-sitelogo__tagline"><?php echo esc_html( $babl_tagline ); ?></span>
		<?php endif; ?>
	<?php if ( '' !== $babl_href ) : ?>
		</a>
	<?php else : ?>
		</span>
	<?php endif; ?>
</div>
