/**
 * Advanced Tabs: click and keyboard (arrows, Home, End) switching.
 */
( function () {
	'use strict';

	function setup( root ) {
		var tabs = Array.prototype.slice.call( root.querySelectorAll( '.babl-tabs__tab' ) );
		var panels = Array.prototype.slice.call( root.querySelectorAll( '.babl-tabs__panel' ) );
		function select( index, focus ) {
			tabs.forEach( function ( tab, i ) {
				var on = i === index;
				tab.setAttribute( 'aria-selected', on ? 'true' : 'false' );
				tab.setAttribute( 'tabindex', on ? '0' : '-1' );
				if ( panels[ i ] ) {
					panels[ i ].hidden = ! on;
				}
			} );
			if ( focus ) {
				tabs[ index ].focus();
			}
		}
		tabs.forEach( function ( tab, i ) {
			tab.addEventListener( 'click', function () {
				select( i, false );
			} );
			tab.addEventListener( 'keydown', function ( e ) {
				var next = null;
				if ( 'ArrowRight' === e.key || 'ArrowDown' === e.key ) {
					next = ( i + 1 ) % tabs.length;
				} else if ( 'ArrowLeft' === e.key || 'ArrowUp' === e.key ) {
					next = ( i - 1 + tabs.length ) % tabs.length;
				} else if ( 'Home' === e.key ) {
					next = 0;
				} else if ( 'End' === e.key ) {
					next = tabs.length - 1;
				}
				if ( null !== next ) {
					e.preventDefault();
					select( next, true );
				}
			} );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-tabs:not([data-babl-ready])' ).forEach( function ( root ) {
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
