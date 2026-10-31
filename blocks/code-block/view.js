/**
 * Code Block: syntax colors and the copy button.
 *
 * The server prints the code as plain text, one <span> per line. Here the whole
 * text is colored with the bundled Prism (window.BablPrism, which never touches
 * other code or another Prism on the page), then split back into the same line
 * spans so line numbers and highlighted lines stay as they were.
 */
( function () {
	'use strict';

	function wrapText( text, chain ) {
		var node = document.createTextNode( text );
		for ( var i = chain.length - 1; i >= 0; i-- ) {
			var clone = chain[ i ].cloneNode( false );
			clone.appendChild( node );
			node = clone;
		}
		return node;
	}

	// Split highlighted markup into lines, reopening the token spans on each line.
	function splitLines( source ) {
		var lines = [ [] ];

		function walk( parent, chain ) {
			Array.prototype.forEach.call( parent.childNodes, function ( child ) {
				if ( 3 === child.nodeType ) {
					child.nodeValue.split( '\n' ).forEach( function ( part, index ) {
						if ( index > 0 ) {
							lines.push( [] );
						}
						if ( part ) {
							lines[ lines.length - 1 ].push( wrapText( part, chain ) );
						}
					} );
				} else if ( 1 === child.nodeType ) {
					walk( child, chain.concat( [ child ] ) );
				}
			} );
		}

		walk( source, [] );
		return lines;
	}

	function highlight( box, code, text ) {
		var prism = window.BablPrism;
		var lang = box.getAttribute( 'data-lang' ) || 'plain';
		if ( ! prism || 'plain' === lang || ! prism.languages || ! prism.languages[ lang ] ) {
			return;
		}
		var holder = document.createElement( 'div' );
		try {
			// Prism escapes the text itself; the result only holds its own <span class="token"> markup.
			holder.innerHTML = prism.highlight( text, prism.languages[ lang ], lang );
		} catch ( e ) {
			return;
		}
		var rows = code.querySelectorAll( '.babl-code__line' );
		splitLines( holder ).forEach( function ( parts, index ) {
			var row = rows[ index ];
			if ( ! row ) {
				return;
			}
			row.textContent = '';
			parts.forEach( function ( part ) {
				row.appendChild( part );
			} );
		} );
		box.classList.add( 'is-highlighted' );
	}

	function fallbackCopy( text ) {
		var area = document.createElement( 'textarea' );
		area.value = text;
		area.setAttribute( 'readonly', '' );
		area.style.position = 'fixed';
		area.style.top = '-1000px';
		area.style.opacity = '0';
		document.body.appendChild( area );
		area.select();
		var ok = false;
		try {
			ok = document.execCommand( 'copy' );
		} catch ( e ) {
			ok = false;
		}
		document.body.removeChild( area );
		return ok;
	}

	function copyText( text ) {
		if ( navigator.clipboard && window.isSecureContext ) {
			return navigator.clipboard.writeText( text ).then(
				function () {
					return true;
				},
				function () {
					return fallbackCopy( text );
				}
			);
		}
		return Promise.resolve( fallbackCopy( text ) );
	}

	function setup( box ) {
		box.setAttribute( 'data-babl-ready', '1' );
		var code = box.querySelector( '.babl-code__code' );
		if ( ! code ) {
			return;
		}
		var text = Array.prototype.map.call( code.querySelectorAll( '.babl-code__line' ), function ( row ) {
			return row.textContent;
		} ).join( '\n' );

		highlight( box, code, text );
		box.classList.add( 'is-ready' );

		var button = box.querySelector( '.babl-code__copy' );
		if ( ! button ) {
			return;
		}
		var status = box.querySelector( '.babl-code__status' );
		var label = button.querySelector( '.babl-code__copy-text' );
		var normal = label ? label.textContent : '';
		var done = button.getAttribute( 'data-copied' ) || normal;
		var timer = null;
		button.addEventListener( 'click', function () {
			copyText( text ).then( function ( ok ) {
				if ( ! ok ) {
					return;
				}
				button.classList.add( 'is-done' );
				if ( label ) {
					label.textContent = done;
				}
				if ( status ) {
					status.textContent = done;
				}
				window.clearTimeout( timer );
				timer = window.setTimeout( function () {
					button.classList.remove( 'is-done' );
					if ( label ) {
						label.textContent = normal;
					}
					if ( status ) {
						status.textContent = '';
					}
				}, 2000 );
			} );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-code:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
