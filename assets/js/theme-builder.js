/**
 * Bright Addons for Gutenberg Blocks – sticky site header.
 *
 * "sticky": the header stays at the top and gets a shadow once the page scrolls.
 * "smart": the header also slides away while scrolling down and comes back
 * when scrolling up.
 */
( function () {
	'use strict';

	function start() {
		var header = document.getElementById( 'babl-site-header' );
		if ( ! header || header.getAttribute( 'data-babl-ready' ) ) {
			return;
		}
		header.setAttribute( 'data-babl-ready', '1' );
		var smart = 'smart' === header.getAttribute( 'data-babl-sticky' );
		var last = 0;
		var waiting = false;

		function update() {
			var y = window.pageYOffset || document.documentElement.scrollTop || 0;
			waiting = false;
			header.classList.toggle( 'is-scrolled', y > 10 );
			if ( smart ) {
				var down = y > last && y > header.offsetHeight;
				var focused = header.contains( document.activeElement );
				header.classList.toggle( 'is-hidden', down && ! focused );
			}
			last = y;
		}

		window.addEventListener( 'scroll', function () {
			if ( ! waiting ) {
				waiting = true;
				window.requestAnimationFrame( update );
			}
		}, { passive: true } );
		header.addEventListener( 'focusin', function () {
			header.classList.remove( 'is-hidden' );
		} );
		update();
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
