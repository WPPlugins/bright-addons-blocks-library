<?php
/**
 * QR Code block: the text stored in the code and the preview pattern.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * One line of text: line breaks become spaces, ends trimmed.
 *
 * @param mixed $value Value.
 * @return string
 */
function babl_qr_code_line( $value ) {
	return trim( (string) preg_replace( '/[\r\n]+/', ' ', (string) $value ) );
}

/**
 * Escape a value for the Wi-Fi / vCard formats.
 *
 * @param string $value Value.
 * @return string
 */
function babl_qr_code_field( $value ) {
	return str_replace( array( '\\', ';', ',', ':', '"' ), array( '\\\\', '\\;', '\\,', '\\:', '\\"' ), $value );
}

/**
 * The text stored in the code.
 *
 * @param array  $a    Block attributes.
 * @param string $type Content type.
 * @return string
 */
function babl_qr_code_payload( $a, $type ) {
	switch ( $type ) {
		case 'text':
			return (string) babl_attr( $a, 'text' );
		case 'email':
			$query   = array();
			$subject = babl_qr_code_line( babl_attr( $a, 'subject' ) );
			$body    = (string) babl_attr( $a, 'message' );
			if ( '' !== $subject ) {
				$query[] = 'subject=' . rawurlencode( $subject );
			}
			if ( '' !== trim( $body ) ) {
				$query[] = 'body=' . rawurlencode( $body );
			}
			$email = sanitize_email( (string) babl_attr( $a, 'email' ) );
			return '' === $email ? '' : 'mailto:' . $email . ( $query ? '?' . implode( '&', $query ) : '' );
		case 'phone':
		case 'sms':
			$phone = preg_replace( '/[^0-9+]/', '', (string) babl_attr( $a, 'phone' ) );
			if ( '' === $phone ) {
				return '';
			}
			return 'phone' === $type ? 'tel:' . $phone : 'SMSTO:' . $phone . ':' . babl_qr_code_line( babl_attr( $a, 'message' ) );
		case 'wifi':
			$ssid = babl_qr_code_line( babl_attr( $a, 'ssid' ) );
			if ( '' === $ssid ) {
				return '';
			}
			$security = babl_choice( babl_attr( $a, 'security', 'WPA' ), array( 'WPA', 'WEP', 'nopass' ), 'WPA' );
			$out      = 'WIFI:T:' . $security . ';S:' . babl_qr_code_field( $ssid ) . ';';
			if ( 'nopass' !== $security ) {
				$out .= 'P:' . babl_qr_code_field( babl_qr_code_line( babl_attr( $a, 'password' ) ) ) . ';';
			}
			return $out . ';';
		case 'vcard':
			$rows = array( 'BEGIN:VCARD', 'VERSION:3.0' );
			$name = babl_qr_code_line( babl_attr( $a, 'vcName' ) );
			if ( '' !== $name ) {
				$parts  = preg_split( '/\s+/', $name );
				$last   = count( $parts ) > 1 ? array_pop( $parts ) : '';
				$rows[] = 'N:' . babl_qr_code_field( $last ) . ';' . babl_qr_code_field( implode( ' ', $parts ) ) . ';;;';
				$rows[] = 'FN:' . babl_qr_code_field( $name );
			}
			$map = array(
				'vcOrg'     => 'ORG:',
				'vcTitle'   => 'TITLE:',
				'vcPhone'   => 'TEL;TYPE=CELL:',
				'vcEmail'   => 'EMAIL:',
				'vcUrl'     => 'URL:',
				'vcAddress' => 'ADR:;;',
			);
			foreach ( $map as $key => $prefix ) {
				$value = babl_qr_code_line( babl_attr( $a, $key ) );
				if ( '' !== $value ) {
					$rows[] = $prefix . ( 'vcUrl' === $key ? esc_url_raw( $value ) : babl_qr_code_field( $value ) );
				}
			}
			$rows[] = 'END:VCARD';
			return count( $rows ) > 3 ? implode( "\n", $rows ) : '';
		case 'current':
			return '';
	}
	return esc_url_raw( babl_qr_code_line( babl_attr( $a, 'url' ) ) );
}

/**
 * A preview pattern (not a real, scannable code) in the chosen shapes, used
 * until the script draws the real code and in the editor preview.
 *
 * @param string $seed   Text the pattern is made from.
 * @param int    $margin Quiet border in modules.
 * @param string $dots   Dot style.
 * @param string $eyes   Corner style.
 * @return string SVG markup built from numbers only.
 */
function babl_qr_code_preview( $seed, $margin, $dots, $eyes ) {
	$n     = 25;
	$total = $n + 2 * $margin;
	$state = crc32( $seed ) & 0x7fffffff;
	$body  = '';
	for ( $r = 0; $r < $n; $r++ ) {
		for ( $c = 0; $c < $n; $c++ ) {
			$state = ( $state * 1103515245 + 12345 ) & 0x7fffffff;
			$eye   = ( $r < 8 && $c < 8 ) || ( $r < 8 && $c >= $n - 8 ) || ( $r >= $n - 8 && $c < 8 );
			if ( $eye || ( $state >> 16 ) % 100 >= 46 ) {
				continue;
			}
			$x = $c + $margin;
			$y = $r + $margin;
			if ( 'dots' === $dots ) {
				$body .= '<circle cx="' . ( $x + 0.5 ) . '" cy="' . ( $y + 0.5 ) . '" r="0.45"/>';
			} elseif ( 'rounded' === $dots ) {
				$body .= '<rect x="' . ( $x + 0.05 ) . '" y="' . ( $y + 0.05 ) . '" width="0.9" height="0.9" rx="0.32"/>';
			} else {
				$body .= '<rect x="' . $x . '" y="' . $y . '" width="1" height="1"/>';
			}
		}
	}
	$corners = '';
	foreach ( array( array( 0, 0 ), array( $n - 7, 0 ), array( 0, $n - 7 ) ) as $pos ) {
		$x = $pos[0] + $margin;
		$y = $pos[1] + $margin;
		if ( 'circle' === $eyes ) {
			$corners .= '<circle cx="' . ( $x + 3.5 ) . '" cy="' . ( $y + 3.5 ) . '" r="3" fill="none" stroke-width="1"/><circle cx="' . ( $x + 3.5 ) . '" cy="' . ( $y + 3.5 ) . '" r="1.5"/>';
		} else {
			$round    = 'rounded' === $eyes;
			$corners .= '<rect x="' . ( $x + 0.5 ) . '" y="' . ( $y + 0.5 ) . '" width="6" height="6" rx="' . ( $round ? 1.6 : 0 ) . '" fill="none" stroke-width="1"/>';
			$corners .= '<rect x="' . ( $x + 2 ) . '" y="' . ( $y + 2 ) . '" width="3" height="3" rx="' . ( $round ? 0.9 : 0 ) . '"/>';
		}
	}
	return '<svg class="babl-qr__preview" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' . $total . ' ' . $total . '" aria-hidden="true" focusable="false">'
		. '<rect class="babl-qr__bg" width="' . $total . '" height="' . $total . '"/>'
		. '<g class="babl-qr__dots">' . $body . '</g><g class="babl-qr__eyes">' . $corners . '</g></svg>';
}
