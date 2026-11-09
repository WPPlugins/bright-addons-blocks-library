/**
 * Entrance animations for every block, Section and Column.
 *
 * Plays each animation once, when at least a little of the block is on screen (blocks that
 * are already visible when the page opens animate right away). The class .is-animating runs
 * the keyframes; when they end it is replaced by .is-done, which leaves no transform behind.
 * While anything animates, <html> gets .babl-anim-running so the page cannot scroll sideways.
 */
( function () {
	'use strict';

	var root = document.documentElement;
	var running = 0;

	function reduced() {
		return !! ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches );
	}

	function finish( el ) {
		if ( el.classList.contains( 'is-done' ) ) {
			return;
		}
		el.classList.remove( 'is-animating' );
		el.classList.add( 'is-done' );
		running = Math.max( 0, running - 1 );
		if ( ! running ) {
			root.classList.remove( 'babl-anim-running' );
		}
	}

	function play( el ) {
		if ( el.classList.contains( 'is-animating' ) || el.classList.contains( 'is-done' ) ) {
			return;
		}
		if ( reduced() ) {
			el.classList.add( 'is-done' );
			return;
		}
		running++;
		root.classList.add( 'babl-anim-running' );
		el.addEventListener( 'animationend', function onEnd( event ) {
			if ( event.target !== el ) {
				return; // An animation of something inside the block.
			}
			el.removeEventListener( 'animationend', onEnd );
			finish( el );
		} );
		el.classList.add( 'is-animating' );
		// Safety net in case animationend never fires (hidden tab, display changes…).
		var style = window.getComputedStyle( el );
		var total = ( parseFloat( style.animationDuration ) || 1 ) + ( parseFloat( style.animationDelay ) || 0 );
		window.setTimeout( function () {
			finish( el );
		}, total * 1000 + 400 );
	}

	function start() {
		root.classList.add( 'babl-anim-ready' );
		var items = Array.prototype.slice.call( document.querySelectorAll( '.babl-anim:not(.is-animating):not(.is-done)' ) );
		if ( ! items.length ) {
			return;
		}
		if ( reduced() || ! ( 'IntersectionObserver' in window ) ) {
			items.forEach( function ( el ) {
				el.classList.add( 'is-done' );
			} );
			return;
		}
		var observer = new IntersectionObserver(
			function ( entries ) {
				entries.forEach( function ( entry ) {
					if ( entry.isIntersecting ) {
						observer.unobserve( entry.target );
						play( entry.target );
					}
				} );
			},
			// Start when the block is a little inside the window, like Elementor.
			{ rootMargin: '0px 0px -5% 0px', threshold: 0 }
		);
		items.forEach( function ( el ) {
			observer.observe( el );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
