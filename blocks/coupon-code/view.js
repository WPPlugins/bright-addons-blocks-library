/**
 * Coupon Code: copy the code to the clipboard.
 */
( function () {
	'use strict';

	function copy( text ) {
		if ( navigator.clipboard && window.isSecureContext ) {
			return navigator.clipboard.writeText( text );
		}
		return new Promise( function ( resolve, reject ) {
			var area = document.createElement( 'textarea' );
			area.value = text;
			area.setAttribute( 'readonly', '' );
			area.style.position = 'fixed';
			area.style.opacity = '0';
			document.body.appendChild( area );
			area.select();
			try {
				document.execCommand( 'copy' );
				resolve();
			} catch ( e ) {
				reject( e );
			}
			document.body.removeChild( area );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-coupon__copy:not([data-babl-ready])' ).forEach( function ( btn ) {
			btn.setAttribute( 'data-babl-ready', '1' );
			var label = btn.querySelector( 'span' );
			var original = label ? label.textContent : '';
			btn.addEventListener( 'click', function () {
				copy( btn.getAttribute( 'data-code' ) || '' ).then( function () {
					var copied = btn.getAttribute( 'data-copied' ) || original;
					btn.classList.add( 'is-copied' );
					if ( label ) {
						label.textContent = copied;
					}
					var live = btn.parentNode.querySelector( '[aria-live]' );
					if ( live ) {
						live.textContent = copied;
					}
					window.setTimeout( function () {
						btn.classList.remove( 'is-copied' );
						if ( label ) {
							label.textContent = original;
						}
					}, 2000 );
				} );
			} );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
