/**
 * Style options for every Bright Addons block: text size, heading size, margin and padding per device,
 * button width for the Dual Button, content alignment for Sections and Columns.
 * The same CSS is printed on the page by includes/blocks/style-ext.php (Bright Addons for Gutenberg Blocks).
 */
( function ( wp ) {
	'use strict';

	if ( ! wp || ! wp.hooks || ! wp.blockEditor || ! wp.components ) {
		return;
	}

	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var C = wp.components;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var __ = wp.i18n.__;
	var ATTR = 'babpStyle';
	var UnitControl = C.__experimentalUnitControl || C.UnitControl || null;
	var BoxControl = C.__experimentalBoxControl || C.BoxControl || null;
	var DEVICES = [
		{ key: 'd', store: 'Desktop', label: __( 'Desktop', 'bright-addons-blocks-library' ), icon: 'desktop', media: '' },
		{ key: 't', store: 'Tablet', label: __( 'Tablet', 'bright-addons-blocks-library' ), icon: 'tablet', media: '@media (max-width:1024px)' },
		{ key: 'm', store: 'Mobile', label: __( 'Phone', 'bright-addons-blocks-library' ), icon: 'smartphone', media: '@media (max-width:767px)' },
	];
	var LAYOUT = [ 'bright-addons/section', 'bright-addons/column', 'bright-addons/container', 'bright-addons-pro/container' ];
	var UNITS = [
		{ value: 'px', label: 'px' },
		{ value: '%', label: '%' },
		{ value: 'em', label: 'em' },
		{ value: 'rem', label: 'rem' },
		{ value: 'vw', label: 'vw' },
		{ value: 'vh', label: 'vh' },
	];

	function applies( name ) {
		return 'string' === typeof name && ( 0 === name.indexOf( 'bright-addons/' ) || 0 === name.indexOf( 'bright-addons-pro/' ) );
	}

	wp.hooks.addFilter( 'blocks.registerBlockType', 'babl/style-ext/attribute', function ( settings, name ) {
		if ( ! settings || ! applies( name ) ) {
			return settings;
		}
		if ( settings.attributes && settings.attributes[ ATTR ] ) {
			return settings;
		}
		settings.attributes = Object.assign( {}, settings.attributes || {} );
		settings.attributes[ ATTR ] = { type: 'object', default: {} };
		return settings;
	} );

	/* Same checks as BABP_Style_Ext::length(). */
	function length( value, negative ) {
		var v;
		var m;
		if ( 'number' === typeof value ) {
			value = String( value );
		}
		if ( 'string' !== typeof value ) {
			return '';
		}
		v = value.trim();
		if ( /^-?\d+(\.\d+)?$/.test( v ) ) {
			v += 'px';
		}
		m = /^(-?)(\d{1,4}(?:\.\d{1,3})?)(px|%|em|rem|vw|vh)$/.exec( v );
		if ( ! m || ( '-' === m[ 1 ] && ! negative ) ) {
			return '';
		}
		return v;
	}

	function at( s, group, device ) {
		return s && s[ group ] && 'object' === typeof s[ group ] && undefined !== s[ group ][ device ] ? s[ group ][ device ] : null;
	}

	var FLEX = {
		dir: [ 'flex-direction', [ 'column', 'row', 'column-reverse', 'row-reverse' ] ],
		jc: [ 'justify-content', [ 'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly' ] ],
		ai: [ 'align-items', [ 'stretch', 'flex-start', 'center', 'flex-end' ] ],
		wrap: [ 'flex-wrap', [ 'nowrap', 'wrap' ] ],
	};

	/* Same rules as BABP_Style_Ext::css(). */
	function buildCss( s, name, root ) {
		var fn = LAYOUT.indexOf( name ) !== -1 ? ':where' : ':is';
		var text = [ '', ' ' + fn + '(p,li,dd,dt,blockquote,figcaption,label,small,button,.babl-btn,.bapro-btn,[class*="__btn"],[class*="__text"],[class*="__desc"],[class*="__content"],[class*="__message"],[class*="__excerpt"])' ];
		var heads = [ ' ' + fn + '(h1,h2,h3,h4,h5,h6,[class*="__title"],[class*="__heading"],[class*="__name"])' ];
		var sides = [ 'top', 'right', 'bottom', 'left' ];
		var css = '';
		function sel( parts ) {
			return ( parts || [ '' ] ).map( function ( p ) {
				return root + p;
			} ).join( ',' );
		}
		DEVICES.forEach( function ( dev ) {
			var d = dev.key;
			var rules = [];
			var fs;
			var hs;
			function add( selector, decl ) {
				if ( decl ) {
					rules.push( selector + '{' + decl + '}' );
				}
			}
			fs = length( at( s, 'fs', d ) );
			if ( fs ) {
				add( sel( text ), 'font-size:' + fs );
			}
			hs = length( at( s, 'hs', d ) );
			if ( hs ) {
				add( sel( heads ), 'font-size:' + hs );
			}
			if ( s && s.ty && 'object' === typeof s.ty ) {
				Object.keys( s.ty ).slice( 0, 20 ).forEach( function ( cls ) {
					var size = s.ty[ cls ] && 'object' === typeof s.ty[ cls ] ? length( s.ty[ cls ][ d ] ) : '';
					if ( size && /^[a-z][a-z0-9-]{0,40}__[a-z0-9-]{1,40}$/.test( cls ) ) {
						add( sel( [ ' .' + cls ] ), 'font-size:' + size );
					}
				} );
			}
			[ [ 'mg', 'margin' ], [ 'pd', 'padding' ] ].forEach( function ( pair ) {
				var box = at( s, pair[ 0 ], d );
				var decl = '';
				sides.forEach( function ( side ) {
					var v = box && 'object' === typeof box ? length( box[ side ], 'mg' === pair[ 0 ] ) : '';
					if ( v ) {
						decl += pair[ 1 ] + '-' + side + ':' + v + ';';
					}
				} );
				add( sel(), decl );
			} );
			if ( 'bright-addons/dual-button' === name ) {
				var buttons = [ ' .babl-dualbtn__primary', ' .babl-dualbtn__secondary' ];
				var full = at( s, 'bf', d );
				var width = length( at( s, 'bw', d ) );
				if ( true === full ) {
					add( sel(), 'width:100%;align-self:stretch' );
					add( sel( buttons ), 'width:100%;flex:1 1 100%;justify-content:center' );
				} else if ( width ) {
					add( sel( buttons ), 'width:' + width + ';max-width:100%;flex:0 0 auto;justify-content:center' );
				} else if ( false === full && 'd' !== d ) {
					add( sel(), 'width:auto;align-self:auto' );
					add( sel( buttons ), 'width:auto;flex:0 0 auto' );
				}
			}
			if ( 'bright-addons/column' === name || 'bright-addons/section' === name ) {
				var inner = 'bright-addons/column' === name ? '.babl-column > .babl-column__inner' : '.babl-section > .babl-section__inner';
				var vals = at( s, 'fl', d );
				var decl = '';
				Object.keys( FLEX ).forEach( function ( key ) {
					var v;
					if ( 'bright-addons/section' === name && 'dir' === key ) {
						return;
					}
					v = vals && 'object' === typeof vals && undefined !== vals[ key ] ? String( vals[ key ] ) : '';
					if ( FLEX[ key ][ 1 ].indexOf( v ) !== -1 ) {
						decl += FLEX[ key ][ 0 ] + ':' + v + ';';
					}
				} );
				if ( decl && 'bright-addons/column' === name ) {
					decl = 'display:flex;' + decl;
				}
				add( sel( [ inner ] ), decl );
			}
			if ( LAYOUT.indexOf( name ) !== -1 ) {
				var mw = length( at( s, 'mw', d ) );
				var mh = length( at( s, 'mh', d ) );
				var rows = Number( at( s, 'gr', d ) );
				add( sel(), ( mw ? 'min-width:' + mw + ';' : '' ) + ( mh ? 'min-height:' + mh + ';' : '' ) );
				if ( rows >= 1 && rows <= 12 && name.indexOf( 'container' ) !== -1 ) {
					add( sel( [ ' > .babl-con__inner' ] ), 'grid-template-rows:repeat(' + Math.floor( rows ) + ',minmax(0,1fr))' );
				}
			}
			if ( rules.length ) {
				css += dev.media ? dev.media + '{' + rules.join( '' ) + '}' : rules.join( '' );
			}
		} );
		var share = Number( s && s.fr );
		if ( share > 0 && share <= 100 && name.indexOf( 'container' ) !== -1 ) {
			css += '@media (min-width:768px){.babl-con--flex > .babl-con__inner > ' + root + '{flex:' + Math.round( share * 100 ) / 100 + ' 1 0%;min-width:0}}';
		}
		return css;
	}

	/* Column structures, the same choice as Elementor. */
	var SECTION_PRESETS = [
		[ 100 ], [ 50, 50 ], [ 33.33, 33.33, 33.34 ], [ 25, 25, 25, 25 ], [ 20, 20, 20, 20, 20 ], [ 16.66, 16.66, 16.66, 16.66, 16.66, 16.7 ],
		[ 33.33, 66.67 ], [ 66.67, 33.33 ], [ 25, 75 ], [ 75, 25 ], [ 40, 60 ], [ 60, 40 ],
		[ 25, 25, 50 ], [ 50, 25, 25 ], [ 25, 50, 25 ], [ 16.66, 66.67, 16.67 ], [ 20, 60, 20 ], [ 30, 40, 30 ],
	];
	var GRID_PRESETS = [ [ 2, 1 ], [ 3, 1 ], [ 4, 1 ], [ 1, 2 ], [ 2, 2 ], [ 3, 2 ], [ 4, 2 ], [ 2, 3 ], [ 3, 3 ], [ 4, 3 ], [ 6, 1 ], [ 6, 2 ] ];

	function PresetButton( props ) {
		var cols = props.cols;
		return el( 'button', {
			type: 'button',
			className: 'babl-st-preset',
			title: props.title,
			'aria-label': props.title,
			onClick: props.onClick,
			style: { display: 'flex', gap: '3px', width: '100%', height: '34px', padding: '4px', border: '1px solid #c3c4c7', borderRadius: '4px', background: '#fff', cursor: 'pointer' },
		}, props.grid ? el( 'span', { style: { display: 'grid', gridTemplateColumns: 'repeat(' + cols[ 0 ] + ',1fr)', gridTemplateRows: 'repeat(' + cols[ 1 ] + ',1fr)', gap: '2px', width: '100%' } },
			Array.apply( null, Array( cols[ 0 ] * cols[ 1 ] ) ).map( function ( x, i ) {
				return el( 'span', { key: i, style: { background: '#c9cdd4', borderRadius: '2px' } } );
			} )
		) : cols.map( function ( w, i ) {
			return el( 'span', { key: i, style: { flex: w + ' 1 0', background: '#c9cdd4', borderRadius: '2px' } } );
		} ) );
	}

	function PresetGrid( props ) {
		return el( 'div', { style: { display: 'grid', gridTemplateColumns: 'repeat(' + ( props.perRow || 3 ) + ',1fr)', gap: '8px', marginBottom: '12px' } }, props.children );
	}

	function label( cols ) {
		return cols.map( function ( w ) {
			return Math.round( w );
		} ).join( ' / ' );
	}

	/* New columns for a section, keeping the blocks of the old columns (extra ones go to the last column). */
	function sectionColumns( existing, widths ) {
		var out = widths.map( function ( w, i ) {
			var old = existing[ i ];
			var attrs = old ? Object.assign( {}, old.attributes ) : {};
			attrs.width = { d: w, t: '', m: '' };
			var inner = old ? old.innerBlocks.map( function ( b ) {
				return wp.blocks.cloneBlock( b );
			} ) : [];
			return wp.blocks.createBlock( 'bright-addons/column', attrs, inner );
		} );
		existing.slice( widths.length ).forEach( function ( old ) {
			var last = out[ out.length - 1 ];
			old.innerBlocks.forEach( function ( b ) {
				last.innerBlocks.push( wp.blocks.cloneBlock( b ) );
			} );
		} );
		return out;
	}

	function structureFlex( clientId, existing, widths, setAttributes ) {
		var children = widths.map( function ( w, i ) {
			var old = existing[ i ];
			var style = old && old.attributes.babpStyle ? Object.assign( {}, old.attributes.babpStyle ) : {};
			style.fr = w;
			return wp.blocks.createBlock( 'bright-addons/container', Object.assign( {}, old ? old.attributes : { direction: { d: 'column', t: '', m: 'column' }, padding: { d: { top: '16', right: '16', bottom: '16', left: '16' } } }, { babpStyle: style } ), old ? old.innerBlocks.map( function ( b ) {
				return wp.blocks.cloneBlock( b );
			} ) : [] );
		} );
		setAttributes( { display: 'flex', direction: { d: 'row', t: '', m: 'column' } } );
		wp.data.dispatch( 'core/block-editor' ).replaceInnerBlocks( clientId, children, false );
	}

	function structureGrid( clientId, existing, cols, rows, attributes, setAttributes ) {
		var count = cols * rows;
		var children = [];
		for ( var i = 0; i < Math.max( count, existing.length ); i++ ) {
			children.push( existing[ i ] ? wp.blocks.cloneBlock( existing[ i ] ) : wp.blocks.createBlock( 'bright-addons/container', { direction: { d: 'column', t: '', m: 'column' }, padding: { d: { top: '16', right: '16', bottom: '16', left: '16' } } } ) );
		}
		var style = Object.assign( {}, attributes.babpStyle || {} );
		style.gr = { d: rows };
		setAttributes( { display: 'grid', gridCols: { d: cols, t: Math.min( cols, 2 ), m: 1 }, babpStyle: style } );
		wp.data.dispatch( 'core/block-editor' ).replaceInnerBlocks( clientId, children, false );
	}

	function ContainerPresets( props ) {
		var tab = props.tab;
		return el( Fragment, null,
			el( 'div', { style: { display: 'flex', gap: '6px', marginBottom: '10px' } },
				el( C.Button, { variant: 'flex' === tab ? 'primary' : 'secondary', size: 'small', onClick: function () {
					props.setTab( 'flex' );
				} }, __( 'Flexbox', 'bright-addons-blocks-library' ) ),
				el( C.Button, { variant: 'grid' === tab ? 'primary' : 'secondary', size: 'small', onClick: function () {
					props.setTab( 'grid' );
				} }, __( 'Grid', 'bright-addons-blocks-library' ) )
			),
			'flex' === tab ? el( PresetGrid, { perRow: props.perRow }, SECTION_PRESETS.map( function ( cols, i ) {
				return el( PresetButton, { key: i, cols: cols, title: label( cols ), onClick: function () {
					props.onFlex( cols );
				} } );
			} ) ) : el( PresetGrid, { perRow: props.perRow }, GRID_PRESETS.map( function ( g, i ) {
				/* translators: 1: columns, 2: rows. */
				var t = wp.i18n.sprintf( __( '%1$d columns, %2$d rows', 'bright-addons-blocks-library' ), g[ 0 ], g[ 1 ] );
				return el( PresetButton, { key: i, grid: true, cols: g, title: t, onClick: function () {
					props.onGrid( g[ 0 ], g[ 1 ] );
				} } );
			} ) )
		);
	}

	function currentDevice( select ) {
		var type = 'Desktop';
		var sel;
		select = select || wp.data.select;
		try {
			sel = select( 'core/editor' );
			if ( sel && sel.getDeviceType ) {
				type = sel.getDeviceType();
			} else {
				sel = select( 'core/edit-post' );
				if ( sel && sel.__experimentalGetPreviewDeviceType ) {
					type = sel.__experimentalGetPreviewDeviceType();
				}
			}
		} catch ( e ) {
			type = 'Desktop';
		}
		return 'Tablet' === type ? 't' : ( 'Mobile' === type ? 'm' : 'd' );
	}

	function setDevice( key ) {
		var store = 'Desktop';
		DEVICES.forEach( function ( dev ) {
			if ( dev.key === key ) {
				store = dev.store;
			}
		} );
		try {
			var ed = wp.data.dispatch( 'core/editor' );
			if ( ed && ed.setDeviceType ) {
				ed.setDeviceType( store );
				return;
			}
			var post = wp.data.dispatch( 'core/edit-post' );
			if ( post && post.__experimentalSetPreviewDeviceType ) {
				post.__experimentalSetPreviewDeviceType( store );
			}
		} catch ( e ) {}
	}

	function DeviceTabs( props ) {
		return el( 'div', { className: 'babl-st-devices', style: { display: 'flex', gap: '4px', marginBottom: '12px' } },
			DEVICES.map( function ( dev ) {
				return el( C.Button, {
					key: dev.key,
					icon: dev.icon,
					label: dev.label,
					showTooltip: true,
					isPressed: props.device === dev.key,
					variant: props.device === dev.key ? 'primary' : 'tertiary',
					size: 'small',
					onClick: function () {
						props.onChange( dev.key );
					},
				} );
			} ),
			el( 'span', { style: { alignSelf: 'center', marginLeft: '6px', fontSize: '11px', opacity: 0.8 } },
				DEVICES.filter( function ( dev ) {
					return dev.key === props.device;
				} )[ 0 ].label
			)
		);
	}

	function hasAny( s, group ) {
		var v = s && s[ group ];
		return !! ( v && 'object' === typeof v && Object.keys( v ).length );
	}

	function Length( props ) {
		if ( UnitControl ) {
			return el( UnitControl, {
				label: props.label,
				value: props.value || '',
				units: props.units || UNITS,
				min: props.negative ? undefined : 0,
				onChange: function ( v ) {
					props.onChange( v );
				},
				__next40pxDefaultSize: true,
			} );
		}
		return el( C.TextControl, {
			label: props.label,
			help: __( 'A number with a unit, for example 16px, 1.2em or 50%.', 'bright-addons-blocks-library' ),
			value: props.value || '',
			onChange: props.onChange,
		} );
	}

	function Box( props ) {
		var value = props.value && 'object' === typeof props.value ? props.value : {};
		if ( BoxControl ) {
			return el( BoxControl, {
				label: props.label,
				values: value,
				units: UNITS.filter( function ( u ) {
					return 'vh' !== u.value;
				} ),
				inputProps: props.negative ? { min: -2000 } : { min: 0 },
				allowReset: true,
				onChange: function ( v ) {
					props.onChange( v || {} );
				},
				__next40pxDefaultSize: true,
			} );
		}
		return el( C.BaseControl, { label: props.label },
			[ 'top', 'right', 'bottom', 'left' ].map( function ( side ) {
				return el( C.TextControl, {
					key: side,
					label: side,
					value: value[ side ] || '',
					onChange: function ( v ) {
						var next = Object.assign( {}, value );
						next[ side ] = v;
						props.onChange( next );
					},
				} );
			} )
		);
	}

	var withStyle = wp.compose.createHigherOrderComponent( function ( BlockEdit ) {
		return function ( props ) {
			var device = wp.data.useSelect( function ( select ) {
				return currentDevice( select );
			}, [] );
			var isContainer = 'bright-addons/container' === props.name || 'bright-addons-pro/container' === props.name;
			var watchInner = 'bright-addons/section' === props.name || isContainer;
			var inner = wp.data.useSelect( function ( select ) {
				return watchInner ? select( 'core/block-editor' ).getBlocks( props.clientId ) : [];
			}, [ props.clientId, watchInner ] );
			var tabState = wp.element.useState( '' );
			var presetTab = tabState[ 0 ];
			var setPresetTab = tabState[ 1 ];
			if ( ! applies( props.name ) || ! props.attributes ) {
				return el( BlockEdit, props );
			}
			var s = props.attributes[ ATTR ] && 'object' === typeof props.attributes[ ATTR ] ? props.attributes[ ATTR ] : {};
			var css = Object.keys( s ).length ? buildCss( s, props.name, '#block-' + props.clientId ) : '';
			var style = css ? el( 'style', { key: 'babl-st' }, css ) : null;
			if ( ! props.isSelected ) {
				return el( Fragment, null, style, el( BlockEdit, props ) );
			}

			function value( group ) {
				return at( s, group, device );
			}
			function update( group, v ) {
				var next = Object.assign( {}, s );
				var g = Object.assign( {}, next[ group ] && 'object' === typeof next[ group ] ? next[ group ] : {} );
				var empty = undefined === v || null === v || '' === v || ( 'object' === typeof v && ! Object.keys( v ).filter( function ( k ) {
					return undefined !== v[ k ] && '' !== v[ k ];
				} ).length );
				if ( empty ) {
					delete g[ device ];
				} else {
					g[ device ] = v;
				}
				if ( Object.keys( g ).length ) {
					next[ group ] = g;
				} else {
					delete next[ group ];
				}
				var patch = {};
				patch[ ATTR ] = next;
				props.setAttributes( patch );
			}
			function flexValue( key ) {
				var f = value( 'fl' );
				return f && f[ key ] ? f[ key ] : '';
			}
			function flexUpdate( key, v ) {
				var f = Object.assign( {}, value( 'fl' ) || {} );
				if ( v ) {
					f[ key ] = v;
				} else {
					delete f[ key ];
				}
				update( 'fl', f );
			}
			var tabs = el( DeviceTabs, { device: device, onChange: setDevice } );
			var panels = [];

			var typeAttrs = ( wp.blocks.getBlockType( props.name ) || {} ).attributes || {};
			var ownKeys = Object.keys( typeAttrs ).map( function ( k ) {
				return k.toLowerCase();
			} );
			var hasOwn = function ( names ) {
				return names.some( function ( n ) {
					return ownKeys.indexOf( n.toLowerCase() ) !== -1;
				} );
			};
			/* Text items of this block, without the ones the block already sizes itself. */
			var items = ( ( window.bablStyleItems || {} )[ props.name ] || [] ).filter( function ( it ) {
				var part = String( it.c ).split( '__' )[ 1 ] || '';
				var camel = part.replace( /-([a-z0-9])/g, function ( m, c ) {
					return c.toUpperCase();
				} );
				return ! hasOwn( [ camel + 'Size', camel + 'FontSize', camel + 'Fs' ] );
			} );
			function itemValue( cls ) {
				return s.ty && s.ty[ cls ] && undefined !== s.ty[ cls ][ device ] ? s.ty[ cls ][ device ] : '';
			}
			function itemUpdate( cls, v ) {
				var ty = Object.assign( {}, s.ty || {} );
				var one = Object.assign( {}, ty[ cls ] || {} );
				if ( v ) {
					one[ device ] = v;
				} else {
					delete one[ device ];
				}
				if ( Object.keys( one ).length ) {
					ty[ cls ] = one;
				} else {
					delete ty[ cls ];
				}
				var next = Object.assign( {}, props.attributes[ ATTR ] || {} );
				if ( Object.keys( ty ).length ) {
					next.ty = ty;
				} else {
					delete next.ty;
				}
				var patch = {};
				patch[ ATTR ] = next;
				props.setAttributes( patch );
			}
			var sizeRows = [ el( Length, { key: 'fs', label: __( 'All text in the block', 'bright-addons-blocks-library' ), value: value( 'fs' ), onChange: function ( v ) {
				update( 'fs', v );
			} } ) ];
			if ( ! items.length && ! hasOwn( [ 'titleSize', 'headingSize' ] ) ) {
				sizeRows.push( el( 'div', { key: 'gap-hs', style: { height: '12px' } } ) );
				sizeRows.push( el( Length, { key: 'hs', label: __( 'Headings and titles', 'bright-addons-blocks-library' ), value: value( 'hs' ), onChange: function ( v ) {
					update( 'hs', v );
				} } ) );
			}
			items.forEach( function ( it ) {
				sizeRows.push( el( 'div', { key: 'gap-' + it.c, style: { height: '12px' } } ) );
				sizeRows.push( el( Length, { key: it.c, label: it.l, value: itemValue( it.c ), onChange: function ( v ) {
					itemUpdate( it.c, v );
				} } ) );
			} );
			panels.push( el( C.PanelBody, { key: 'type', title: __( 'Font sizes', 'bright-addons-blocks-library' ) + ( hasAny( s, 'fs' ) || hasAny( s, 'hs' ) || ( s.ty && Object.keys( s.ty ).length ) ? ' ●' : '' ), initialOpen: false },
				tabs,
				sizeRows,
				el( 'p', { className: 'components-base-control__help' }, __( 'Empty means the size of the block style. A smaller screen uses the larger screen value until you set its own.', 'bright-addons-blocks-library' ) )
			) );

			/* Margin and padding, only the ones the block does not have already. */
			var ownMargin = hasOwn( [ 'margin' ] );
			var ownPadding = hasOwn( [ 'padding' ] );
			if ( ! ownMargin || ! ownPadding ) {
				panels.push( el( C.PanelBody, { key: 'space', title: ( ownPadding ? __( 'Margin', 'bright-addons-blocks-library' ) : ( ownMargin ? __( 'Padding', 'bright-addons-blocks-library' ) : __( 'Margin and padding', 'bright-addons-blocks-library' ) ) ) + ( hasAny( s, 'mg' ) || hasAny( s, 'pd' ) ? ' ●' : '' ), initialOpen: false },
					tabs,
					ownMargin ? null : el( Box, { label: __( 'Margin', 'bright-addons-blocks-library' ), negative: true, value: value( 'mg' ), onChange: function ( v ) {
						update( 'mg', v );
					} } ),
					ownMargin || ownPadding ? null : el( 'div', { style: { height: '12px' } } ),
					ownPadding ? null : el( Box, { label: __( 'Padding', 'bright-addons-blocks-library' ), value: value( 'pd' ), onChange: function ( v ) {
						update( 'pd', v );
					} } )
				) );
			}

			if ( 'bright-addons/dual-button' === props.name ) {
				var full = value( 'bf' );
				panels.push( el( C.PanelBody, { key: 'btnw', title: __( 'Button width', 'bright-addons-blocks-library' ) + ( hasAny( s, 'bw' ) || hasAny( s, 'bf' ) ? ' ●' : '' ), initialOpen: false },
					tabs,
					el( C.SelectControl, {
						label: __( 'Full width', 'bright-addons-blocks-library' ),
						value: true === full ? 'yes' : ( false === full ? 'no' : '' ),
						options: [
							{ value: '', label: 'd' === device ? __( 'No', 'bright-addons-blocks-library' ) : __( 'Same as the larger screen', 'bright-addons-blocks-library' ) },
							{ value: 'yes', label: __( 'Yes, full width', 'bright-addons-blocks-library' ) },
							{ value: 'no', label: __( 'No, custom or auto width', 'bright-addons-blocks-library' ) },
						],
						onChange: function ( v ) {
							update( 'bf', 'yes' === v ? true : ( 'no' === v ? false : null ) );
						},
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
					} ),
					el( 'div', { style: { height: '12px' } } ),
					true === full ? null : el( Length, { label: __( 'Width of each button', 'bright-addons-blocks-library' ), units: UNITS.filter( function ( u ) {
						return 'vh' !== u.value;
					} ), value: value( 'bw' ), onChange: function ( v ) {
						update( 'bw', v );
					} } ),
					el( 'p', { className: 'components-base-control__help' }, __( 'Full width puts each button on its own line. A width in % is a share of the block width.', 'bright-addons-blocks-library' ) )
				) );
			}

			if ( 'bright-addons/column' === props.name || 'bright-addons/section' === props.name ) {
				var isColumn = 'bright-addons/column' === props.name;
				var dir = isColumn ? ( flexValue( 'dir' ) || 'column' ) : 'row';
				var row = 'row' === dir || 'row-reverse' === dir;
				var place = [
					{ value: '', label: __( 'Default', 'bright-addons-blocks-library' ) },
					{ value: 'flex-start', label: __( 'Start', 'bright-addons-blocks-library' ) },
					{ value: 'center', label: __( 'Center', 'bright-addons-blocks-library' ) },
					{ value: 'flex-end', label: __( 'End', 'bright-addons-blocks-library' ) },
				];
				var spread = place.concat( [
					{ value: 'space-between', label: __( 'Space between', 'bright-addons-blocks-library' ) },
					{ value: 'space-around', label: __( 'Space around', 'bright-addons-blocks-library' ) },
					{ value: 'space-evenly', label: __( 'Space evenly', 'bright-addons-blocks-library' ) },
				] );
				var stretch = place.concat( [ { value: 'stretch', label: __( 'Stretch', 'bright-addons-blocks-library' ) } ] );
				var jc = el( C.SelectControl, { key: 'jc', label: row ? __( 'Horizontal alignment', 'bright-addons-blocks-library' ) : __( 'Vertical alignment', 'bright-addons-blocks-library' ), value: flexValue( 'jc' ), options: spread, onChange: function ( v ) {
					flexUpdate( 'jc', v );
				}, __next40pxDefaultSize: true } );
				var ai = el( C.SelectControl, { key: 'ai', label: row ? __( 'Vertical alignment', 'bright-addons-blocks-library' ) : __( 'Horizontal alignment', 'bright-addons-blocks-library' ), value: flexValue( 'ai' ), options: stretch, onChange: function ( v ) {
					flexUpdate( 'ai', v );
				}, __next40pxDefaultSize: true } );
				panels.push( el( C.PanelBody, { key: 'flex', title: __( 'Content alignment', 'bright-addons-blocks-library' ) + ( hasAny( s, 'fl' ) ? ' ●' : '' ), initialOpen: false },
					tabs,
					isColumn ? el( C.SelectControl, { label: __( 'Direction', 'bright-addons-blocks-library' ), value: flexValue( 'dir' ), options: [
						{ value: '', label: __( 'Default (vertical)', 'bright-addons-blocks-library' ) },
						{ value: 'column', label: __( 'Vertical', 'bright-addons-blocks-library' ) },
						{ value: 'row', label: __( 'Horizontal', 'bright-addons-blocks-library' ) },
						{ value: 'column-reverse', label: __( 'Vertical, reversed', 'bright-addons-blocks-library' ) },
						{ value: 'row-reverse', label: __( 'Horizontal, reversed', 'bright-addons-blocks-library' ) },
					], onChange: function ( v ) {
						flexUpdate( 'dir', v );
					}, __next40pxDefaultSize: true } ) : null,
					/* The block's own settings already align the content on desktop: those fields show here only for tablet and phone. */
					! isColumn && 'd' === device ? el( 'p', { className: 'components-base-control__help' }, __( 'On desktop, use the alignment settings of the Section panel above. Pick tablet or phone to change them for that screen.', 'bright-addons-blocks-library' ) ) : (
						row ? [ jc, ai ] : [ ai, isColumn && 'd' === device ? el( 'p', { key: 'own', className: 'components-base-control__help' }, __( 'Vertical alignment on desktop is in the Column panel above.', 'bright-addons-blocks-library' ) ) : jc ]
					),
					! isColumn && 'd' === device ? null : el( C.SelectControl, { label: __( 'Wrap', 'bright-addons-blocks-library' ), value: flexValue( 'wrap' ), options: [
						{ value: '', label: __( 'Default', 'bright-addons-blocks-library' ) },
						{ value: 'nowrap', label: __( 'No wrap', 'bright-addons-blocks-library' ) },
						{ value: 'wrap', label: __( 'Wrap', 'bright-addons-blocks-library' ) },
					], onChange: function ( v ) {
						flexUpdate( 'wrap', v );
					}, __next40pxDefaultSize: true } ),
					el( 'p', { className: 'components-base-control__help' }, isColumn ?
						__( 'Places the blocks inside this column.', 'bright-addons-blocks-library' ) :
						__( 'Places the columns inside this section.', 'bright-addons-blocks-library' ) )
				) );
			}

			if ( LAYOUT.indexOf( props.name ) !== -1 ) {
				var sizeTitle = __( 'Size (minimum width and height)', 'bright-addons-blocks-library' );
				panels.push( el( C.PanelBody, { key: 'size', title: sizeTitle + ( hasAny( s, 'mw' ) || hasAny( s, 'mh' ) ? ' ●' : '' ), initialOpen: false },
					tabs,
					el( Length, { label: __( 'Minimum width', 'bright-addons-blocks-library' ), value: value( 'mw' ), onChange: function ( v ) {
						update( 'mw', v );
					} } ),
					el( 'div', { style: { height: '12px' } } ),
					el( Length, { label: __( 'Minimum height', 'bright-addons-blocks-library' ), units: UNITS, value: value( 'mh' ), onChange: function ( v ) {
						update( 'mh', v );
					} } ),
					el( 'p', { className: 'components-base-control__help' }, __( 'Empty means no minimum. Use vh for a share of the screen height.', 'bright-addons-blocks-library' ) )
				) );
			}

			if ( 'bright-addons/section' === props.name ) {
				panels.unshift( el( C.PanelBody, { key: 'structure', title: __( 'Structure (all column layouts)', 'bright-addons-blocks-library' ), initialOpen: false },
					el( PresetGrid, null, SECTION_PRESETS.map( function ( cols, i ) {
						return el( PresetButton, { key: i, cols: cols, title: label( cols ), onClick: function () {
							wp.data.dispatch( 'core/block-editor' ).replaceInnerBlocks( props.clientId, sectionColumns( inner, cols ), false );
						} } );
					} ) ),
					el( C.RangeControl, {
						label: __( 'Equal columns (up to 10)', 'bright-addons-blocks-library' ),
						value: inner.length || 1,
						min: 1,
						max: 10,
						onChange: function ( n ) {
							var w = [];
							for ( var i = 0; i < n; i++ ) {
								w.push( '' );
							}
							wp.data.dispatch( 'core/block-editor' ).replaceInnerBlocks( props.clientId, sectionColumns( inner, w ), false );
						},
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
					} ),
					el( 'p', { className: 'components-base-control__help' }, __( 'Blocks inside the columns are kept. When there are fewer columns, the extra blocks move to the last column.', 'bright-addons-blocks-library' ) )
				) );
			}

			if ( isContainer ) {
				var isGrid = 'grid' === props.attributes.display;
				panels.unshift( el( C.PanelBody, { key: 'cstructure', title: __( 'Structure (flexbox and grid layouts)', 'bright-addons-blocks-library' ), initialOpen: false },
					el( ContainerPresets, {
						tab: presetTab || ( isGrid ? 'grid' : 'flex' ),
						setTab: setPresetTab,
						perRow: 3,
						onFlex: function ( cols ) {
							structureFlex( props.clientId, inner, cols, props.setAttributes );
						},
						onGrid: function ( cols, rows ) {
							structureGrid( props.clientId, inner, cols, rows, props.attributes, props.setAttributes );
						},
					} ),
					isGrid ? el( Fragment, null, tabs, el( C.RangeControl, {
						label: __( 'Grid rows', 'bright-addons-blocks-library' ),
						help: __( 'Rows of equal height. Empty: rows as tall as their content.', 'bright-addons-blocks-library' ),
						value: value( 'gr' ) ? Number( value( 'gr' ) ) : undefined,
						min: 1,
						max: 12,
						allowReset: true,
						onChange: function ( v ) {
							update( 'gr', v );
						},
						__next40pxDefaultSize: true,
						__nextHasNoMarginBottom: true,
					} ) ) : null,
					el( 'p', { className: 'components-base-control__help' }, __( 'Flexbox layouts add a container for each column. Grid layouts set the columns and rows and add a container for each cell. Blocks already inside are kept.', 'bright-addons-blocks-library' ) )
				) );
			}

			return el( Fragment, null,
				style,
				isContainer && ! inner.length ? el( 'div', { className: 'babl-st-picker', style: { padding: '16px', margin: '0 0 8px', border: '1px dashed #8c8f94', borderRadius: '6px', background: '#fff', color: '#1e1e1e' } },
					el( 'p', { style: { margin: '0 0 10px', fontWeight: 600 } }, __( 'Which layout would you like to use?', 'bright-addons-blocks-library' ) ),
					el( ContainerPresets, {
						tab: presetTab || 'flex',
						setTab: setPresetTab,
						perRow: 6,
						onFlex: function ( cols ) {
							structureFlex( props.clientId, inner, cols, props.setAttributes );
						},
						onGrid: function ( cols, rows ) {
							structureGrid( props.clientId, inner, cols, rows, props.attributes, props.setAttributes );
						},
					} )
				) : null,
				el( BlockEdit, props ),
				el( InspectorControls, null,
					el( 'div', { className: 'babl-st-panels' }, panels )
				)
			);
		};
	}, 'bablWithStyleExt' );

	wp.hooks.addFilter( 'editor.BlockEdit', 'babl/style-ext/panel', withStyle );
}( window.wp ) );
