/**
 * Shared slider (Hero Slider, Image Slider): fade or slide, arrows, dots, keyboard, swipe,
 * autoplay that pauses on hover, focus, when off screen and in a hidden tab, and background
 * videos that only play on the active slide.
 */
( function () {
	'use strict';

	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	function setup( root ) {
		var track = root.querySelector( '.babl-slider__track' );
		var slides = track ? Array.prototype.slice.call( track.children ) : [];
		if ( slides.length < 2 ) {
			root.classList.add( 'is-static' );
			playVideos( slides, 0 );
			return;
		}
		var dots = Array.prototype.slice.call( root.querySelectorAll( '.babl-slider__dot' ) );
		var prev = root.querySelector( '.babl-slider__prev' );
		var next = root.querySelector( '.babl-slider__next' );
		var loop = 'false' !== root.getAttribute( 'data-loop' );
		var autoplay = 'true' === root.getAttribute( 'data-autoplay' ) && ! reduce;
		var interval = parseInt( root.getAttribute( 'data-interval' ), 10 ) || 6000;
		var index = 0;
		var timer = null;
		var hovered = false;
		var focused = false;
		var visible = true;

		function go( to, user ) {
			if ( to >= slides.length ) {
				to = loop ? 0 : slides.length - 1;
			} else if ( to < 0 ) {
				to = loop ? slides.length - 1 : 0;
			}
			index = to;
			slides.forEach( function ( slide, i ) {
				var on = i === to;
				slide.classList.toggle( 'is-active', on );
				slide.setAttribute( 'aria-hidden', on ? 'false' : 'true' );
				if ( on ) {
					slide.removeAttribute( 'inert' );
				} else {
					slide.setAttribute( 'inert', '' );
				}
			} );
			dots.forEach( function ( dot, i ) {
				if ( i === to ) {
					dot.setAttribute( 'aria-current', 'true' );
				} else {
					dot.removeAttribute( 'aria-current' );
				}
			} );
			root.style.setProperty( '--babl-sl-index', to );
			if ( ! loop ) {
				if ( prev ) {
					prev.disabled = to === 0;
				}
				if ( next ) {
					next.disabled = to === slides.length - 1;
				}
			}
			playVideos( slides, to );
			if ( user ) {
				restart();
			}
		}
		function stop() {
			window.clearTimeout( timer );
			timer = null;
		}
		function restart() {
			stop();
			if ( ! autoplay || hovered || focused || ! visible || document.hidden ) {
				return;
			}
			if ( ! loop && index === slides.length - 1 ) {
				return;
			}
			timer = window.setTimeout( function () {
				go( index + 1, false );
				restart();
			}, interval );
		}

		if ( prev ) {
			prev.addEventListener( 'click', function () {
				go( index - 1, true );
			} );
		}
		if ( next ) {
			next.addEventListener( 'click', function () {
				go( index + 1, true );
			} );
		}
		dots.forEach( function ( dot, i ) {
			dot.addEventListener( 'click', function () {
				go( i, true );
			} );
		} );
		root.addEventListener( 'keydown', function ( event ) {
			if ( /INPUT|TEXTAREA|SELECT/.test( event.target.tagName ) ) {
				return;
			}
			if ( 'ArrowRight' === event.key || 'ArrowLeft' === event.key ) {
				event.preventDefault();
				var rtl = 'rtl' === window.getComputedStyle( root ).direction;
				go( index + ( ( 'ArrowRight' === event.key ) !== rtl ? 1 : -1 ), true );
			}
		} );
		if ( 'true' === root.getAttribute( 'data-pause' ) ) {
			root.addEventListener( 'mouseenter', function () {
				hovered = true;
				stop();
			} );
			root.addEventListener( 'mouseleave', function () {
				hovered = false;
				restart();
			} );
		}
		root.addEventListener( 'focusin', function () {
			focused = true;
			stop();
		} );
		root.addEventListener( 'focusout', function () {
			focused = false;
			restart();
		} );
		document.addEventListener( 'visibilitychange', restart );
		if ( 'IntersectionObserver' in window ) {
			new IntersectionObserver( function ( entries ) {
				visible = entries[ 0 ].isIntersecting;
				restart();
			}, { threshold: 0.2 } ).observe( root );
		}

		var startX = null;
		var startY = 0;
		var viewport = root.querySelector( '.babl-slider__viewport' ) || root;
		viewport.addEventListener( 'pointerdown', function ( event ) {
			if ( 'mouse' === event.pointerType && 0 !== event.button ) {
				return;
			}
			startX = event.clientX;
			startY = event.clientY;
		} );
		viewport.addEventListener( 'pointerup', function ( event ) {
			if ( null === startX ) {
				return;
			}
			var dx = event.clientX - startX;
			var dy = event.clientY - startY;
			startX = null;
			if ( Math.abs( dx ) > 50 && Math.abs( dx ) > Math.abs( dy ) ) {
				var rtl = 'rtl' === window.getComputedStyle( root ).direction;
				go( index + ( ( dx < 0 ) !== rtl ? 1 : -1 ), true );
			}
		} );
		viewport.addEventListener( 'pointercancel', function () {
			startX = null;
		} );
		viewport.addEventListener( 'dragstart', function ( event ) {
			if ( 'IMG' === event.target.tagName ) {
				event.preventDefault();
			}
		} );

		go( 0, false );
		restart();
		root.classList.add( 'is-ready' );
	}

	function playVideos( slides, active ) {
		slides.forEach( function ( slide, i ) {
			slide.querySelectorAll( 'video.babl-slider__video' ).forEach( function ( video ) {
				if ( i === active && ! reduce && video.offsetParent !== null ) {
					var p = video.play();
					if ( p && p.catch ) {
						p.catch( function () {} );
					}
				} else {
					video.pause();
				}
			} );
		} );
	}

	function init() {
		document.querySelectorAll( '[data-babl-slider]:not([data-babl-sl-ready])' ).forEach( function ( root ) {
			root.setAttribute( 'data-babl-sl-ready', '1' );
			setup( root );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
