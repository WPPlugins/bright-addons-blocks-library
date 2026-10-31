/**
 * Recipe Card: shows the print button (it needs JavaScript) and prints only
 * the recipe the button belongs to (see the print styles in style.css).
 */
( function () {
	'use strict';

	function cleanUp() {
		document.body.classList.remove( 'babl-rc-printing' );
		document.querySelectorAll( '.babl-rc.is-printing, .babl-rc-path' ).forEach( function ( el ) {
			el.classList.remove( 'is-printing', 'babl-rc-path' );
		} );
	}

	function init() {
		if ( typeof window.print !== 'function' ) {
			return;
		}
		document.querySelectorAll( '.babl-rc [data-babl-rc-print]:not([data-babl-ready])' ).forEach( function ( button ) {
			var card = button.closest( '.babl-rc' );
			button.setAttribute( 'data-babl-ready', '1' );
			if ( ! card ) {
				return;
			}
			button.hidden = false;
			button.addEventListener( 'click', function () {
				cleanUp();
				document.body.classList.add( 'babl-rc-printing' );
				card.classList.add( 'is-printing' );
				for ( var el = card.parentElement; el && el !== document.body; el = el.parentElement ) {
					el.classList.add( 'babl-rc-path' );
				}
				window.print();
				// Some browsers do not fire afterprint; tidy up once printing returns.
				window.setTimeout( cleanUp, 1000 );
			} );
		} );
	}

	window.addEventListener( 'afterprint', cleanUp );

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
