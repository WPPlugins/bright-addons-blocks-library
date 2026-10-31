/**
 * QR Code: draws the real code as an SVG in the visitor's browser with the
 * bundled qrcode-generator library (MIT) and wires the download button.
 * Nothing is sent to any outside service.
 */
( function () {
	'use strict';

	var NS = 'http://www.w3.org/2000/svg';

	function make( tag, attrs ) {
		var node = document.createElementNS( NS, tag );
		Object.keys( attrs ).forEach( function ( key ) {
			node.setAttribute( key, attrs[ key ] );
		} );
		return node;
	}

	function inEye( r, c, n ) {
		return ( r < 7 && c < 7 ) || ( r < 7 && c >= n - 7 ) || ( r >= n - 7 && c < 7 );
	}

	function roundRect( x, y, w, h, r ) {
		if ( ! r ) {
			return 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z';
		}
		return 'M' + ( x + r ) + ' ' + y + 'h' + ( w - 2 * r ) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r +
			'v' + ( h - 2 * r ) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' ' + r +
			'h-' + ( w - 2 * r ) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' -' + r +
			'v-' + ( h - 2 * r ) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' -' + r + 'z';
	}

	function eye( svg, x, y, style, color ) {
		var g = make( 'g', { fill: color } );
		if ( 'circle' === style ) {
			g.appendChild( make( 'path', {
				'fill-rule': 'evenodd',
				d: 'M' + ( x + 3.5 ) + ' ' + y + 'a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z' +
					'M' + ( x + 3.5 ) + ' ' + ( y + 1 ) + 'a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z',
			} ) );
			g.appendChild( make( 'circle', { cx: x + 3.5, cy: y + 3.5, r: 1.5 } ) );
		} else {
			var round = 'rounded' === style;
			g.appendChild( make( 'path', {
				'fill-rule': 'evenodd',
				d: roundRect( x, y, 7, 7, round ? 2 : 0 ) + roundRect( x + 1, y + 1, 5, 5, round ? 1.3 : 0 ),
			} ) );
			g.appendChild( make( 'rect', { x: x + 2, y: y + 2, width: 3, height: 3, rx: round ? 0.9 : 0 } ) );
		}
		svg.appendChild( g );
	}

	// Colors may be theme presets (CSS variables); SVG attributes and downloads need real values.
	function readColors( root ) {
		function get( name, fallback ) {
			var probe = document.createElement( 'span' );
			probe.style.color = 'var(' + name + ', ' + fallback + ')';
			probe.style.display = 'none';
			root.appendChild( probe );
			var value = window.getComputedStyle( probe ).color || fallback;
			root.removeChild( probe );
			return value;
		}
		return {
			dark: get( '--babl-qr-dark', '#14122b' ),
			eye: get( '--babl-qr-eye', '#6f4efb' ),
			light: get( '--babl-qr-light', '#ffffff' ),
		};
	}

	function build( cfg, colors ) {
		var qr = window.qrcode( 0, cfg.level || 'M' );
		qr.addData( cfg.data, 'Byte' );
		qr.make();

		var n = qr.getModuleCount();
		var m = Math.max( 0, Math.min( 8, parseInt( cfg.margin, 10 ) || 0 ) );
		var total = n + m * 2;
		var svg = make( 'svg', {
			xmlns: NS,
			viewBox: '0 0 ' + total + ' ' + total,
			width: total * 10,
			height: total * 10,
			'aria-hidden': 'true',
			focusable: 'false',
		} );
		var transparent = /^rgba\(.*,\s*0\)$/.test( colors.light ) || 'transparent' === colors.light;
		if ( ! transparent ) {
			svg.appendChild( make( 'rect', { width: total, height: total, fill: colors.light } ) );
		}

		var dots = make( 'g', { fill: colors.dark } );
		var path = '';
		for ( var r = 0; r < n; r++ ) {
			for ( var c = 0; c < n; c++ ) {
				if ( ! qr.isDark( r, c ) || inEye( r, c, n ) ) {
					continue;
				}
				var x = c + m;
				var y = r + m;
				if ( 'dots' === cfg.dots ) {
					dots.appendChild( make( 'circle', { cx: x + 0.5, cy: y + 0.5, r: 0.45 } ) );
				} else if ( 'rounded' === cfg.dots ) {
					dots.appendChild( make( 'rect', { x: x + 0.05, y: y + 0.05, width: 0.9, height: 0.9, rx: 0.32 } ) );
				} else {
					path += 'M' + x + ' ' + y + 'h1v1h-1z';
				}
			}
		}
		if ( path ) {
			dots.setAttribute( 'shape-rendering', 'crispEdges' );
			dots.appendChild( make( 'path', { d: path } ) );
		}
		svg.appendChild( dots );

		eye( svg, m, m, cfg.eyes, colors.eye );
		eye( svg, n - 7 + m, m, cfg.eyes, colors.eye );
		eye( svg, m, n - 7 + m, cfg.eyes, colors.eye );

		if ( cfg.logo ) {
			var pct = Math.max( 10, Math.min( 28, parseFloat( cfg.logoPct ) || 22 ) ) / 100;
			var size = n * pct;
			var pos = m + ( n - size ) / 2;
			var pad = 0.6;
			svg.appendChild( make( 'rect', {
				x: pos - pad,
				y: pos - pad,
				width: size + pad * 2,
				height: size + pad * 2,
				rx: 1,
				fill: transparent ? '#ffffff' : colors.light,
			} ) );
			var img = make( 'image', {
				x: pos,
				y: pos,
				width: size,
				height: size,
				preserveAspectRatio: 'xMidYMid meet',
			} );
			img.setAttribute( 'href', cfg.logo );
			svg.appendChild( img );
		}
		return svg;
	}

	function save( blob, name ) {
		var link = document.createElement( 'a' );
		link.href = window.URL.createObjectURL( blob );
		link.download = name;
		document.body.appendChild( link );
		link.click();
		window.setTimeout( function () {
			window.URL.revokeObjectURL( link.href );
			link.parentNode.removeChild( link );
		}, 1000 );
	}

	// Embed the logo as a data URL so the downloaded file works on its own.
	function inlineLogo( svg, done ) {
		var image = svg.querySelector( 'image' );
		if ( ! image || ! window.fetch ) {
			done();
			return;
		}
		window.fetch( image.getAttribute( 'href' ) ).then( function ( res ) {
			return res.blob();
		} ).then( function ( blob ) {
			var reader = new window.FileReader();
			reader.onload = function () {
				image.setAttribute( 'href', reader.result );
				done();
			};
			reader.onerror = done;
			reader.readAsDataURL( blob );
		} ).catch( done );
	}

	function download( svg, cfg ) {
		var copy = svg.cloneNode( true );
		copy.removeAttribute( 'aria-hidden' );
		copy.removeAttribute( 'focusable' );
		var name = ( cfg.file || 'qr-code' ).replace( /[^a-z0-9_-]+/gi, '-' );

		inlineLogo( copy, function () {
			var text = new window.XMLSerializer().serializeToString( copy );
			var svgBlob = new window.Blob( [ text ], { type: 'image/svg+xml' } );
			if ( 'svg' === cfg.format ) {
				save( svgBlob, name + '.svg' );
				return;
			}
			var img = new window.Image();
			var url = window.URL.createObjectURL( svgBlob );
			img.onload = function () {
				try {
					var canvas = document.createElement( 'canvas' );
					canvas.width = 1024;
					canvas.height = 1024;
					canvas.getContext( '2d' ).drawImage( img, 0, 0, 1024, 1024 );
					canvas.toBlob( function ( png ) {
						save( png || svgBlob, name + ( png ? '.png' : '.svg' ) );
					}, 'image/png' );
				} catch ( e ) {
					// A logo from another site blocks the PNG; the SVG still works.
					save( svgBlob, name + '.svg' );
				}
				window.URL.revokeObjectURL( url );
			};
			img.onerror = function () {
				save( svgBlob, name + '.svg' );
				window.URL.revokeObjectURL( url );
			};
			img.src = url;
		} );
	}

	function setup( root ) {
		root.setAttribute( 'data-babl-ready', '1' );
		var cfg;
		try {
			cfg = JSON.parse( root.getAttribute( 'data-config' ) || '{}' );
		} catch ( e ) {
			return;
		}
		if ( cfg.current ) {
			cfg.data = window.location.href.split( '#' )[ 0 ];
		}
		var holder = root.querySelector( '.babl-qr__code' );
		if ( ! cfg.data || ! holder ) {
			return;
		}
		var svg;
		try {
			svg = build( cfg, readColors( root ) );
		} catch ( e ) {
			// Too much text for a QR code: keep the preview, flag it.
			root.classList.add( 'is-too-long' );
			return;
		}
		holder.textContent = '';
		holder.appendChild( svg );
		root.classList.add( 'is-ready' );

		var button = root.querySelector( '.babl-qr__download' );
		if ( button ) {
			button.hidden = false;
			button.addEventListener( 'click', function () {
				download( svg, cfg );
			} );
		}
	}

	function init() {
		if ( 'function' !== typeof window.qrcode ) {
			return;
		}
		// Encode text as UTF-8 so accents and emoji scan correctly.
		if ( window.qrcode.stringToBytesFuncs && window.qrcode.stringToBytesFuncs[ 'UTF-8' ] ) {
			window.qrcode.stringToBytes = window.qrcode.stringToBytesFuncs[ 'UTF-8' ];
		}
		document.querySelectorAll( '.babl-qr[data-config]:not([data-babl-ready])' ).forEach( setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
