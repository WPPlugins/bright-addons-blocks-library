/**
 * Image Gallery: a small, accessible lightbox for galleries set to open in a
 * lightbox. Keyboard: Esc closes, Left/Right arrows move, Tab stays inside.
 * Focus goes back to the clicked image when the lightbox closes.
 * Without this script the links simply open the image file.
 */
( function () {
	'use strict';

	var SVG = 'http://www.w3.org/2000/svg';
	var ICONS = {
		close: 'M18 6 6 18M6 6l12 12',
		prev: 'm15 18-6-6 6-6',
		next: 'm9 18 6-6-6-6',
	};
	var box = null;
	var state = { items: [], index: 0, opener: null, labels: {} };

	function icon( name ) {
		var svg = document.createElementNS( SVG, 'svg' );
		svg.setAttribute( 'viewBox', '0 0 24 24' );
		svg.setAttribute( 'fill', 'none' );
		svg.setAttribute( 'stroke', 'currentColor' );
		svg.setAttribute( 'stroke-width', '2' );
		svg.setAttribute( 'stroke-linecap', 'round' );
		svg.setAttribute( 'stroke-linejoin', 'round' );
		svg.setAttribute( 'aria-hidden', 'true' );
		svg.setAttribute( 'focusable', 'false' );
		var path = document.createElementNS( SVG, 'path' );
		path.setAttribute( 'd', ICONS[ name ] );
		svg.appendChild( path );
		return svg;
	}

	function button( name ) {
		var btn = document.createElement( 'button' );
		btn.type = 'button';
		btn.className = 'babl-lightbox__btn babl-lightbox__' + name;
		btn.appendChild( icon( name ) );
		return btn;
	}

	function build() {
		box = document.createElement( 'div' );
		box.className = 'babl-lightbox';
		box.setAttribute( 'role', 'dialog' );
		box.setAttribute( 'aria-modal', 'true' );
		box.hidden = true;

		box.count = document.createElement( 'p' );
		box.count.className = 'babl-lightbox__count';
		box.count.setAttribute( 'aria-live', 'polite' );

		var figure = document.createElement( 'figure' );
		figure.className = 'babl-lightbox__figure';
		box.img = document.createElement( 'img' );
		box.img.className = 'babl-lightbox__img';
		box.img.alt = '';
		box.caption = document.createElement( 'figcaption' );
		box.caption.className = 'babl-lightbox__caption';
		figure.appendChild( box.img );
		figure.appendChild( box.caption );

		box.closeBtn = button( 'close' );
		box.prevBtn = button( 'prev' );
		box.nextBtn = button( 'next' );

		box.appendChild( box.count );
		box.appendChild( box.closeBtn );
		box.appendChild( figure );
		box.appendChild( box.prevBtn );
		box.appendChild( box.nextBtn );
		document.body.appendChild( box );

		box.closeBtn.addEventListener( 'click', close );
		box.prevBtn.addEventListener( 'click', function () {
			go( -1 );
		} );
		box.nextBtn.addEventListener( 'click', function () {
			go( 1 );
		} );
		// A click on the dark backdrop (not on the image or a button) closes.
		box.addEventListener( 'click', function ( e ) {
			if ( e.target === box || e.target === figure ) {
				close();
			}
		} );
		box.addEventListener( 'keydown', onKey );

		// Swipe left / right on touch screens.
		var startX = null;
		box.addEventListener( 'touchstart', function ( e ) {
			startX = e.touches.length === 1 ? e.touches[ 0 ].clientX : null;
		}, { passive: true } );
		box.addEventListener( 'touchend', function ( e ) {
			if ( null === startX || ! e.changedTouches.length ) {
				return;
			}
			var dx = e.changedTouches[ 0 ].clientX - startX;
			startX = null;
			if ( Math.abs( dx ) > 50 ) {
				go( dx < 0 ? 1 : -1 );
			}
		}, { passive: true } );
	}

	function focusables() {
		// Buttons in DOM order that are currently shown.
		return Array.prototype.filter.call( box.querySelectorAll( 'button' ), function ( el ) {
			return el.getClientRects().length > 0;
		} );
	}

	function onKey( e ) {
		if ( 'Escape' === e.key ) {
			e.preventDefault();
			close();
		} else if ( 'ArrowLeft' === e.key ) {
			e.preventDefault();
			go( -1 );
		} else if ( 'ArrowRight' === e.key ) {
			e.preventDefault();
			go( 1 );
		} else if ( 'Tab' === e.key ) {
			// Keep focus inside the lightbox.
			var list = focusables();
			var first = list[ 0 ];
			var last = list[ list.length - 1 ];
			if ( e.shiftKey && document.activeElement === first ) {
				e.preventDefault();
				last.focus();
			} else if ( ! e.shiftKey && document.activeElement === last ) {
				e.preventDefault();
				first.focus();
			} else if ( list.indexOf( document.activeElement ) === -1 ) {
				e.preventDefault();
				first.focus();
			}
		}
	}

	function show() {
		var item = state.items[ state.index ];
		var labels = state.labels;
		box.img.src = item.href;
		box.img.alt = item.alt;
		box.caption.textContent = item.caption;
		box.count.textContent = ( labels.count || '%1$s / %2$s' )
			.replace( '%1$s', String( state.index + 1 ) )
			.replace( '%2$s', String( state.items.length ) );
	}

	function go( delta ) {
		var n = state.items.length;
		if ( n < 2 ) {
			return;
		}
		state.index = ( state.index + delta + n ) % n;
		show();
	}

	function open( items, index, opener, labels ) {
		if ( ! box ) {
			build();
		}
		state.items = items;
		state.index = index;
		state.opener = opener;
		state.labels = labels;
		box.setAttribute( 'aria-label', labels.dialog || 'Image viewer' );
		box.closeBtn.setAttribute( 'aria-label', labels.close || 'Close' );
		box.prevBtn.setAttribute( 'aria-label', labels.prev || 'Previous image' );
		box.nextBtn.setAttribute( 'aria-label', labels.next || 'Next image' );
		box.classList.toggle( 'is-single', items.length < 2 );
		show();
		box.hidden = false;
		document.documentElement.classList.add( 'babl-lightbox-open' );
		window.requestAnimationFrame( function () {
			box.classList.add( 'is-open' );
		} );
		box.closeBtn.focus();
	}

	function close() {
		if ( ! box || box.hidden ) {
			return;
		}
		box.classList.remove( 'is-open' );
		box.hidden = true;
		box.img.removeAttribute( 'src' );
		document.documentElement.classList.remove( 'babl-lightbox-open' );
		if ( state.opener ) {
			state.opener.focus();
		}
	}

	// Filter buttons: show one group at a time.
	function setupFilter( gallery ) {
		var buttons = gallery.querySelectorAll( '.babl-gal__filter' );
		if ( ! buttons.length ) {
			return;
		}
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		Array.prototype.forEach.call( buttons, function ( btn ) {
			btn.addEventListener( 'click', function () {
				var filter = btn.getAttribute( 'data-filter' );
				Array.prototype.forEach.call( buttons, function ( other ) {
					other.setAttribute( 'aria-pressed', other === btn ? 'true' : 'false' );
				} );
				gallery.querySelectorAll( '.babl-gal__item' ).forEach( function ( item ) {
					var tags = ( item.getAttribute( 'data-tags' ) || '' ).split( ' ' );
					var show = '*' === filter || tags.indexOf( filter ) !== -1;
					var was = ! item.hidden;
					item.hidden = ! show;
					item.classList.remove( 'is-entering' );
					if ( show && ! reduce ) {
						void item.offsetWidth; // Restart the animation.
						item.classList.add( 'is-entering' );
					}
					if ( show !== was ) {
						item.setAttribute( 'aria-hidden', show ? 'false' : 'true' );
					}
				} );
				var track = gallery.classList.contains( 'babl-gal--carousel' ) ? gallery.querySelector( '.babl-gal__grid' ) : null;
				if ( track ) {
					track.scrollLeft = 0;
				}
			} );
		} );
	}

	// Carousel: arrows and autoplay on a scroll-snap row.
	function setupCarousel( gallery ) {
		if ( ! gallery.classList.contains( 'babl-gal--carousel' ) ) {
			return;
		}
		var track = gallery.querySelector( '.babl-gal__grid' );
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		var timer = null;
		function visible() {
			return Array.prototype.filter.call( track.children, function ( item ) {
				return ! item.hidden;
			} );
		}
		function step() {
			var items = visible();
			return items.length > 1 ? items[ 1 ].offsetLeft - items[ 0 ].offsetLeft : track.clientWidth;
		}
		function move( dir ) {
			var max = track.scrollWidth - track.clientWidth;
			var left = track.scrollLeft + dir * step();
			if ( dir > 0 && track.scrollLeft >= max - 4 ) {
				left = 0;
			} else if ( dir < 0 && track.scrollLeft <= 4 ) {
				left = max;
			}
			track.scrollTo( { left: left, behavior: reduce ? 'auto' : 'smooth' } );
		}
		var prev = gallery.querySelector( '.babl-gal__prev' );
		var next = gallery.querySelector( '.babl-gal__next' );
		if ( prev ) {
			prev.addEventListener( 'click', function () {
				move( -1 );
			} );
		}
		if ( next ) {
			next.addEventListener( 'click', function () {
				move( 1 );
			} );
		}
		function stop() {
			window.clearInterval( timer );
			timer = null;
		}
		function start() {
			if ( reduce || 'true' !== gallery.getAttribute( 'data-autoplay' ) || document.documentElement.classList.contains( 'babl-lightbox-open' ) ) {
				return;
			}
			stop();
			timer = window.setInterval( function () {
				move( 1 );
			}, parseInt( gallery.getAttribute( 'data-interval' ), 10 ) || 4000 );
		}
		gallery.addEventListener( 'mouseenter', stop );
		gallery.addEventListener( 'mouseleave', start );
		gallery.addEventListener( 'focusin', stop );
		gallery.addEventListener( 'focusout', start );
		start();
	}

	function setup( gallery ) {
		gallery.setAttribute( 'data-babl-ready', '1' );
		setupFilter( gallery );
		setupCarousel( gallery );
		var links = Array.prototype.slice.call( gallery.querySelectorAll( 'a[data-babl-lightbox]' ) );
		if ( ! links.length ) {
			return;
		}
		var labels = {};
		try {
			labels = JSON.parse( gallery.getAttribute( 'data-labels' ) || '{}' );
		} catch ( e ) {
			labels = {};
		}
		var items = links.map( function ( link ) {
			return {
				href: link.getAttribute( 'href' ),
				alt: link.getAttribute( 'data-alt' ) || '',
				caption: link.getAttribute( 'data-caption' ) || '',
			};
		} );
		links.forEach( function ( link, index ) {
			link.setAttribute( 'aria-haspopup', 'dialog' );
			link.addEventListener( 'click', function ( e ) {
				if ( e.ctrlKey || e.metaKey || e.shiftKey || 1 === e.button ) {
					return; // Let "open in new tab" work.
				}
				e.preventDefault();
				// Only the images the filter shows take part in the lightbox.
				var shown = [];
				var at = 0;
				links.forEach( function ( other, i ) {
					var li = other.closest( '.babl-gal__item' );
					if ( li && li.hidden ) {
						return;
					}
					if ( other === link ) {
						at = shown.length;
					}
					shown.push( items[ i ] );
				} );
				open( shown, at, link, labels );
			} );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-gal:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
