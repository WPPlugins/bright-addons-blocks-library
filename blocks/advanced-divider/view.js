/**
 * Advanced Divider: draws the lines when the divider first scrolls into view.
 * The lines are only hidden after this script runs, so they always show without it.
 */
( function () {
	'use strict';

	function reducedMotion() {
		return window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	}

	function show( el ) {
		window.requestAnimationFrame( function () {
			el.classList.add( 'is-visible' );
		} );
	}

	function init() {
		var items = document.querySelectorAll( '.babl-divider--grow:not([data-babl-ready])' );
		if ( ! items.length || reducedMotion() || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		var observer = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					observer.unobserve( entry.target );
					show( entry.target );
				}
			} );
		}, { threshold: 0.2 } );
		Array.prototype.forEach.call( items, function ( el ) {
			el.setAttribute( 'data-babl-ready', '1' );
			el.classList.add( 'is-ready' );
			observer.observe( el );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
