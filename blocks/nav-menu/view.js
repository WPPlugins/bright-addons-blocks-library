/**
 * Nav Menu: dropdowns, mega menus and the mobile menu.
 *
 * Desktop: dropdowns open on hover (CSS) or click, and always with the arrow
 * buttons and the keyboard. Mega menus are placed under their item and kept
 * inside the window; "Full width" mega menus span the whole window.
 * Mobile: the menu icon opens a slide-in panel or a drop-down panel; sub-menus
 * and mega menus open as accordions. Escape closes, focus stays in the panel.
 */
( function () {
	'use strict';

	function isMobile( nav ) {
		var burger = nav.querySelector( '.babl-nav__burger' );
		return !! burger && window.getComputedStyle( burger ).display !== 'none';
	}

	function viewport() {
		return document.documentElement.clientWidth;
	}

	function placeMega( nav, item ) {
		var panel = item.querySelector( ':scope > .babl-nav__mega' );
		if ( ! panel || isMobile( nav ) ) {
			return;
		}
		var vw = viewport();
		var rect = item.getBoundingClientRect();
		if ( panel.classList.contains( 'babl-nav__mega--full' ) ) {
			// Line the panel up with the bottom of the header section around the menu.
			var host = nav.closest( '.babl-hf' ) || nav.closest( '.babl-section' );
			var gap = host ? Math.max( 0, host.getBoundingClientRect().bottom - rect.bottom ) : 0;
			panel.style.setProperty( '--mega-l', ( -rect.left ) + 'px' );
			panel.style.setProperty( '--mega-w', vw + 'px' );
			panel.style.setProperty( '--mega-t', gap + 'px' );
			return;
		}
		var wanted = parseFloat( window.getComputedStyle( nav ).getPropertyValue( '--nav-mega-w' ) ) || 820;
		var width = Math.min( wanted, vw - 32 );
		var left = ( rect.width - width ) / 2;
		var abs = rect.left + left;
		if ( abs < 16 ) {
			left += 16 - abs;
		} else if ( abs + width > vw - 16 ) {
			left -= abs + width - ( vw - 16 );
		}
		panel.style.setProperty( '--mega-l', left + 'px' );
		panel.style.setProperty( '--mega-w', width + 'px' );
	}

	function placeSub( nav, item ) {
		var sub = item.querySelector( ':scope > .babl-nav__sub' );
		if ( ! sub || isMobile( nav ) ) {
			return;
		}
		sub.classList.remove( 'is-flip' );
		if ( sub.getBoundingClientRect().right > viewport() - 8 ) {
			sub.classList.add( 'is-flip' );
		}
	}

	function place( nav, item ) {
		if ( item.classList.contains( 'has-mega' ) ) {
			placeMega( nav, item );
		} else if ( item.classList.contains( 'has-children' ) ) {
			placeSub( nav, item );
		}
	}

	function setOpen( item, open ) {
		var toggle = item.querySelector( ':scope > .babl-nav__row > .babl-nav__toggle' );
		item.classList.toggle( 'is-open', open );
		item.classList.toggle( 'is-closed', ! open );
		if ( toggle ) {
			toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		}
		if ( ! open ) {
			item.querySelectorAll( '.babl-nav__item.is-open' ).forEach( function ( child ) {
				setOpen( child, false );
			} );
		}
	}

	function closeOthers( nav, item ) {
		var siblings = item.parentElement ? item.parentElement.children : [];
		Array.prototype.forEach.call( siblings, function ( sibling ) {
			if ( sibling !== item && sibling.classList.contains( 'is-open' ) ) {
				setOpen( sibling, false );
			}
		} );
	}

	function closeAll( nav ) {
		nav.querySelectorAll( '.babl-nav__item.is-open' ).forEach( function ( item ) {
			setOpen( item, false );
		} );
	}

	function init( nav ) {
		if ( nav.getAttribute( 'data-babl-ready' ) ) {
			return;
		}
		nav.setAttribute( 'data-babl-ready', '1' );

		var burger = nav.querySelector( '.babl-nav__burger' );
		var panel = nav.querySelector( '.babl-nav__panel' );
		var closeBtn = nav.querySelector( '.babl-nav__close' );
		var overlay = nav.querySelector( '.babl-nav__overlay' );

		/* ---------------------------------------------- mobile panel */

		function focusables() {
			return Array.prototype.filter.call(
				panel.querySelectorAll( 'a[href], button:not([disabled])' ),
				function ( el ) {
					return el.offsetParent !== null;
				}
			);
		}

		// Lift every stacking layer around the menu while the panel is open, so
		// later columns or sections can never paint over the panel.
		var lifted = [];
		function lift() {
			var el = nav.parentElement;
			while ( el && el !== document.body ) {
				var z = window.getComputedStyle( el ).zIndex;
				if ( z !== 'auto' || el.classList.contains( 'babl-column' ) ) {
					lifted.push( [ el, el.style.zIndex, el.style.position ] );
					if ( window.getComputedStyle( el ).position === 'static' ) {
						el.style.position = 'relative';
					}
					el.style.zIndex = '100000';
				}
				el = el.parentElement;
			}
		}
		function unlift() {
			lifted.forEach( function ( entry ) {
				entry[ 0 ].style.zIndex = entry[ 1 ];
				entry[ 0 ].style.position = entry[ 2 ];
			} );
			lifted = [];
		}

		function openPanel() {
			lift();
			if ( nav.classList.contains( 'babl-nav--m-dropdown' ) ) {
				nav.style.setProperty( '--nav-top', Math.max( 0, nav.getBoundingClientRect().bottom + 8 ) + 'px' );
			} else {
				document.documentElement.classList.add( 'babl-nav-locked' );
			}
			nav.classList.add( 'is-open' );
			burger.setAttribute( 'aria-expanded', 'true' );
			var first = closeBtn && closeBtn.offsetParent !== null ? closeBtn : focusables()[ 0 ];
			if ( first ) {
				window.setTimeout( function () {
					first.focus();
				}, 60 );
			}
		}

		function closePanel( returnFocus ) {
			if ( ! nav.classList.contains( 'is-open' ) ) {
				return;
			}
			nav.classList.remove( 'is-open' );
			burger.setAttribute( 'aria-expanded', 'false' );
			document.documentElement.classList.remove( 'babl-nav-locked' );
			// Wait for the slide-out before dropping the layers again.
			window.setTimeout( function () {
				if ( ! nav.classList.contains( 'is-open' ) ) {
					unlift();
				}
			}, 400 );
			if ( returnFocus ) {
				burger.focus();
			}
		}

		if ( burger && panel ) {
			burger.addEventListener( 'click', function () {
				if ( nav.classList.contains( 'is-open' ) ) {
					closePanel( false );
				} else {
					openPanel();
				}
			} );
		}
		if ( closeBtn ) {
			closeBtn.addEventListener( 'click', function () {
				closePanel( true );
			} );
		}
		if ( overlay ) {
			overlay.addEventListener( 'click', function () {
				closePanel( true );
			} );
		}

		/* ---------------------------------------------- dropdowns */

		nav.querySelectorAll( '.babl-nav__toggle' ).forEach( function ( toggle ) {
			toggle.addEventListener( 'click', function ( event ) {
				event.preventDefault();
				var item = toggle.closest( '.babl-nav__item' );
				var open = ! item.classList.contains( 'is-open' );
				if ( open ) {
					closeOthers( nav, item );
				}
				setOpen( item, open );
				if ( open ) {
					place( nav, item );
				}
			} );
		} );

		// Items that only open a dropdown (link "#") open it on click too.
		nav.querySelectorAll( '.babl-nav__item.has-children > .babl-nav__row > .babl-nav__link, .babl-nav__item.has-mega > .babl-nav__row > .babl-nav__link' ).forEach( function ( link ) {
			var href = link.getAttribute( 'href' ) || '';
			if ( href !== '#' && href !== '' ) {
				return;
			}
			link.addEventListener( 'click', function ( event ) {
				event.preventDefault();
				var toggle = link.parentElement.querySelector( '.babl-nav__toggle' );
				if ( toggle ) {
					toggle.click();
				}
			} );
		} );

		// Hover grace: a top-level dropdown or mega menu stays open for a moment
		// after the pointer leaves, so a slightly diagonal path into the panel
		// does not close it. Moving onto another top-level item switches at once.
		var hoverTimer = null;
		function clearHover( except ) {
			window.clearTimeout( hoverTimer );
			nav.querySelectorAll( '.babl-nav__item--d0.is-hover' ).forEach( function ( other ) {
				if ( other !== except ) {
					other.classList.remove( 'is-hover' );
				}
			} );
		}
		nav.querySelectorAll( '.babl-nav__item--d0' ).forEach( function ( top ) {
			top.addEventListener( 'mouseenter', function () {
				clearHover( top );
			} );
			if ( ! top.classList.contains( 'has-mega' ) && ! top.classList.contains( 'has-children' ) ) {
				return;
			}
			top.addEventListener( 'mouseleave', function () {
				if ( isMobile( nav ) || nav.classList.contains( 'babl-nav--click' ) ) {
					return;
				}
				clearHover( null );
				top.classList.add( 'is-hover' );
				hoverTimer = window.setTimeout( function () {
					top.classList.remove( 'is-hover' );
				}, 300 );
			} );
		} );

		nav.querySelectorAll( '.babl-nav__item.has-mega, .babl-nav__item.has-children' ).forEach( function ( item ) {
			item.addEventListener( 'mouseenter', function () {
				if ( isMobile( nav ) ) {
					return;
				}
				place( nav, item );
				// A hover after a keyboard "close" should open it again.
				item.classList.remove( 'is-closed' );
			} );
			item.addEventListener( 'focusin', function () {
				if ( ! isMobile( nav ) ) {
					place( nav, item );
				}
			} );
		} );

		// Escape closes the open dropdown (desktop) or the panel (mobile).
		nav.addEventListener( 'keydown', function ( event ) {
			if ( event.key === 'Escape' ) {
				if ( isMobile( nav ) && nav.classList.contains( 'is-open' ) ) {
					closePanel( true );
					return;
				}
				var item = event.target.closest( '.babl-nav__item.is-open' ) || event.target.closest( '.babl-nav__item' );
				while ( item && ! item.classList.contains( 'has-children' ) && ! item.classList.contains( 'has-mega' ) ) {
					item = item.parentElement ? item.parentElement.closest( '.babl-nav__item' ) : null;
				}
				if ( item ) {
					setOpen( item, false );
					var toggle = item.querySelector( ':scope > .babl-nav__row > .babl-nav__toggle' );
					if ( toggle ) {
						toggle.focus();
					}
				}
			} else if ( event.key === 'Tab' && isMobile( nav ) && nav.classList.contains( 'is-open' ) && nav.classList.contains( 'babl-nav--m-offcanvas' ) ) {
				var list = focusables();
				if ( ! list.length ) {
					return;
				}
				var first = list[ 0 ];
				var last = list[ list.length - 1 ];
				if ( event.shiftKey && document.activeElement === first ) {
					event.preventDefault();
					last.focus();
				} else if ( ! event.shiftKey && document.activeElement === last ) {
					event.preventDefault();
					first.focus();
				}
			}
		} );

		// Clicking elsewhere closes open dropdowns.
		document.addEventListener( 'click', function ( event ) {
			if ( ! nav.contains( event.target ) ) {
				closeAll( nav );
			}
		} );

		// Following a link inside the mobile panel closes it (same-page anchors).
		panel.addEventListener( 'click', function ( event ) {
			var link = event.target.closest( 'a[href]' );
			if ( link && isMobile( nav ) && ( link.getAttribute( 'href' ) || '' ).charAt( 0 ) === '#' && link.getAttribute( 'href' ).length > 1 ) {
				closePanel( false );
			}
		} );

		var wasMobile = isMobile( nav );
		window.addEventListener( 'resize', function () {
			var mobile = isMobile( nav );
			if ( mobile !== wasMobile ) {
				closePanel( false );
				closeAll( nav );
				nav.querySelectorAll( '.babl-nav__item.is-closed' ).forEach( function ( item ) {
					item.classList.remove( 'is-closed' );
				} );
				wasMobile = mobile;
			}
			nav.querySelectorAll( '.babl-nav__item.is-open' ).forEach( function ( item ) {
				place( nav, item );
			} );
		} );
	}

	function start() {
		document.querySelectorAll( '.babl-nav' ).forEach( init );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
}() );
