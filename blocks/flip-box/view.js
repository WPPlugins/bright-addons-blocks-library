/**
 * Flip Box: tap to flip on touch screens (hover covers mouse users).
 */
( function () {
	'use strict';

	function init() {
		document.querySelectorAll( '.babl-flip:not([data-babl-ready])' ).forEach( function ( box ) {
			box.setAttribute( 'data-babl-ready', '1' );
			box.addEventListener( 'click', function ( e ) {
				if ( e.target.closest( 'a' ) ) {
					return;
				}
				if ( window.matchMedia && window.matchMedia( '(hover: none)' ).matches ) {
					box.classList.toggle( 'is-flipped' );
				}
			} );
			box.addEventListener( 'keydown', function ( e ) {
				if ( 'Enter' === e.key || ' ' === e.key ) {
					if ( e.target === box ) {
						e.preventDefault();
						box.classList.toggle( 'is-flipped' );
					}
				}
			} );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
