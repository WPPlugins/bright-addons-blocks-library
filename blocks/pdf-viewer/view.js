/**
 * PDF Viewer: swaps the viewer for a card with open and download buttons when
 * the browser cannot show PDFs inside a page (most phones), or when the block
 * is set to always show buttons on phones.
 */
( function () {
	'use strict';

	function isPhone() {
		return !! ( window.matchMedia && window.matchMedia( '(pointer: coarse) and (max-width: 1024px)' ).matches );
	}

	function canShowPdf() {
		if ( 'boolean' === typeof window.navigator.pdfViewerEnabled ) {
			return window.navigator.pdfViewerEnabled;
		}
		// Older browsers do not say; phones usually cannot.
		return ! isPhone();
	}

	function setup( el ) {
		el.setAttribute( 'data-babl-ready', '1' );
		var useCard = ( 'buttons' === el.getAttribute( 'data-phones' ) && isPhone() ) || ! canShowPdf();
		if ( ! useCard ) {
			return;
		}
		var frame = el.querySelector( '.babl-pdf__iframe' );
		var card = el.querySelector( '.babl-pdf__fallback' );
		if ( frame ) {
			frame.setAttribute( 'src', 'about:blank' );
			frame.hidden = true;
		}
		if ( card ) {
			card.hidden = false;
		}
		el.classList.add( 'is-fallback' );
	}

	function init() {
		document.querySelectorAll( '.babl-pdf[data-phones]:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
