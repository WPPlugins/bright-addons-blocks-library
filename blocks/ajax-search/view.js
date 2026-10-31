/**
 * Ajax Search: live results under the search box while the visitor types.
 *
 * Follows the ARIA combobox pattern: the input owns a listbox, arrow keys move
 * the active option (aria-activedescendant), Enter opens it, Escape closes the
 * list. Results are built with textContent only, so no result can add HTML to
 * the page. Without JavaScript the block is a normal search form.
 */
( function () {
	'use strict';

	if ( ! window.fetch || ! window.URL ) {
		return;
	}

	function safeUrl( url ) {
		if ( ! url ) {
			return '';
		}
		try {
			var u = new window.URL( url, window.location.href );
			return ( 'http:' === u.protocol || 'https:' === u.protocol ) ? u.href : '';
		} catch ( e ) {
			return '';
		}
	}

	function node( tag, cls, text ) {
		var n = document.createElement( tag );
		if ( cls ) {
			n.className = cls;
		}
		if ( text ) {
			n.textContent = text;
		}
		return n;
	}

	// Title with the typed text in bold, without innerHTML.
	function titleNode( text, q ) {
		var span = node( 'span', 'babl-as__title' );
		var at = q ? text.toLowerCase().indexOf( q.toLowerCase() ) : -1;
		if ( at < 0 ) {
			span.textContent = text;
			return span;
		}
		span.appendChild( document.createTextNode( text.slice( 0, at ) ) );
		span.appendChild( node( 'mark', '', text.slice( at, at + q.length ) ) );
		span.appendChild( document.createTextNode( text.slice( at + q.length ) ) );
		return span;
	}

	function setup( box ) {
		var data;
		try {
			data = JSON.parse( box.getAttribute( 'data-babl-as' ) || '{}' );
		} catch ( e ) {
			return;
		}
		var form = box.querySelector( '.babl-as__form' );
		var input = box.querySelector( '.babl-as__input' );
		var panel = box.querySelector( '.babl-as__panel' );
		var status = box.querySelector( '.babl-as__status' );
		if ( ! form || ! input || ! panel || ! data.url ) {
			return;
		}
		var min = parseInt( data.min, 10 ) || 3;
		var timer = null;
		var ctrl = null;
		var last = '';
		var cache = {};
		var links = [];
		var active = -1;

		function say( text ) {
			if ( status ) {
				status.textContent = text || '';
			}
		}

		function setActive( i ) {
			links.forEach( function ( a, n ) {
				a.classList.toggle( 'is-active', n === i );
				a.setAttribute( 'aria-selected', n === i ? 'true' : 'false' );
			} );
			active = i;
			if ( i >= 0 && links[ i ] ) {
				input.setAttribute( 'aria-activedescendant', links[ i ].id );
				if ( links[ i ].scrollIntoView ) {
					links[ i ].scrollIntoView( { block: 'nearest' } );
				}
			} else {
				input.removeAttribute( 'aria-activedescendant' );
			}
		}

		function open( on ) {
			panel.hidden = ! on;
			input.setAttribute( 'aria-expanded', on ? 'true' : 'false' );
			if ( ! on ) {
				setActive( -1 );
			}
		}

		function allUrl( q ) {
			var u = new window.URL( form.getAttribute( 'action' ) || '/', window.location.href );
			u.searchParams.set( 's', q );
			if ( data.type ) {
				u.searchParams.set( 'post_type', data.type );
			}
			return u.href;
		}

		function message( text ) {
			panel.textContent = '';
			links = [];
			setActive( -1 );
			if ( text ) {
				panel.appendChild( node( 'p', 'babl-as__msg', text ) );
				open( true );
			} else {
				open( false );
			}
			say( text );
		}

		function option( a ) {
			a.id = input.id + '-opt-' + links.length;
			a.setAttribute( 'role', 'option' );
			a.setAttribute( 'aria-selected', 'false' );
			a.setAttribute( 'tabindex', '-1' );
			links.push( a );
			return a;
		}

		function draw( groups, q ) {
			var count = 0;
			panel.textContent = '';
			links = [];
			active = -1;
			input.removeAttribute( 'aria-activedescendant' );
			( Array.isArray( groups ) ? groups : [] ).forEach( function ( g, gi ) {
				if ( ! g || ! Array.isArray( g.items ) || ! g.items.length ) {
					return;
				}
				var group = node( 'div', 'babl-as__set' );
				var label = node( 'p', 'babl-as__group', String( g.label || '' ) );
				label.id = input.id + '-grp-' + gi;
				group.setAttribute( 'role', 'group' );
				group.setAttribute( 'aria-labelledby', label.id );
				group.appendChild( label );
				g.items.forEach( function ( it ) {
					var url = safeUrl( String( it.url || '' ) );
					if ( ! url ) {
						return;
					}
					var a = option( node( 'a', 'babl-as__item' ) );
					a.href = url;
					if ( it.thumb !== undefined ) {
						var src = safeUrl( String( it.thumb || '' ) );
						if ( src ) {
							var img = node( 'img', 'babl-as__img' );
							img.src = src;
							img.alt = '';
							img.loading = 'lazy';
							img.width = 42;
							img.height = 42;
							a.appendChild( img );
						} else {
							a.appendChild( node( 'span', 'babl-as__img' ) );
						}
					}
					var t = node( 'span', 'babl-as__text' );
					t.appendChild( titleNode( String( it.title || '' ), q ) );
					if ( it.meta ) {
						t.appendChild( node( 'span', 'babl-as__meta', String( it.meta ) ) );
					}
					a.appendChild( t );
					group.appendChild( a );
					count++;
				} );
				panel.appendChild( group );
			} );
			if ( ! count ) {
				message( data.none || '' );
				return;
			}
			if ( data.all ) {
				var all = option( node( 'a', 'babl-as__all', data.all + ' →' ) );
				all.href = allUrl( q );
				panel.appendChild( all );
			}
			open( true );
			say( String( data.found || '%d' ).replace( '%d', String( count ) ) );
		}

		function run( q ) {
			if ( cache[ q ] ) {
				draw( cache[ q ], q );
				return;
			}
			if ( ctrl && ctrl.abort ) {
				ctrl.abort();
			}
			ctrl = window.AbortController ? new window.AbortController() : null;
			var u = new window.URL( data.url, window.location.href );
			u.searchParams.set( 'q', q );
			u.searchParams.set( 'cfg', data.cfg );
			u.searchParams.set( 'sig', data.sig );
			box.classList.add( 'is-loading' );
			say( data.loading );
			window.fetch( u.href, { credentials: 'omit', signal: ctrl ? ctrl.signal : undefined, headers: { Accept: 'application/json' } } )
				.then( function ( r ) {
					return r.ok ? r.json() : Promise.reject( r.status );
				} )
				.then( function ( res ) {
					var groups = res && res.groups ? res.groups : [];
					cache[ q ] = groups;
					if ( input.value.trim() === q ) {
						draw( groups, q );
					}
				} )
				.catch( function ( err ) {
					if ( err && 'AbortError' === err.name ) {
						return;
					}
					if ( input.value.trim() === q ) {
						message( data.error || '' );
					}
				} )
				.then( function () {
					box.classList.remove( 'is-loading' );
				} );
		}

		input.addEventListener( 'input', function () {
			var q = input.value.trim();
			window.clearTimeout( timer );
			if ( q.length < min ) {
				last = '';
				message( '' );
				return;
			}
			if ( q === last ) {
				return;
			}
			timer = window.setTimeout( function () {
				last = q;
				run( q );
			}, 250 );
		} );

		input.addEventListener( 'keydown', function ( e ) {
			if ( 'ArrowDown' === e.key || 'ArrowUp' === e.key ) {
				if ( ! links.length ) {
					return;
				}
				e.preventDefault();
				if ( panel.hidden ) {
					open( true );
				}
				var i = 'ArrowDown' === e.key ? active + 1 : active - 1;
				if ( i >= links.length ) {
					i = 0;
				}
				if ( i < 0 ) {
					i = links.length - 1;
				}
				setActive( i );
			} else if ( 'Enter' === e.key && active >= 0 && links[ active ] && ! panel.hidden ) {
				e.preventDefault();
				window.location.href = links[ active ].href;
			} else if ( 'Escape' === e.key && ! panel.hidden ) {
				e.preventDefault();
				open( false );
			}
		} );

		input.addEventListener( 'focus', function () {
			if ( panel.childNodes.length && input.value.trim().length >= min ) {
				open( true );
			}
		} );

		document.addEventListener( 'click', function ( e ) {
			if ( ! box.contains( e.target ) ) {
				open( false );
			}
		} );

		box.addEventListener( 'focusout', function ( e ) {
			if ( e.relatedTarget && ! box.contains( e.relatedTarget ) ) {
				open( false );
			}
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-as[data-babl-as]:not([data-babl-ready])' ).forEach( function ( box ) {
			box.setAttribute( 'data-babl-ready', '1' );
			setup( box );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
