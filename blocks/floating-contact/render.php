<?php
/**
 * Floating Contact – contact buttons fixed to a corner of the screen.
 *
 * In the editor preview (a REST request) the buttons are shown in place,
 * so they do not cover the editor.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a        = $attributes;
$babl_channels = array(
	'whatsapp'  => array( 'WhatsApp', 'brand-whatsapp', '#25d366', true ),
	'phone'     => array( __( 'Phone', 'bright-addons-blocks-library' ), 'phone', '#6f4efb', false ),
	'sms'       => array( __( 'Text message', 'bright-addons-blocks-library' ), 'message-square', '#f59e0b', false ),
	'email'     => array( __( 'Email', 'bright-addons-blocks-library' ), 'mail', '#ea4335', false ),
	'messenger' => array( 'Messenger', 'brand-messenger', '#0084ff', true ),
	'telegram'  => array( 'Telegram', 'brand-telegram', '#229ed9', true ),
	'custom'    => array( __( 'Custom link', 'bright-addons-blocks-library' ), 'link', '#14122b', true ),
);
$babl_preview  = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_items    = babl_attr( $babl_a, 'items', array() );
$babl_items    = is_array( $babl_items ) ? $babl_items : array();
$babl_new_tab  = (bool) babl_attr( $babl_a, 'newTab', true );
$babl_buttons  = array();

foreach ( $babl_items as $babl_item ) {
	if ( ! is_array( $babl_item ) ) {
		continue;
	}
	$babl_channel = babl_choice( babl_attr( $babl_item, 'channel', 'custom' ), array_keys( $babl_channels ), 'custom' );
	$babl_value   = trim( (string) babl_attr( $babl_item, 'value', '' ) );
	$babl_message = trim( (string) babl_attr( $babl_item, 'message', '' ) );
	$babl_url     = '';
	switch ( $babl_channel ) {
		case 'whatsapp':
			$babl_digits = preg_replace( '/\D+/', '', $babl_value );
			$babl_url    = '' === $babl_digits ? '' : 'https://wa.me/' . $babl_digits . ( '' !== $babl_message ? '?text=' . rawurlencode( $babl_message ) : '' );
			break;
		case 'phone':
		case 'sms':
			$babl_number = preg_replace( '/[^\d+]+/', '', $babl_value );
			if ( '' !== $babl_number ) {
				$babl_url = 'phone' === $babl_channel ? 'tel:' . $babl_number : 'sms:' . $babl_number . ( '' !== $babl_message ? '?body=' . rawurlencode( $babl_message ) : '' );
			}
			break;
		case 'email':
			$babl_email = sanitize_email( $babl_value );
			$babl_url   = '' === $babl_email ? '' : 'mailto:' . $babl_email . ( '' !== $babl_message ? '?subject=' . rawurlencode( $babl_message ) : '' );
			break;
		case 'messenger':
		case 'telegram':
			// A username, or the last part of a pasted profile address.
			$babl_user = trim( $babl_value, " \t\n\r\0\x0B/@" );
			if ( false !== strpos( $babl_user, '/' ) ) {
				$babl_parts = explode( '/', $babl_user );
				$babl_user  = (string) end( $babl_parts );
			}
			$babl_user = preg_replace( '/[^A-Za-z0-9._-]+/', '', (string) strtok( $babl_user, '?#' ) );
			if ( '' !== $babl_user ) {
				$babl_url = ( 'messenger' === $babl_channel ? 'https://m.me/' : 'https://t.me/' ) . rawurlencode( $babl_user );
			}
			break;
		default:
			$babl_url = trim( (string) babl_attr( $babl_item, 'link', '' ) );
	}
	$babl_url = esc_url( $babl_url, array( 'https', 'http', 'tel', 'sms', 'mailto' ) );
	if ( '' === $babl_url ) {
		continue;
	}
	$babl_label     = trim( (string) babl_attr( $babl_item, 'label', '' ) );
	$babl_icon      = (string) babl_attr( $babl_item, 'icon', '' );
	$babl_buttons[] = array(
		'channel' => $babl_channel,
		'url'     => $babl_url,
		'label'   => '' !== $babl_label ? $babl_label : $babl_channels[ $babl_channel ][0],
		'icon'    => '' !== $babl_icon && '' !== babl_icon( $babl_icon ) ? $babl_icon : $babl_channels[ $babl_channel ][1],
		'color'   => babl_color( babl_attr( $babl_item, 'color', '' ) ),
		'web'     => $babl_channels[ $babl_channel ][3],
	);
}

if ( ! $babl_buttons ) {
	if ( $babl_preview && current_user_can( 'edit_posts' ) ) {
		echo '<div ' . wp_kses_data( babl_wrapper( array( 'babl-fc-note' ) ) ) . '>' . esc_html__( 'Add a button with a number, address or link to show the floating contact buttons.', 'bright-addons-blocks-library' ) . '</div>';
	}
	return;
}

$babl_mode     = 'stack' === babl_attr( $babl_a, 'mode', 'toggle' ) ? 'stack' : 'toggle';
$babl_position = 'left' === babl_attr( $babl_a, 'position', 'right' ) ? 'left' : 'right';
$babl_labels   = babl_choice( babl_attr( $babl_a, 'labels', 'hover' ), array( 'hover', 'always', 'never' ), 'hover' );
$babl_delay    = max( 0, min( 120, absint( babl_attr( $babl_a, 'delay', 0 ) ) ) );
$babl_list_id  = wp_unique_id( 'babl-fc-' );
$babl_main     = trim( (string) babl_attr( $babl_a, 'mainLabel', '' ) );
$babl_main     = '' !== $babl_main ? $babl_main : __( 'Contact us', 'bright-addons-blocks-library' );
$babl_main_ico = (string) babl_attr( $babl_a, 'mainIcon', 'message-square' );
$babl_main_ico = '' !== babl_icon( $babl_main_ico ) ? $babl_main_ico : 'message-square';

$babl_classes = array( 'babl-fc', 'babl-fc--' . $babl_mode, 'babl-fc--' . $babl_position, 'babl-fc--labels-' . $babl_labels );
if ( babl_attr( $babl_a, 'pulse', true ) ) {
	$babl_classes[] = 'has-pulse';
}
if ( $babl_preview ) {
	$babl_classes[] = 'is-preview';
	if ( 'toggle' === $babl_mode ) {
		$babl_classes[] = 'is-open';
	}
} elseif ( $babl_delay > 0 ) {
	$babl_classes[] = 'is-waiting';
}
$babl_vars                  = babl_color_vars(
	$babl_a,
	array(
		'--babl-fc-main'     => 'mainColor',
		'--babl-fc-text'     => 'iconColor',
		'--babl-fc-label'    => 'labelColor',
		'--babl-fc-label-bg' => 'labelBg',
	)
);
$babl_vars['--babl-fc-x']    = min( 200, absint( babl_attr( $babl_a, 'offsetX', 24 ) ) ) . 'px';
$babl_vars['--babl-fc-y']    = min( 300, absint( babl_attr( $babl_a, 'offsetY', 24 ) ) ) . 'px';
$babl_vars['--babl-fc-size'] = max( 40, min( 80, absint( babl_attr( $babl_a, 'size', 56 ) ) ) ) . 'px';
$babl_vars['--babl-fc-z']    = max( 1, min( 2147483000, absint( babl_attr( $babl_a, 'zIndex', 9990 ) ) ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, array( 'data-delay' => (string) $babl_delay ) ) ); ?>>
	<?php if ( $babl_preview ) : ?>
		<p class="babl-fc__note"><?php babl_the_icon( 'info' ); ?><?php esc_html_e( 'Shows fixed in the corner on your site', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
	<ul class="babl-fc__list" id="<?php echo esc_attr( $babl_list_id ); ?>">
		<?php foreach ( $babl_buttons as $babl_button ) : ?>
			<li class="babl-fc__item" style="<?php echo esc_attr( '--babl-fc-brand:' . $babl_channels[ $babl_button['channel'] ][2] . ( $babl_button['color'] ? ';--babl-fc-color:' . $babl_button['color'] : '' ) ); ?>">
				<a class="babl-fc__button babl-fc__button--<?php echo esc_attr( $babl_button['channel'] ); ?>" href="<?php echo esc_url( $babl_button['url'], array( 'https', 'http', 'tel', 'sms', 'mailto' ) ); ?>" aria-label="<?php echo esc_attr( $babl_button['label'] ); ?>"<?php echo $babl_button['web'] && $babl_new_tab ? ' target="_blank" rel="noopener noreferrer nofollow"' : ''; ?>>
					<span class="babl-fc__label" aria-hidden="true"><?php echo esc_html( $babl_button['label'] ); ?></span>
					<span class="babl-fc__icon"><?php babl_the_icon( $babl_button['icon'] ); ?></span>
				</a>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php if ( 'toggle' === $babl_mode ) : ?>
		<button type="button" class="babl-fc__button babl-fc__main" aria-expanded="<?php echo $babl_preview ? 'true' : 'false'; ?>" aria-controls="<?php echo esc_attr( $babl_list_id ); ?>" aria-label="<?php echo esc_attr( $babl_main ); ?>">
			<span class="babl-fc__label" aria-hidden="true"><?php echo esc_html( $babl_main ); ?></span>
			<span class="babl-fc__icon babl-fc__icon--open"><?php babl_the_icon( $babl_main_ico ); ?></span>
			<span class="babl-fc__icon babl-fc__icon--close"><?php babl_the_icon( 'x' ); ?></span>
		</button>
	<?php endif; ?>
</div>
