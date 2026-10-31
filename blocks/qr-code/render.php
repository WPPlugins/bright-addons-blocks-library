<?php
/**
 * QR Code – front-end markup. The real code is drawn in the visitor's browser
 * by view.js with the bundled qrcode-generator library (MIT); nothing is sent
 * to an outside service. Until then (and in the editor preview) a preview
 * pattern in the chosen colors and shapes keeps the space.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_content = babl_choice( babl_attr( $babl_a, 'content', 'url' ), array( 'url', 'current', 'text', 'email', 'phone', 'sms', 'wifi', 'vcard' ), 'url' );
$babl_is_rest = defined( 'REST_REQUEST' ) && REST_REQUEST;

$babl_data = babl_qr_code_payload( $babl_a, $babl_content );
$babl_data = function_exists( 'mb_substr' ) ? mb_substr( $babl_data, 0, 1200 ) : substr( $babl_data, 0, 1200 );

if ( '' === $babl_data && 'current' !== $babl_content ) {
	if ( $babl_is_rest ) {
		echo '<p class="babl-qr__note">' . esc_html__( 'Fill in what the QR code should open.', 'bright-addons-blocks-library' ) . '</p>';
	}
	return;
}

$babl_logo_m = babl_attr( $babl_a, 'logo', array() );
$babl_logo   = '';
if ( is_array( $babl_logo_m ) ) {
	$babl_logo_id = isset( $babl_logo_m['id'] ) ? absint( $babl_logo_m['id'] ) : 0;
	if ( $babl_logo_id && wp_attachment_is_image( $babl_logo_id ) ) {
		$babl_logo = (string) wp_get_attachment_image_url( $babl_logo_id, 'medium' );
	} elseif ( ! empty( $babl_logo_m['url'] ) ) {
		$babl_logo = (string) $babl_logo_m['url'];
	}
}
$babl_logo = esc_url_raw( $babl_logo, array( 'http', 'https' ) );

$babl_margin = max( 0, min( 8, absint( babl_attr( $babl_a, 'margin', 2 ) ) ) );
$babl_size   = max( 80, min( 800, absint( babl_attr( $babl_a, 'size', 220 ) ) ) );
$babl_dots   = babl_choice( babl_attr( $babl_a, 'dots', 'rounded' ), array( 'square', 'rounded', 'dots' ), 'rounded' );
$babl_eyes   = babl_choice( babl_attr( $babl_a, 'eyes', 'rounded' ), array( 'square', 'rounded', 'circle' ), 'rounded' );
$babl_level  = babl_choice( babl_attr( $babl_a, 'level', 'M' ), array( 'L', 'M', 'Q', 'H' ), 'M' );
$babl_dark   = babl_color( babl_attr( $babl_a, 'dark' ) );
$babl_dark   = '' !== $babl_dark ? $babl_dark : '#14122b';
$babl_eye    = babl_color( babl_attr( $babl_a, 'eyeColor' ) );
$babl_eye    = '' !== $babl_eye ? $babl_eye : '#6f4efb';
$babl_light  = babl_color( babl_attr( $babl_a, 'light' ) );
$babl_light  = '' !== $babl_light ? $babl_light : '#ffffff';
$babl_label  = trim( (string) babl_attr( $babl_a, 'label' ) );
$babl_label  = '' !== $babl_label ? $babl_label : __( 'QR code', 'bright-addons-blocks-library' );
$babl_cap    = trim( (string) babl_attr( $babl_a, 'caption' ) );
$babl_dl     = (bool) babl_attr( $babl_a, 'download', false );
$babl_dl_t   = trim( (string) babl_attr( $babl_a, 'downloadText' ) );
$babl_dl_t   = '' !== $babl_dl_t ? $babl_dl_t : __( 'Download QR code', 'bright-addons-blocks-library' );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );

$babl_config = array(
	'data'    => $babl_data,
	'current' => 'current' === $babl_content,
	'level'   => '' !== $babl_logo ? 'H' : $babl_level,
	'margin'  => $babl_margin,
	'dots'    => $babl_dots,
	'eyes'    => $babl_eyes,
	'logo'    => $babl_logo,
	'logoPct' => max( 10, min( 28, absint( babl_attr( $babl_a, 'logoSize', 22 ) ) ) ),
	'format'  => 'svg' === babl_attr( $babl_a, 'downloadFormat', 'png' ) ? 'svg' : 'png',
	'file'    => sanitize_file_name( get_bloginfo( 'name' ) . '-qr-code' ),
);

$babl_vars                   = babl_color_vars(
	$babl_a,
	array(
		'--babl-qr-caption' => 'captionColor',
		'--babl-accent'     => 'accent',
	)
);
$babl_vars['--babl-qr-dark']  = $babl_dark;
$babl_vars['--babl-qr-eye']   = $babl_eye;
$babl_vars['--babl-qr-light'] = $babl_light;
$babl_vars['--babl-qr-size']  = $babl_size . 'px';

$babl_classes = array( 'babl-qr', 'babl-qr--' . $babl_align, babl_attr( $babl_a, 'frame', true ) ? 'has-frame' : '' );
$babl_preview = babl_qr_code_preview( 'current' === $babl_content ? 'current' : $babl_data, $babl_margin, $babl_dots, $babl_eyes );
$babl_svg_ok  = array(
	'svg'    => array(
		'class'       => true,
		'xmlns'       => true,
		'viewbox'     => true,
		'aria-hidden' => true,
		'focusable'   => true,
	),
	'g'      => array( 'class' => true ),
	'rect'   => array(
		'class'        => true,
		'x'            => true,
		'y'            => true,
		'width'        => true,
		'height'       => true,
		'rx'           => true,
		'fill'         => true,
		'stroke-width' => true,
	),
	'circle' => array(
		'cx'           => true,
		'cy'           => true,
		'r'            => true,
		'fill'         => true,
		'stroke-width' => true,
	),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, array( 'data-config' => wp_json_encode( $babl_config ) ) ) ); ?>>
	<div class="babl-qr__box">
		<div class="babl-qr__code" role="img" aria-label="<?php echo esc_attr( $babl_label ); ?>">
			<?php echo wp_kses( $babl_preview, $babl_svg_ok ); ?>
		</div>
		<?php if ( '' !== $babl_cap ) : ?>
			<p class="babl-qr__caption"><?php echo babl_kses( $babl_cap ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- babl_kses() runs wp_kses. ?></p>
		<?php endif; ?>
	</div>
	<?php if ( 'url' === $babl_content ) : ?>
		<noscript><a class="babl-qr__fallback" href="<?php echo esc_url( $babl_data ); ?>"><?php echo esc_html( $babl_data ); ?></a></noscript>
	<?php endif; ?>
	<?php if ( $babl_dl ) : ?>
		<button type="button" class="babl-btn babl-qr__download"<?php echo $babl_is_rest ? '' : ' hidden'; ?>><?php babl_the_icon( 'download' ); ?><span><?php echo esc_html( $babl_dl_t ); ?></span></button>
	<?php endif; ?>
</div>
