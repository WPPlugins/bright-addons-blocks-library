/**
 * Progress Bars: fill the bars when they scroll into view.
 */
( function () {
	'use strict';

	function init() {
		var blocks = document.querySelectorAll( '.babl-progress:not([data-babl-ready])' );
		if ( ! blocks.length || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
			return;
		}
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					io.unobserve( entry.target );
					window.requestAnimationFrame( function () {
						entry.target.classList.remove( 'is-waiting' );
					} );
				}
			} );
		}, { threshold: 0.3 } );
		blocks.forEach( function ( block ) {
			block.setAttribute( 'data-babl-ready', '1' );
			block.classList.add( 'is-waiting' );
			io.observe( block );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
