/**
 * Image Comparison: move the divider with the range input (mouse, touch, keyboard).
 */
( function () {
	'use strict';

	function init() {
		document.querySelectorAll( '.babl-compare:not([data-babl-ready])' ).forEach( function ( root ) {
			root.setAttribute( 'data-babl-ready', '1' );
			var range = root.querySelector( '.babl-compare__range' );
			if ( ! range ) {
				return;
			}
			function update() {
				root.style.setProperty( '--babl-pos', range.value + '%' );
			}
			range.addEventListener( 'input', update );
			update();
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
