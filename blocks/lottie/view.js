/**
 * Lottie Animation: loads the animation with lottie-web (SVG) and plays it on load,
 * in view, on hover, on click or with the page scroll.
 */
( function () {
	'use strict';

	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	function setup( root ) {
		var s = {};
		try {
			s = JSON.parse( root.getAttribute( 'data-settings' ) || '{}' );
		} catch ( e ) {
			return;
		}
		var box = root.querySelector( '.babl-lottie__box' );
		if ( ! box || ! s.src || ! window.lottie ) {
			return;
		}
		var trigger = s.trigger || 'view';
		var loops = s.loop && ( 'load' === trigger || 'view' === trigger || 'hover' === trigger ) ? ( s.count > 0 ? s.count - 1 : true ) : false;
		var anim = window.lottie.loadAnimation( {
			container: box,
			renderer: 'svg',
			loop: loops,
			autoplay: false,
			path: s.src,
			rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
		} );
		anim.setSpeed( s.speed || 1 );
		anim.setDirection( s.reverse ? -1 : 1 );
		root.classList.add( 'is-' + trigger );

		function play() {
			if ( reduce ) {
				anim.goToAndStop( s.reverse ? 0 : anim.totalFrames - 1, true );
				return;
			}
			anim.play();
		}

		anim.addEventListener( 'DOMLoaded', function () {
			if ( reduce ) {
				anim.goToAndStop( s.reverse ? 0 : Math.max( 0, anim.totalFrames - 1 ), true );
				return;
			}
			if ( s.reverse ) {
				anim.goToAndStop( anim.totalFrames - 1, true );
			}
			if ( 'load' === trigger ) {
				play();
			} else if ( 'view' === trigger ) {
				if ( 'IntersectionObserver' in window ) {
					new IntersectionObserver( function ( entries ) {
						entries.forEach( function ( entry ) {
							if ( entry.isIntersecting ) {
								play();
							} else if ( loops ) {
								anim.pause();
							}
						} );
					}, { threshold: 0.2 } ).observe( root );
				} else {
					play();
				}
			} else if ( 'hover' === trigger ) {
				root.addEventListener( 'mouseenter', play );
				root.addEventListener( 'focusin', play );
				root.addEventListener( 'mouseleave', function () {
					anim.pause();
				} );
			} else if ( 'click' === trigger ) {
				box.addEventListener( 'click', function ( event ) {
					if ( 'A' !== box.tagName ) {
						event.preventDefault();
					}
					anim.stop();
					if ( s.reverse ) {
						anim.goToAndStop( anim.totalFrames - 1, true );
					}
					play();
				} );
			} else if ( 'scroll' === trigger ) {
				var ticking = false;
				var update = function () {
					ticking = false;
					var r = root.getBoundingClientRect();
					var vh = window.innerHeight || document.documentElement.clientHeight;
					var p = Math.min( 1, Math.max( 0, ( vh - r.top ) / ( vh + r.height ) ) );
					if ( s.reverse ) {
						p = 1 - p;
					}
					anim.goToAndStop( p * ( anim.totalFrames - 1 ), true );
				};
				window.addEventListener( 'scroll', function () {
					if ( ! ticking ) {
						ticking = true;
						window.requestAnimationFrame( update );
					}
				}, { passive: true } );
				update();
			}
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-lottie:not([data-babl-ready])' ).forEach( function ( root ) {
			root.setAttribute( 'data-babl-ready', '1' );
			setup( root );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
