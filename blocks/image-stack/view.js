/**
 * Image Stack: shows the layers one by one when the stack scrolls into view.
 * Without this script (or with reduced motion) every layer is simply visible.
 */
( function () {
	'use strict';

	function setup( root ) {
		root.setAttribute( 'data-babl-ready', '1' );
		if ( root.classList.contains( 'babl-is--enter-none' ) || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
			return;
		}
		root.classList.add( 'is-ready' );
		var io = new window.IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					io.disconnect();
					// Next frame, so the hidden start state is painted first.
					window.requestAnimationFrame( function () {
						root.classList.add( 'is-visible' );
					} );
				}
			} );
		}, { threshold: 0.2 } );
		io.observe( root );
	}

	function init() {
		document.querySelectorAll( '.babl-is:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
