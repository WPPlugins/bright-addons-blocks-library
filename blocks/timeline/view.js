/**
 * Timeline: reveals the items one by one while scrolling (vertical layouts).
 * The horizontal layout is handled by the shared carousel script.
 */
( function () {
	'use strict';

	function setup( root ) {
		if ( ! root.classList.contains( 'has-reveal' ) ) {
			return;
		}
		var items = root.querySelectorAll( '.babl-tl__item' );
		if ( ! ( 'IntersectionObserver' in window ) || ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) ) {
			return;
		}
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					io.unobserve( entry.target );
					entry.target.classList.add( 'is-shown' );
				}
			} );
		}, { rootMargin: '0px 0px -10% 0px' } );
		Array.prototype.forEach.call( items, function ( item ) {
			io.observe( item );
		} );
		root.classList.add( 'is-ready' );
	}

	function init() {
		document.querySelectorAll( '.babl-tl:not([data-babl-ready])' ).forEach( function ( root ) {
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
