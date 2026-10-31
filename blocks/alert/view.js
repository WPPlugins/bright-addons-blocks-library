/**
 * Alert: close button.
 */
( function () {
	'use strict';

	function init() {
		document.querySelectorAll( '.babl-alert__close:not([data-babl-ready])' ).forEach( function ( btn ) {
			btn.setAttribute( 'data-babl-ready', '1' );
			btn.addEventListener( 'click', function () {
				var box = btn.closest( '.babl-alert' );
				if ( ! box ) {
					return;
				}
				box.classList.add( 'is-closing' );
				window.setTimeout( function () {
					box.hidden = true;
				}, 220 );
			} );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
