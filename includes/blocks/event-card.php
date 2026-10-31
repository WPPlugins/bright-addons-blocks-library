<?php
/**
 * Event Card block: date parsing in the site time zone, sorting and Event schema.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Whether the block is rendered for the editor preview (REST block renderer).
 *
 * @return bool
 */
function babl_event_card_is_preview() {
	return defined( 'REST_REQUEST' ) && REST_REQUEST;
}

/**
 * Timestamp from a date-time value (2027-03-18T10:00) in the site time zone, or 0.
 *
 * @param mixed $value Value.
 * @return int
 */
function babl_event_card_time( $value ) {
	$value = is_string( $value ) ? trim( $value ) : '';
	if ( '' === $value || ! preg_match( '/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2})?)?$/', $value ) ) {
		return 0;
	}
	$date = date_create( $value, wp_timezone() );
	return $date ? (int) $date->getTimestamp() : 0;
}

/**
 * The events to show: parsed, without past ones (front end), sorted and limited.
 *
 * @param array $attrs Block attributes.
 * @return array
 */
function babl_event_card_events( $attrs ) {
	$rows      = babl_attr( $attrs, 'events', array() );
	$rows      = is_array( $rows ) ? $rows : array();
	$now       = time();
	$hide_past = (bool) babl_attr( $attrs, 'hidePast', true ) && ! babl_event_card_is_preview();
	$events    = array();

	foreach ( $rows as $index => $row ) {
		if ( ! is_array( $row ) ) {
			continue;
		}
		$title = trim( babl_event_card_str( $row, 'title', '' ) );
		$start = babl_event_card_time( babl_attr( $row, 'start', '' ) );
		$end   = babl_event_card_time( babl_attr( $row, 'end', '' ) );
		if ( '' === $title && ! $start ) {
			continue;
		}
		if ( $end && $end < $start ) {
			$end = 0;
		}
		$ends = $end ? $end : $start;
		$past = $ends && $ends < $now;
		if ( $past && $hide_past ) {
			continue;
		}
		$events[] = array(
			'row'   => $row,
			'index' => $index,
			'title' => $title,
			'start' => $start,
			'end'   => $end,
			'past'  => $past,
		);
	}

	if ( 'manual' !== babl_attr( $attrs, 'sort', 'date' ) ) {
		usort(
			$events,
			static function ( $a, $b ) {
				$x = $a['start'] ? $a['start'] : PHP_INT_MAX;
				$y = $b['start'] ? $b['start'] : PHP_INT_MAX;
				return $x === $y ? $a['index'] - $b['index'] : ( $x < $y ? -1 : 1 );
			}
		);
	}

	$limit = min( 50, absint( babl_attr( $attrs, 'limit', 0 ) ) );
	return $limit ? array_slice( $events, 0, $limit ) : $events;
}

/**
 * Date and time lines for an event.
 *
 * @param array $event     Prepared event.
 * @param bool  $show_time Show the time.
 * @return array Date text and time text.
 */
function babl_event_card_lines( $event, $show_time ) {
	$start = $event['start'];
	$end   = $event['end'];
	if ( ! $start ) {
		return array( '', '' );
	}
	$df   = (string) get_option( 'date_format' );
	$tf   = (string) get_option( 'time_format' );
	$same = ! $end || wp_date( 'Y-m-d', $start ) === wp_date( 'Y-m-d', $end );
	/* translators: 1: start date or time, 2: end date or time. */
	$date = $same ? wp_date( $df, $start ) : sprintf( __( '%1$s – %2$s', 'bright-addons-blocks-library' ), wp_date( $df, $start ), wp_date( $df, $end ) );
	$time = '';
	if ( $show_time ) {
		/* translators: 1: start date or time, 2: end date or time. */
		$time = ( $end && $same ) ? sprintf( __( '%1$s – %2$s', 'bright-addons-blocks-library' ), wp_date( $tf, $start ), wp_date( $tf, $end ) ) : wp_date( $tf, $start );
	}
	return array( (string) $date, (string) $time );
}

/**
 * A photo for the schema when the event has none: the page's featured image, else the site logo or icon.
 *
 * @return string
 */
function babl_event_card_fallback_image() {
	$post = get_post();
	if ( $post && has_post_thumbnail( $post ) ) {
		$url = get_the_post_thumbnail_url( $post, 'full' );
		if ( $url ) {
			return (string) $url;
		}
	}
	$logo = (int) get_theme_mod( 'custom_logo' );
	if ( $logo ) {
		$url = wp_get_attachment_image_url( $logo, 'full' );
		if ( $url ) {
			return (string) $url;
		}
	}
	$icon = get_site_icon_url( 512 );
	return $icon ? (string) $icon : '';
}

/**
 * Event schema (JSON-LD data) for upcoming events that have a date and a place or link.
 *
 * @param array $events Prepared events.
 * @return array Empty when there is nothing to describe.
 */
function babl_event_card_schema( $events ) {
	$graph = array();
	foreach ( $events as $event ) {
		if ( ! $event['start'] || '' === $event['title'] || $event['past'] ) {
			continue;
		}
		$row    = $event['row'];
		$online = (bool) babl_attr( $row, 'online', false );
		$url    = trim( babl_event_card_str( $row, 'url', '' ) );
		$link   = ( '' !== $url && '#' !== $url[0] ) ? esc_url_raw( $url ) : '';
		$place  = trim( wp_strip_all_tags( babl_event_card_str( $row, 'location', '' ) ) );
		if ( ( $online && '' === $link ) || ( ! $online && '' === $place ) ) {
			continue;
		}
		$item = array(
			'@type'               => 'Event',
			'name'                => wp_strip_all_tags( $event['title'] ),
			'startDate'           => wp_date( 'c', $event['start'] ),
			'eventStatus'         => 'https://schema.org/EventScheduled',
			'eventAttendanceMode' => $online ? 'https://schema.org/OnlineEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
			'location'            => $online
				? array(
					'@type' => 'VirtualLocation',
					'url'   => $link,
				)
				: array(
					'@type'   => 'Place',
					'name'    => $place,
					'address' => $place,
				),
		);
		if ( $event['end'] ) {
			$item['endDate'] = wp_date( 'c', $event['end'] );
		}
		$desc = trim( wp_strip_all_tags( babl_event_card_str( $row, 'description', '' ) ) );
		if ( '' !== $desc ) {
			$item['description'] = $desc;
		}
		if ( '' !== $link ) {
			$item['url'] = $link;
		}
		$image = babl_attr( $row, 'image', array() );
		$src   = '';
		if ( is_array( $image ) && ! empty( $image['id'] ) ) {
			$src = (string) wp_get_attachment_image_url( absint( $image['id'] ), 'full' );
		} elseif ( is_array( $image ) && ! empty( $image['url'] ) && is_string( $image['url'] ) ) {
			$src = esc_url_raw( $image['url'] );
		}
		$src = '' !== $src ? $src : babl_event_card_fallback_image();
		if ( '' !== $src ) {
			$item['image'] = array( $src );
		}
		$item['organizer'] = array(
			'@type' => 'Organization',
			'name'  => wp_strip_all_tags( get_bloginfo( 'name' ) ),
			'url'   => home_url( '/' ),
		);
		$graph[] = $item;
	}
	return $graph ? array(
		'@context' => 'https://schema.org',
		'@graph'   => $graph,
	) : array();
}

/**
 * A text attribute as a string ('' for arrays or other non-text values).
 *
 * @param mixed  $attrs   Attributes or a repeater item.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_event_card_str( $attrs, $key, $default = '' ) {
	$value = is_array( $attrs ) ? babl_attr( $attrs, $key, $default ) : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}
