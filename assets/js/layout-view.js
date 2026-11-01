/**
 * Section and Column: entrance animations.
 *
 * Elements with .babl-anim are hidden only after this script runs and only
 * when they are below the fold, so content never stays hidden without
 * JavaScript and nothing above the fold flickers.
 */
( function () {
	'use strict';

	function init() {
		var items = document.querySelectorAll( '.babl-anim' );
		if ( ! items.length ) {
			return;
		}
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( reduce || ! ( 'IntersectionObserver' in window ) ) {
			return;
		}
		var observer = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( entry ) {
					if ( ! entry.isIntersecting ) {
						return;
					}
					var el = entry.target;
					observer.unobserve( el );
					el.classList.add( 'is-shown' );
					// Two frames so the hidden state is painted before the transition starts.
					window.requestAnimationFrame( function () {
						window.requestAnimationFrame( function () {
							el.classList.remove( 'is-waiting' );
						} );
					} );
				} );
			},
			{ rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
		);
		var fold = window.innerHeight || document.documentElement.clientHeight;
		Array.prototype.forEach.call( items, function ( el ) {
			if ( el.getBoundingClientRect().top < fold * 0.92 ) {
				return; // Already visible on load: leave it alone.
			}
			el.classList.add( 'is-waiting' );
			observer.observe( el );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
