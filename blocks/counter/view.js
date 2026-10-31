/**
 * Counter: count up when the number scrolls into view.
 */
( function () {
	'use strict';

	function format( value, decimals, separator ) {
		var parts = value.toFixed( decimals ).split( '.' );
		if ( separator ) {
			parts[ 0 ] = parts[ 0 ].replace( /\B(?=(\d{3})+(?!\d))/g, separator );
		}
		return parts.join( '.' );
	}

	function run( el ) {
		var start = parseFloat( el.getAttribute( 'data-start' ) ) || 0;
		var end = parseFloat( el.getAttribute( 'data-end' ) ) || 0;
		var decimals = parseInt( el.getAttribute( 'data-decimals' ), 10 ) || 0;
		var separator = el.getAttribute( 'data-separator' ) || '';
		var duration = parseInt( el.getAttribute( 'data-duration' ), 10 ) || 2000;
		var t0 = null;
		function step( now ) {
			if ( null === t0 ) {
				t0 = now;
			}
			var p = Math.min( 1, ( now - t0 ) / duration );
			var eased = 1 - Math.pow( 1 - p, 3 );
			el.textContent = format( start + ( end - start ) * eased, decimals, separator );
			if ( p < 1 ) {
				window.requestAnimationFrame( step );
			}
		}
		window.requestAnimationFrame( step );
	}

	function init() {
		var items = document.querySelectorAll( '.babl-counter__value:not([data-babl-ready])' );
		if ( ! items.length ) {
			return;
		}
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( reduce || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					io.unobserve( entry.target );
					run( entry.target );
				}
			} );
		}, { threshold: 0.4 } );
		items.forEach( function ( el ) {
			el.setAttribute( 'data-babl-ready', '1' );
			el.textContent = format( parseFloat( el.getAttribute( 'data-start' ) ) || 0, parseInt( el.getAttribute( 'data-decimals' ), 10 ) || 0, el.getAttribute( 'data-separator' ) || '' );
			io.observe( el );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
