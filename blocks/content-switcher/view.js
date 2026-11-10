/**
 * Content Switcher: switches the content with the tabs, the toggle and the arrow keys.
 */
( function () {
	'use strict';

	function setup( root ) {
		var tabs = Array.prototype.slice.call( root.querySelectorAll( '.babl-sw__tab' ) );
		var toggle = root.querySelector( '.babl-sw__toggle' );
		if ( tabs.length < 2 ) {
			return;
		}
		function select( index, focus ) {
			tabs.forEach( function ( tab, i ) {
				var on = i === index;
				var panel = document.getElementById( tab.getAttribute( 'aria-controls' ) );
				tab.setAttribute( 'aria-selected', on ? 'true' : 'false' );
				tab.setAttribute( 'tabindex', on ? '0' : '-1' );
				if ( panel ) {
					if ( on && panel.hidden ) {
						panel.hidden = false;
						panel.classList.remove( 'is-entering' );
						void panel.offsetWidth;
						panel.classList.add( 'is-entering' );
					} else if ( ! on ) {
						panel.hidden = true;
						panel.classList.remove( 'is-entering' );
					}
				}
			} );
			root.classList.toggle( 'is-second', 1 === index );
			if ( focus ) {
				tabs[ index ].focus();
			}
		}
		function current() {
			for ( var i = 0; i < tabs.length; i++ ) {
				if ( 'true' === tabs[ i ].getAttribute( 'aria-selected' ) ) {
					return i;
				}
			}
			return 0;
		}
		tabs.forEach( function ( tab, i ) {
			tab.addEventListener( 'click', function () {
				select( i, false );
			} );
			tab.addEventListener( 'keydown', function ( event ) {
				var next = null;
				if ( 'ArrowRight' === event.key || 'ArrowDown' === event.key ) {
					next = ( i + 1 ) % tabs.length;
				} else if ( 'ArrowLeft' === event.key || 'ArrowUp' === event.key ) {
					next = ( i - 1 + tabs.length ) % tabs.length;
				} else if ( 'Home' === event.key ) {
					next = 0;
				} else if ( 'End' === event.key ) {
					next = tabs.length - 1;
				}
				if ( null !== next ) {
					event.preventDefault();
					select( next, true );
				}
			} );
		} );
		if ( toggle ) {
			toggle.addEventListener( 'click', function () {
				select( 0 === current() ? 1 : 0, false );
			} );
		}
	}

	function init() {
		document.querySelectorAll( '.babl-sw:not([data-babl-ready])' ).forEach( function ( root ) {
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
