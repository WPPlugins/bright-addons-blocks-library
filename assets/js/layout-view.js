/**
 * Section and Container: full-width layouts.
 *
 * Full width / 100% width sections are measured and pulled out to the edges
 * of the window, whatever container the theme puts them in.

 * (Entrance animations live in animations.js.)
 */
( function () {
	'use strict';

	function stretch() {
		var sections = document.querySelectorAll( '.babl-section.is-stretched, .babl-con.is-stretched' );
		var viewport = document.documentElement.clientWidth;
		Array.prototype.forEach.call( sections, function ( el ) {
			if ( el.parentElement && el.parentElement.closest( '.babl-column, .babl-con__inner, .babl-nav__mega' ) ) {
				return;
			}
			// Measure where the section would sit inside its container.
			el.style.setProperty( '--bs-stretch-l', '0px' );
			el.style.setProperty( '--bs-stretch-r', '0px' );
			el.style.setProperty( '--bs-stretch-w', '100%' );
			var rect = el.getBoundingClientRect();
			el.style.setProperty( '--bs-stretch-l', ( -rect.left ) + 'px' );
			el.style.setProperty( '--bs-stretch-r', ( rect.right - viewport ) + 'px' );
			el.style.setProperty( '--bs-stretch-w', viewport + 'px' );
		} );
	}

	var resizeTimer = null;
	function onResize() {
		window.clearTimeout( resizeTimer );
		resizeTimer = window.setTimeout( stretch, 120 );
	}

	function start() {
		stretch();
		window.addEventListener( 'resize', onResize );
		window.addEventListener( 'load', stretch );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
