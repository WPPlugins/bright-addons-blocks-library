<?php
/**
 * Contact Info – server helpers.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Automatic link for a contact item.
 *
 * @param string $type  Item type.
 * @param string $value Item value.
 * @return string
 */
function babl_contact_info_link( $type, $value ) {
	$value = trim( $value );
	switch ( $type ) {
		case 'phone':
			$number = preg_replace( '/[^\d+]+/', '', $value );
			return strlen( $number ) >= 3 ? 'tel:' . $number : '';
		case 'email':
			$email = sanitize_email( $value );
			return is_email( $email ) ? 'mailto:' . $email : '';
		case 'website':
			if ( '' === $value ) {
				return '';
			}
			return preg_match( '#^https?://#i', $value ) ? $value : 'https://' . $value;
		case 'whatsapp':
			$number = preg_replace( '/\D+/', '', $value );
			return strlen( $number ) >= 6 ? 'https://wa.me/' . $number : '';
		case 'address':
			$query = preg_replace( '/\s+/', ' ', $value );
			return '' !== $query ? 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( $query ) : '';
	}
	return '';
}
