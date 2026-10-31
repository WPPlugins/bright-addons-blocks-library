/**
 * Countdown Timer: tick every second.
 */
( function () {
	'use strict';

	function pad( n ) {
		return n < 10 ? '0' + n : String( n );
	}

	function setup( root ) {
		var end = parseInt( root.getAttribute( 'data-end' ), 10 ) * 1000;
		var units = root.querySelector( '.babl-countdown__units' );
		var done = root.querySelector( '.babl-countdown__done' );
		var nums = {};
		root.querySelectorAll( '.babl-countdown__num' ).forEach( function ( el ) {
			nums[ el.getAttribute( 'data-unit' ) ] = el;
		} );
		function tick() {
			var left = Math.max( 0, Math.floor( ( end - Date.now() ) / 1000 ) );
			var values = {
				days: Math.floor( left / 86400 ),
				hours: Math.floor( ( left % 86400 ) / 3600 ),
				minutes: Math.floor( ( left % 3600 ) / 60 ),
				seconds: left % 60,
			};
			if ( ! nums.days ) {
				values.hours += values.days * 24;
			}
			Object.keys( nums ).forEach( function ( key ) {
				nums[ key ].textContent = pad( values[ key ] );
			} );
			if ( left <= 0 ) {
				if ( units ) {
					units.hidden = true;
				}
				if ( done ) {
					done.hidden = false;
				}
				window.clearInterval( timer );
			}
		}
		var timer = window.setInterval( tick, 1000 );
		tick();
	}

	function init() {
		document.querySelectorAll( '.babl-countdown:not([data-babl-ready])' ).forEach( function ( root ) {
			root.setAttribute( 'data-babl-ready', '1' );
			setup( root );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
