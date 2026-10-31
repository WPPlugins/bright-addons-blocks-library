/**
 * SVG Draw: hides every line with a dash as long as the line itself, then
 * moves the dash back to draw it. Without this script, or with reduced
 * motion, the drawing is simply shown complete.
 */
( function () {
	'use strict';

	var SHAPES = 'path, circle, ellipse, line, polyline, polygon, rect';

	function num( el, name, fallback ) {
		var value = parseFloat( el.getAttribute( name ) );
		return isNaN( value ) ? fallback : value;
	}

	function reducedMotion() {
		return window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	}

	function onVisible( el, callback ) {
		if ( ! ( 'IntersectionObserver' in window ) ) {
			callback();
			return;
		}
		var io = new window.IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					io.disconnect();
					callback();
				}
			} );
		}, { threshold: 0.3 } );
		io.observe( el );
	}

	function setup( el ) {
		el.setAttribute( 'data-babl-ready', '1' );
		if ( reducedMotion() ) {
			return;
		}

		var parts = [];
		var total = 0;
		Array.prototype.forEach.call( el.querySelectorAll( SHAPES ), function ( shape ) {
			var length = 0;
			try {
				length = shape.getTotalLength();
			} catch ( e ) {
				length = 0;
			}
			if ( ! length || ! isFinite( length ) ) {
				return;
			}
			length = Math.ceil( length ) + 1;
			parts.push( { el: shape, length: length } );
			total += length;
		} );
		if ( ! parts.length ) {
			return;
		}

		var trigger = el.getAttribute( 'data-trigger' ) || 'view';
		var duration = num( el, 'data-duration', 2500 );
		var delay = num( el, 'data-delay', 0 );
		var pause = num( el, 'data-pause', 1500 );
		var easing = el.getAttribute( 'data-easing' ) || 'ease-in-out';
		var together = 'together' === el.getAttribute( 'data-order' );
		var loop = 'yes' === el.getAttribute( 'data-loop' );
		var timers = [];

		// Where each line starts and its share of the whole drawing (0 to 1).
		var start = 0;
		parts.forEach( function ( part ) {
			part.from = together ? 0 : start / total;
			part.share = together ? 1 : part.length / total;
			start += part.length;
			part.el.style.strokeDasharray = part.length + ' ' + part.length;
			part.el.style.strokeDashoffset = String( part.length );
		} );
		el.classList.add( 'is-ready' );

		function later( fn, ms ) {
			timers.push( window.setTimeout( fn, ms ) );
		}

		function clearTimers() {
			timers.forEach( window.clearTimeout );
			timers = [];
		}

		function animate( show, time ) {
			clearTimers();
			if ( ! show ) {
				el.classList.remove( 'is-filled' );
			}
			parts.forEach( function ( part ) {
				var d = Math.max( 1, time * part.share );
				var wait = time * ( show ? part.from : 1 - part.from - part.share );
				part.el.style.transition = 'stroke-dashoffset ' + d + 'ms ' + easing + ' ' + Math.max( 0, wait ) + 'ms';
				part.el.style.strokeDashoffset = show ? '0' : String( part.length );
			} );
			if ( show ) {
				later( function () {
					el.classList.add( 'is-filled' );
				}, time );
			}
		}

		function run() {
			animate( true, duration );
			if ( loop ) {
				later( function () {
					animate( false, duration * 0.5 );
					later( run, duration * 0.5 + 200 );
				}, duration + pause );
			}
		}

		if ( 'hover' === trigger ) {
			// Shown complete; hovering (or focusing the link) wipes it and draws it again.
			var replay = function () {
				clearTimers();
				el.classList.remove( 'is-filled' );
				parts.forEach( function ( part ) {
					part.el.style.transition = 'none';
					part.el.style.strokeDashoffset = String( part.length );
				} );
				void el.getBoundingClientRect(); // Apply the reset before drawing starts.
				window.requestAnimationFrame( function () {
					animate( true, duration );
				} );
			};
			parts.forEach( function ( part ) {
				part.el.style.strokeDashoffset = '0';
			} );
			el.classList.add( 'is-filled' );
			el.addEventListener( 'mouseenter', replay );
			el.addEventListener( 'focusin', replay );
			el.addEventListener( 'touchstart', replay, { passive: true } );
			return;
		}

		if ( 'scroll' === trigger ) {
			var ticking = false;
			var update = function () {
				ticking = false;
				var view = window.innerHeight || document.documentElement.clientHeight;
				var y = window.pageYOffset || document.documentElement.scrollTop;
				var top = el.getBoundingClientRect().top + y;
				var maxY = Math.max( 0, document.documentElement.scrollHeight - view );
				// Starts when the drawing enters near the bottom of the screen; done at the upper third
				// (or when the page cannot scroll any further).
				var startY = top - view * 0.9;
				var endY = Math.min( top - view * 0.3, maxY );
				var progress = endY <= startY ? ( y >= endY ? 1 : 0 ) : ( y - startY ) / ( endY - startY );
				progress = Math.min( 1, Math.max( 0, progress ) );
				parts.forEach( function ( part ) {
					var local = Math.min( 1, Math.max( 0, ( progress - part.from ) / part.share ) );
					part.el.style.transition = 'none';
					part.el.style.strokeDashoffset = String( part.length * ( 1 - local ) );
				} );
				el.classList.toggle( 'is-filled', progress >= 1 );
			};
			var onScroll = function () {
				if ( ! ticking ) {
					ticking = true;
					window.requestAnimationFrame( update );
				}
			};
			window.addEventListener( 'scroll', onScroll, { passive: true } );
			window.addEventListener( 'resize', onScroll );
			update();
			return;
		}

		if ( 'load' === trigger ) {
			later( run, delay + 50 );
			return;
		}

		onVisible( el, function () {
			later( run, delay + 50 );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-svgd:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
