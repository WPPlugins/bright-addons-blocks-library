/**
 * Floating Contact: opens and closes the button list and shows the buttons
 * after the set delay. Without JavaScript every button is simply shown.
 */
( function () {
	'use strict';

	function setup( el ) {
		var main = el.querySelector( '.babl-fc__main' );
		var delay = parseInt( el.getAttribute( 'data-delay' ), 10 ) || 0;

		el.classList.add( 'is-ready' );

		if ( el.classList.contains( 'is-waiting' ) ) {
			if ( delay <= 0 ) {
				el.classList.remove( 'is-waiting' );
			} else {
				window.setTimeout( function () {
					el.classList.remove( 'is-waiting' );
				}, delay * 1000 );
			}
		}

		if ( ! main ) {
			return;
		}

		function setOpen( open, focusMain ) {
			el.classList.toggle( 'is-open', open );
			main.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
			if ( ! open && focusMain ) {
				main.focus();
			}
		}

		main.addEventListener( 'click', function () {
			var open = ! el.classList.contains( 'is-open' );
			setOpen( open, false );
			if ( open && main.matches && main.matches( ':focus-visible' ) ) {
				var first = el.querySelector( '.babl-fc__list .babl-fc__button' );
				if ( first ) {
					first.focus();
				}
			}
		} );

		el.addEventListener( 'keydown', function ( event ) {
			if ( 'Escape' === event.key && el.classList.contains( 'is-open' ) ) {
				setOpen( false, true );
			}
		} );

		document.addEventListener( 'click', function ( event ) {
			if ( el.classList.contains( 'is-open' ) && ! el.contains( event.target ) ) {
				setOpen( false, false );
			}
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-fc:not(.is-preview):not(.is-ready)' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
