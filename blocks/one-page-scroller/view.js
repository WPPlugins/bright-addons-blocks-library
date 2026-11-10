/**
 * One Page Scroller: finds the sections, builds the dots, highlights the section on screen,
 * scrolls smoothly (leaving room for a sticky header) and can snap to sections.
 */
( function () {
	'use strict';

	var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	function topLevelSections() {
		var all = Array.prototype.slice.call( document.querySelectorAll( '.babl-section' ) );
		return all.filter( function ( el ) {
			return ! el.parentElement.closest( '.babl-section' ) && ! el.closest( '.babl-hf, header, footer, .babl-nav__mega' ) && el.offsetParent !== null;
		} );
	}

	function labelFor( el, index, pattern ) {
		var h = el.querySelector( 'h1, h2, h3, h4' );
		var text = h ? h.textContent.replace( /\s+/g, ' ' ).trim() : '';
		return text ? text.slice( 0, 40 ) : ( pattern || 'Section %d' ).replace( '%d', index + 1 );
	}

	function build( nav, list, targets ) {
		list.innerHTML = '';
		targets.forEach( function ( t, i ) {
			var li = document.createElement( 'li' );
			li.className = 'babl-ops__item';
			var a = document.createElement( 'a' );
			a.className = 'babl-ops__link';
			a.href = '#' + t.el.id;
			var dot = document.createElement( 'span' );
			dot.className = 'babl-ops__dot';
			dot.setAttribute( 'aria-hidden', 'true' );
			dot.textContent = String( i + 1 );
			var label = document.createElement( 'span' );
			label.className = 'babl-ops__label';
			label.textContent = t.label;
			a.appendChild( dot );
			a.appendChild( label );
			li.appendChild( a );
			list.appendChild( li );
		} );
	}

	function setup( nav ) {
		var s = {};
		try {
			s = JSON.parse( nav.getAttribute( 'data-settings' ) || '{}' );
		} catch ( e ) {
			s = {};
		}
		var list = nav.querySelector( '.babl-ops__list' );
		var targets = [];
		if ( 'custom' === s.source ) {
			Array.prototype.forEach.call( nav.querySelectorAll( '.babl-ops__link' ), function ( a ) {
				var id = decodeURIComponent( ( a.getAttribute( 'href' ) || '' ).slice( 1 ) );
				var el = id ? document.getElementById( id ) : null;
				if ( el ) {
					targets.push( { el: el, label: a.textContent.trim(), link: a } );
				} else {
					a.parentElement.hidden = true;
				}
			} );
		} else {
			topLevelSections().forEach( function ( el, i ) {
				if ( ! el.id ) {
					el.id = 'section-' + ( i + 1 );
				}
				targets.push( { el: el, label: labelFor( el, i, s.section ) } );
			} );
			build( nav, list, targets );
			Array.prototype.forEach.call( list.querySelectorAll( '.babl-ops__link' ), function ( a, i ) {
				targets[ i ].link = a;
			} );
		}
		if ( targets.length < 2 ) {
			nav.hidden = true;
			return;
		}
		targets.forEach( function ( t ) {
			t.el.classList.add( 'babl-ops-target' );
			t.el.style.scrollMarginTop = ( s.offset || 0 ) + 'px';
		} );
		if ( s.snap ) {
			[ 'start', 'end' ].forEach( function ( edge ) {
				var mark = document.createElement( 'div' );
				mark.className = 'babl-ops-edge babl-ops-edge--' + edge;
				mark.setAttribute( 'aria-hidden', 'true' );
				if ( 'start' === edge ) {
					document.body.insertBefore( mark, document.body.firstChild );
				} else {
					document.body.appendChild( mark );
				}
			} );
			document.documentElement.style.scrollPaddingTop = ( s.offset || 0 ) + 'px';
			document.documentElement.classList.add( 'babl-ops-snap' );
		}

		var active = -1;
		function setActive( index ) {
			if ( index === active ) {
				return;
			}
			active = index;
			targets.forEach( function ( t, i ) {
				t.link.classList.toggle( 'is-active', i === index );
				if ( i === index ) {
					t.link.setAttribute( 'aria-current', 'true' );
				} else {
					t.link.removeAttribute( 'aria-current' );
				}
			} );
		}
		function current() {
			var line = ( s.offset || 0 ) + window.innerHeight * 0.35;
			var index = 0;
			targets.forEach( function ( t, i ) {
				if ( t.el.getBoundingClientRect().top <= line ) {
					index = i;
				}
			} );
			if ( window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 2 ) {
				index = targets.length - 1;
			}
			return index;
		}
		function go( index ) {
			var t = targets[ Math.max( 0, Math.min( targets.length - 1, index ) ) ];
			var top = t.el.getBoundingClientRect().top + window.pageYOffset - ( s.offset || 0 );
			window.scrollTo( { top: Math.max( 0, top ), behavior: reduce ? 'auto' : 'smooth' } );
			if ( window.history && window.history.replaceState ) {
				window.history.replaceState( null, '', '#' + t.el.id );
			}
		}
		targets.forEach( function ( t, i ) {
			t.link.addEventListener( 'click', function ( event ) {
				event.preventDefault();
				go( i );
			} );
		} );
		var ticking = false;
		window.addEventListener( 'scroll', function () {
			if ( ! ticking ) {
				ticking = true;
				window.requestAnimationFrame( function () {
					ticking = false;
					setActive( current() );
				} );
			}
		}, { passive: true } );
		window.addEventListener( 'resize', function () {
			setActive( current() );
		} );
		if ( s.keyboard ) {
			document.addEventListener( 'keydown', function ( event ) {
				var tag = event.target && event.target.tagName;
				if ( event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test( tag ) || ( event.target && event.target.isContentEditable ) ) {
					return;
				}
				if ( 'PageDown' === event.key || 'PageUp' === event.key ) {
					event.preventDefault();
					go( current() + ( 'PageDown' === event.key ? 1 : -1 ) );
				}
			} );
		}
		setActive( current() );
		nav.classList.add( 'is-ready' );
	}

	function init() {
		var nav = document.querySelector( '.babl-ops:not(.is-preview):not([data-babl-ready])' );
		if ( nav ) {
			nav.setAttribute( 'data-babl-ready', '1' );
			setup( nav );
		}
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
