/**
 * Shared carousel (Post Carousel, Timeline): arrows, dots, autoplay and keyboard on a
 * scroll-snap row. Without this script the row still scrolls with touch, trackpad and keys.
 */
( function () {
	'use strict';

	function setup( root ) {
		var track = root.querySelector( '.babl-car__track' );
		if ( ! track || track.children.length < 2 ) {
			return;
		}
		var dots = root.querySelector( '.babl-car__dots' );
		var prev = root.querySelector( '.babl-car__prev' );
		var next = root.querySelector( '.babl-car__next' );
		var loop = 'false' !== root.getAttribute( 'data-loop' );
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		var timer = null;

		function items() {
			return Array.prototype.filter.call( track.children, function ( el ) {
				return ! el.hidden && el.offsetParent !== null;
			} );
		}
		function step() {
			var list = items();
			return list.length > 1 ? list[ 1 ].offsetLeft - list[ 0 ].offsetLeft : track.clientWidth;
		}
		function perView() {
			return Math.max( 1, Math.round( ( track.clientWidth + 1 ) / step() ) );
		}
		function pages() {
			return Math.max( 1, items().length - perView() + 1 );
		}
		function current() {
			return Math.min( pages() - 1, Math.round( track.scrollLeft / step() ) );
		}
		function go( index ) {
			var total = pages();
			if ( index >= total ) {
				index = loop ? 0 : total - 1;
			} else if ( index < 0 ) {
				index = loop ? total - 1 : 0;
			}
			track.scrollTo( { left: index * step(), behavior: reduce ? 'auto' : 'smooth' } );
		}
		function update() {
			var active = current();
			var total = pages();
			if ( dots ) {
				Array.prototype.forEach.call( dots.children, function ( dot, i ) {
					dot.setAttribute( 'aria-current', i === active ? 'true' : 'false' );
				} );
			}
			if ( ! loop ) {
				if ( prev ) {
					prev.disabled = active <= 0;
				}
				if ( next ) {
					next.disabled = active >= total - 1;
				}
			}
			root.classList.toggle( 'is-static', total < 2 );
		}
		function renderDots() {
			if ( dots ) {
				dots.innerHTML = '';
				for ( var i = 0; i < pages(); i++ ) {
					var dot = document.createElement( 'button' );
					dot.type = 'button';
					dot.className = 'babl-car__dot';
					dot.setAttribute( 'aria-label', String( i + 1 ) );
					dot.addEventListener( 'click', go.bind( null, i ) );
					dots.appendChild( dot );
				}
			}
			update();
		}
		function stop() {
			window.clearInterval( timer );
			timer = null;
		}
		function start() {
			if ( reduce || 'true' !== root.getAttribute( 'data-autoplay' ) ) {
				return;
			}
			stop();
			timer = window.setInterval( function () {
				go( current() + 1 );
			}, parseInt( root.getAttribute( 'data-interval' ), 10 ) || 5000 );
		}

		if ( prev ) {
			prev.addEventListener( 'click', function () {
				go( current() - 1 );
			} );
		}
		if ( next ) {
			next.addEventListener( 'click', function () {
				go( current() + 1 );
			} );
		}
		var scrollTimer;
		track.addEventListener( 'scroll', function () {
			window.clearTimeout( scrollTimer );
			scrollTimer = window.setTimeout( update, 80 );
		}, { passive: true } );
		track.addEventListener( 'keydown', function ( event ) {
			if ( 'ArrowRight' === event.key || 'ArrowLeft' === event.key ) {
				event.preventDefault();
				go( current() + ( 'ArrowRight' === event.key ? 1 : -1 ) );
			}
		} );
		root.addEventListener( 'mouseenter', stop );
		root.addEventListener( 'mouseleave', start );
		root.addEventListener( 'focusin', stop );
		root.addEventListener( 'focusout', start );
		var resizeTimer;
		window.addEventListener( 'resize', function () {
			window.clearTimeout( resizeTimer );
			resizeTimer = window.setTimeout( renderDots, 150 );
		} );
		renderDots();
		start();
	}

	function init() {
		document.querySelectorAll( '[data-babl-carousel]:not([data-babl-car-ready])' ).forEach( function ( root ) {
			root.setAttribute( 'data-babl-car-ready', '1' );
			setup( root );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
