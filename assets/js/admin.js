/**
 * Bright Addons for Gutenberg Blocks – settings page: "switch all on/off" buttons.
 */
( function () {
	'use strict';
	document.querySelectorAll( '[data-babl-all]' ).forEach( function ( button ) {
		button.addEventListener( 'click', function () {
			var on = 'on' === button.getAttribute( 'data-babl-all' );
			document.querySelectorAll( '.babl-admin__switch' ).forEach( function ( box ) {
				box.checked = on;
			} );
		} );
	} );
}() );
