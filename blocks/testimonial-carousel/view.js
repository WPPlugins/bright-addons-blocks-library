/**
 * Testimonial Carousel: arrows, dots and autoplay on a scroll-snap track.
 */
( function () {
	'use strict';

	// "See more" / "See less" on long reviews.
	function setupMore( root ) {
		root.addEventListener( 'click', function ( event ) {
			var btn = event.target.closest( '.babl-testi__more' );
			if ( ! btn || ! root.contains( btn ) ) {
				return;
			}
			var quote = btn.closest( '.babl-testi__quote' );
			var open = btn.getAttribute( 'aria-expanded' ) !== 'true';
			quote.querySelector( '.babl-testi__short' ).hidden = open;
			quote.querySelector( '.babl-testi__full' ).hidden = ! open;
			quote.classList.toggle( 'is-open', open );
			btn.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			btn.textContent = open ? btn.getAttribute( 'data-less' ) : btn.getAttribute( 'data-more' );
			// Keep the reader on this card: no autoplay once a review was opened.
			root.setAttribute( 'data-autoplay', 'false' );
			root.dispatchEvent( new CustomEvent( 'babl-testi-hold' ) );
		} );
	}

	function setup( root ) {
		setupMore( root );
		var track = root.querySelector( '.babl-testi__track' );
		var cards = track ? track.children : [];
		if ( ! track || cards.length < 2 ) {
			return;
		}
		var dotsWrap = root.querySelector( '.babl-testi__dots' );
		var prev = root.querySelector( '.babl-testi__prev' );
		var next = root.querySelector( '.babl-testi__next' );
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		var timer = null;

		function step() {
			return cards[ 1 ].offsetLeft - cards[ 0 ].offsetLeft;
		}
		function pages() {
			var perView = Math.max( 1, Math.round( track.clientWidth / step() ) );
			return Math.max( 1, cards.length - perView + 1 );
		}
		function current() {
			return Math.round( track.scrollLeft / step() );
		}
		function go( index ) {
			var total = pages();
			if ( index >= total ) {
				index = 0;
			} else if ( index < 0 ) {
				index = total - 1;
			}
			track.scrollTo( { left: index * step(), behavior: reduce ? 'auto' : 'smooth' } );
		}
		function renderDots() {
			if ( ! dotsWrap ) {
				return;
			}
			dotsWrap.innerHTML = '';
			for ( var i = 0; i < pages(); i++ ) {
				var dot = document.createElement( 'button' );
				dot.type = 'button';
				dot.className = 'babl-testi__dot';
				dot.setAttribute( 'aria-label', String( i + 1 ) );
				dot.addEventListener( 'click', go.bind( null, i ) );
				dotsWrap.appendChild( dot );
			}
			update();
		}
		function update() {
			if ( ! dotsWrap ) {
				return;
			}
			var active = current();
			Array.prototype.forEach.call( dotsWrap.children, function ( dot, i ) {
				dot.setAttribute( 'aria-current', i === active ? 'true' : 'false' );
			} );
		}
		function stop() {
			if ( timer ) {
				window.clearInterval( timer );
				timer = null;
			}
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
		} );
		root.addEventListener( 'mouseenter', stop );
		root.addEventListener( 'mouseleave', start );
		root.addEventListener( 'focusin', stop );
		root.addEventListener( 'focusout', start );
		root.addEventListener( 'babl-testi-hold', stop );
		window.addEventListener( 'resize', renderDots );
		renderDots();
		start();
	}

	function init() {
		document.querySelectorAll( '.babl-testi:not([data-babl-ready])' ).forEach( function ( root ) {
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
