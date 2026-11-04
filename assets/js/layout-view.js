/**
 * Section and Column: full-width sections and entrance animations.
 *
 * Full width / 100% width sections are measured and pulled out to the edges
 * of the window, whatever container the theme puts them in.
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

	function stretch() {
		var sections = document.querySelectorAll( '.babl-section.is-stretched' );
		var viewport = document.documentElement.clientWidth;
		Array.prototype.forEach.call( sections, function ( el ) {
			if ( el.closest( '.babl-column' ) || el.closest( '.babl-nav__mega' ) ) {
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
		init();
		window.addEventListener( 'resize', onResize );
		window.addEventListener( 'load', stretch );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
