/**
 * Bright Addons for Gutenberg Blocks – Section, Column and Container blocks (editor).
 *
 * The blocks keep their columns and content as inner blocks; the settings are
 * turned into the same CSS custom properties and classes that render.php
 * prints, so the editor and the front end share one stylesheet.
 *
 * Responsive settings follow the editor's own Desktop / Tablet / Mobile
 * preview: switching the device in a panel also switches the preview.
 *
 * Plain JavaScript using the WordPress globals – no build step needed.
 */
( function ( wp ) {
	'use strict';

	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var useState = wp.element.useState;
	var __ = wp.i18n.__;
	var sprintf = wp.i18n.sprintf;
	var be = wp.blockEditor;
	var c = wp.components;
	var useSelect = wp.data.useSelect;
	var useDispatch = wp.data.useDispatch;
	var createBlock = wp.blocks.createBlock;

	var TD = 'bright-addons-blocks-library';
	var BRAND = '#6F4EFB';
	var SHAPES = ( window.bablLayoutData && window.bablLayoutData.shapes ) || {};
	var PALETTE = ( window.bablEditorData && window.bablEditorData.palette ) || [];
	var DEVICES = [
		{ key: 'd', type: 'Desktop', icon: 'desktop', label: __( 'Desktop', TD ) },
		{ key: 't', type: 'Tablet', icon: 'tablet', label: __( 'Tablet', TD ) },
		{ key: 'm', type: 'Mobile', icon: 'smartphone', label: __( 'Phone', TD ) },
	];
	var SIDES = [
		{ key: 'top', short: 't', label: __( 'Top', TD ) },
		{ key: 'right', short: 'r', label: __( 'Right', TD ) },
		{ key: 'bottom', short: 'b', label: __( 'Bottom', TD ) },
		{ key: 'left', short: 'l', label: __( 'Left', TD ) },
	];
	var COLUMN = 'bright-addons/column';

	/* ================================================================ helpers */

	function isEmpty( v ) {
		return v === '' || v === null || v === undefined || ( typeof v === 'number' && isNaN( v ) );
	}

	function num( v, min, max ) {
		if ( isEmpty( v ) || typeof v === 'object' ) {
			return '';
		}
		var n = parseFloat( v );
		if ( isNaN( n ) ) {
			return '';
		}
		n = Math.max( min, Math.min( max, n ) );
		return String( Math.round( n * 100 ) / 100 );
	}

	function dev( obj, key ) {
		return obj && typeof obj === 'object' && obj[ key ] !== undefined ? obj[ key ] : '';
	}

	/** Value shown as a hint when a tablet / phone value is empty. */
	function inherited( obj, key ) {
		if ( key === 'd' ) {
			return '';
		}
		var t = dev( obj, 't' );
		if ( key === 'm' && ! isEmpty( t ) ) {
			return t;
		}
		return dev( obj, 'd' );
	}

	function withDev( obj, key, value ) {
		var copy = Object.assign( {}, obj || {} );
		copy[ key ] = value;
		return copy;
	}

	function choice( v, list, fallback ) {
		return list.indexOf( v ) !== -1 ? v : fallback;
	}

	function color( v ) {
		v = String( v || '' ).trim();
		if ( /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test( v ) ) {
			return v;
		}
		if ( /^(rgba?|hsla?)\(\s*[0-9.%\s,/]+\)$/i.test( v ) ) {
			return v;
		}
		if ( /^var\(--wp--preset--color--[a-z0-9-]+\)$/.test( v ) ) {
			return v;
		}
		return '';
	}

	/* ------------------------------------------------- styles (mirror of PHP) */

	function responsiveVars( vars, prefix, attr, unit, min, max ) {
		var set = [];
		[ 'd', 't', 'm' ].forEach( function ( key ) {
			var n = num( dev( attr, key ), min, max );
			if ( n !== '' ) {
				vars[ prefix + '-' + key ] = n + unit;
				set.push( key );
			}
		} );
		return set;
	}

	function boxVars( vars, prefix, attr, unit ) {
		unit = choice( unit, [ 'px', 'em', 'rem', '%', 'vw', 'vh' ], 'px' );
		var set = [];
		[ 'd', 't', 'm' ].forEach( function ( key ) {
			var box = dev( attr, key );
			if ( ! box || typeof box !== 'object' ) {
				return;
			}
			SIDES.forEach( function ( side ) {
				var n = num( box[ side.key ], -2000, 2000 );
				if ( n !== '' ) {
					vars[ prefix + side.short + '-' + key ] = n === '0' ? '0' : n + unit;
					set.push( side.key + '-' + key );
				}
			} );
		} );
		return set;
	}

	function decor( a, prefix, vars, classes ) {
		var type = choice( a.bgType, [ 'none', 'color', 'gradient', 'image' ], 'none' );
		if ( type === 'color' ) {
			vars[ prefix + '-bgc' ] = color( a.bgColor );
		} else if ( type === 'gradient' ) {
			var from = color( a.gradFrom || '#6F4EFB' );
			var to = color( a.gradTo || '#F54D94' );
			var angle = parseInt( num( isEmpty( a.gradAngle ) ? 135 : a.gradAngle, 0, 360 ), 10 );
			if ( from && to ) {
				vars[ prefix + '-bgi' ] = a.gradType === 'radial'
					? 'radial-gradient(circle at center, ' + from + ', ' + to + ')'
					: 'linear-gradient(' + angle + 'deg, ' + from + ', ' + to + ')';
			}
		} else if ( type === 'image' ) {
			var image = a.bgImage || {};
			if ( image.url ) {
				vars[ prefix + '-bgi' ] = 'url("' + String( image.url ).replace( /"/g, '%22' ) + '")';
				vars[ prefix + '-bgp' ] = a.bgPosition || 'center center';
				vars[ prefix + '-bgs' ] = a.bgSize || 'cover';
				vars[ prefix + '-bgr' ] = a.bgRepeat || 'no-repeat';
				vars[ prefix + '-bgc' ] = color( a.bgColor );
				if ( a.bgFixed ) {
					classes.push( 'has-fixed-bg' );
				}
			}
		}
		classes.push( 'babl-bg-' + type );

		var overlay = '';
		if ( type !== 'none' ) {
			overlay = color( a.overlayColor );
			if ( overlay ) {
				vars[ prefix + '-ov' ] = overlay;
				vars[ prefix + '-ov-o' ] = String( num( isEmpty( a.overlayOpacity ) ? 50 : a.overlayOpacity, 0, 100 ) / 100 );
			}
		}
		var text = color( a.contentColor );
		if ( text ) {
			vars[ prefix + '-color' ] = text;
			classes.push( 'has-content-color' );
		}
		var bw = num( a.borderWidth, 0, 40 );
		if ( bw !== '' && bw !== '0' ) {
			vars[ prefix + '-bd' ] = bw + 'px ' + choice( a.borderStyle, [ 'solid', 'dashed', 'dotted', 'double' ], 'solid' ) + ' ' + ( color( a.borderColor ) || 'currentColor' );
			classes.push( 'has-border' );
		}
		if ( responsiveVars( vars, prefix + '-rad', a.radius, 'px', 0, 1000 ).length ) {
			classes.push( 'has-radius' );
		}
		var shadow = choice( a.shadow, [ 'none', 'sm', 'md', 'lg', 'xl', 'glow' ], 'none' );
		if ( shadow !== 'none' ) {
			classes.push( 'has-shadow-' + shadow );
		}
		[ 'd', 't', 'm' ].forEach( function ( key ) {
			if ( a.hide && a.hide[ key ] ) {
				classes.push( 'babl-hide-' + key );
			}
		} );
		// The entrance animation only plays on the live page, never in the editor.
		return overlay !== '';
	}

	function clean( vars ) {
		var out = {};
		Object.keys( vars ).forEach( function ( k ) {
			if ( ! isEmpty( vars[ k ] ) ) {
				out[ k ] = vars[ k ];
			}
		} );
		return out;
	}

	function sectionLook( a ) {
		var vars = {};
		var classes = [ 'babl', 'babl-section', 'babl-is-editor' ];
		classes.push( a.contentWidth === 'full' ? 'is-content-full' : 'is-content-boxed' );
		if ( a.stretch !== false ) {
			classes.push( 'is-stretched' );
		}
		classes.push( 'babl-stack-' + choice( a.stackOn, [ 'none', 'tablet', 'mobile' ], 'mobile' ) );
		classes.push( 'babl-valign-' + choice( a.vAlign, [ 'top', 'center', 'bottom', 'stretch' ], 'stretch' ) );
		classes.push( 'babl-justify-' + choice( a.justify, [ 'start', 'center', 'end', 'space-between', 'space-around' ], 'start' ) );
		classes.push( 'babl-pos-' + choice( a.contentPosition, [ 'top', 'center', 'bottom' ], 'center' ) );
		if ( a.reverseOnStack ) {
			classes.push( 'is-reversed' );
		}
		if ( a.equalContent ) {
			classes.push( 'has-equal-content' );
		}
		if ( a.overflow === 'hidden' ) {
			classes.push( 'has-overflow-hidden' );
		}
		var max = num( isEmpty( a.maxWidth ) ? 1200 : a.maxWidth, 200, 4000 );
		if ( max !== '' ) {
			vars[ '--bs-maxw' ] = max + 'px';
		}
		var z = num( a.zIndex, -100, 9999 );
		if ( z !== '' ) {
			vars[ '--bs-z' ] = z;
			classes.push( 'has-z' );
		}
		responsiveVars( vars, '--bs-gap', a.gap, 'px', 0, 400 );
		if ( responsiveVars( vars, '--bs-minh', a.minHeight, a.minHeightUnit === 'vh' ? 'vh' : 'px', 0, 4000 ).length ) {
			classes.push( 'has-min-height' );
		}
		boxVars( vars, '--bs-p', a.padding, a.paddingUnit );
		boxVars( vars, '--bs-m', a.margin, a.marginUnit ).forEach( function ( side ) {
			classes.push( 'has-m-' + side );
		} );
		var overlay = decor( a, '--bs', vars, classes );
		return { vars: clean( vars ), classes: classes, overlay: overlay };
	}

	function columnLook( a ) {
		var vars = {};
		var classes = [ 'babl', 'babl-column', 'babl-is-editor' ];
		classes.push( 'babl-cvalign-' + choice( a.vAlign, [ 'top', 'center', 'bottom', 'space-between' ], 'top' ) );
		if ( choice( a.contentAlign, [ 'left', 'center', 'right' ], '' ) ) {
			classes.push( 'has-text-' + a.contentAlign );
		}
		responsiveVars( vars, '--bc-w', a.width, '', 1, 100 ).forEach( function ( key ) {
			classes.push( 'has-w-' + key );
		} );
		boxVars( vars, '--bc-p', a.padding, a.paddingUnit );
		[ 't', 'm' ].forEach( function ( key ) {
			var n = num( dev( a.order, key ), -20, 20 );
			if ( n !== '' ) {
				vars[ '--bc-order-' + key ] = String( parseInt( n, 10 ) );
				classes.push( 'has-order-' + key );
			}
		} );
		if ( a.sticky ) {
			classes.push( 'is-sticky' );
			vars[ '--bc-stick' ] = num( isEmpty( a.stickyTop ) ? 24 : a.stickyTop, 0, 400 ) + 'px';
		}
		var overlay = decor( a, '--bc', vars, classes );
		return { vars: clean( vars ), classes: classes, overlay: overlay };
	}

	function Shape( props ) {
		var shape = props.shape || {};
		if ( ! shape.type || ! SHAPES[ shape.type ] ) {
			return null;
		}
		var style = {};
		if ( color( shape.color ) ) {
			style[ '--shape-color' ] = color( shape.color );
		}
		var h = num( isEmpty( shape.height ) ? 80 : shape.height, 10, 400 );
		if ( h !== '' ) {
			style[ '--shape-h' ] = h + 'px';
		}
		return el( 'div', {
			className: 'babl-shape babl-shape--' + props.position + ( shape.flip ? ' is-flipped' : '' ) + ( shape.front ? ' is-front' : '' ),
			style: style,
			'aria-hidden': true,
			dangerouslySetInnerHTML: { __html: '<svg viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" focusable="false">' + SHAPES[ shape.type ][ 1 ] + '</svg>' },
		} );
	}

	/* ================================================================ device */

	function useDevice() {
		var type = useSelect( function ( select ) {
			var editor = select( 'core/editor' );
			if ( editor && editor.getDeviceType ) {
				return editor.getDeviceType();
			}
			var post = select( 'core/edit-post' );
			if ( post && post.__experimentalGetPreviewDeviceType ) {
				return post.__experimentalGetPreviewDeviceType();
			}
			return 'Desktop';
		}, [] );
		var key = type === 'Tablet' ? 't' : ( type === 'Mobile' ? 'm' : 'd' );
		function setKey( next ) {
			var found = DEVICES.filter( function ( d ) {
				return d.key === next;
			} )[ 0 ];
			var editor = wp.data.dispatch( 'core/editor' );
			if ( editor && editor.setDeviceType ) {
				editor.setDeviceType( found.type );
				return;
			}
			var post = wp.data.dispatch( 'core/edit-post' );
			if ( post && post.__experimentalSetPreviewDeviceType ) {
				post.__experimentalSetPreviewDeviceType( found.type );
			}
		}
		return [ key, setKey ];
	}

	function DeviceSwitch( props ) {
		return el(
			'div',
			{ className: 'babl-lay-devices', role: 'group', 'aria-label': __( 'Screen size', TD ) },
			DEVICES.map( function ( d ) {
				return el( c.Button, {
					key: d.key,
					icon: d.icon,
					size: 'small',
					label: d.label,
					showTooltip: true,
					isPressed: props.device === d.key,
					onClick: function () {
						props.setDevice( d.key );
					},
				} );
			} )
		);
	}

	function Heading( props ) {
		return el(
			'div',
			{ className: 'babl-lay-heading' },
			el( 'span', { className: 'babl-lay-heading__label' }, props.label ),
			props.responsive ? el( DeviceSwitch, { device: props.device, setDevice: props.setDevice } ) : null,
			props.extra || null
		);
	}

	/* ================================================================ controls */

	function Field( props ) {
		return el( 'div', { className: 'babl-lay-field' }, props.children );
	}

	function Seg( props ) {
		return el(
			Field,
			null,
			props.label ? el( Heading, { label: props.label } ) : null,
			el(
				'div',
				{ className: 'babl-ed-seg', role: 'group', 'aria-label': props.label },
				props.options.map( function ( o ) {
					var active = props.value === o.value;
					return el( c.Button, {
						key: String( o.value ),
						variant: active ? 'primary' : 'secondary',
						isPressed: active,
						size: 'compact',
						icon: o.icon,
						label: o.icon ? o.label : undefined,
						showTooltip: !! o.icon,
						onClick: function () {
							props.onChange( o.value );
						},
					}, o.icon ? null : o.label );
				} )
			),
			props.help ? el( 'p', { className: 'babl-lay-help' }, props.help ) : null
		);
	}

	// Saved animation value, with the names used before 1.5.1 mapped to the current ones.
	function animName( v ) {
		var old = { fade: 'fade-in', 'fade-up': 'fade-in-up', 'fade-down': 'fade-in-down', 'fade-left': 'fade-in-right', 'fade-right': 'fade-in-left', none: '' };
		v = v || '';
		return Object.prototype.hasOwnProperty.call( old, v ) ? old[ v ] : v;
	}

	function Select( props ) {
		return el( Field, null, el( c.SelectControl, {
			label: props.label,
			value: props.value,
			options: props.options,
			help: props.help,
			onChange: props.onChange,
			__nextHasNoMarginBottom: true,
			__next40pxDefaultSize: true,
		} ) );
	}

	function Toggle( props ) {
		return el( Field, null, el( c.ToggleControl, {
			label: props.label,
			help: props.help,
			checked: !! props.value,
			onChange: props.onChange,
			__nextHasNoMarginBottom: true,
		} ) );
	}

	function Range( props ) {
		return el( Field, null, el( c.RangeControl, {
			label: props.label,
			help: props.help,
			value: isEmpty( props.value ) ? undefined : Number( props.value ),
			min: props.min,
			max: props.max,
			step: props.step || 1,
			allowReset: props.allowReset,
			resetFallbackValue: props.resetFallbackValue,
			onChange: function ( v ) {
				props.onChange( v === undefined || v === null ? ( props.emptyValue !== undefined ? props.emptyValue : props.min ) : v );
			},
			__nextHasNoMarginBottom: true,
			__next40pxDefaultSize: true,
		} ) );
	}

	function ColorField( props ) {
		return el(
			Field,
			null,
			el( Heading, { label: props.label } ),
			el( c.ColorPalette, {
				colors: PALETTE,
				value: props.value || undefined,
				enableAlpha: true,
				clearable: true,
				onChange: function ( v ) {
					props.onChange( v || '' );
				},
			} )
		);
	}

	/** One value per device, e.g. gap or min height. */
	function ResponsiveRange( props ) {
		var d = useDevice();
		var device = d[ 0 ];
		var value = dev( props.value, device );
		var fallback = inherited( props.value, device );
		var help = props.help;
		if ( device !== 'd' && isEmpty( value ) ) {
			help = isEmpty( fallback )
				? __( 'Uses the larger screen setting.', TD )
				/* translators: 1: inherited value, 2: unit. */
				: sprintf( __( 'Uses %1$s%2$s from the larger screen. Move the slider to change it here.', TD ), fallback, props.unit || '' );
		}
		return el(
			Field,
			null,
			el( Heading, { label: props.label, responsive: true, device: device, setDevice: d[ 1 ], extra: props.extra } ),
			el( c.RangeControl, {
				value: isEmpty( value ) ? undefined : Number( value ),
				initialPosition: isEmpty( fallback ) ? props.initial : Number( fallback ),
				min: props.min,
				max: props.max,
				step: props.step || 1,
				allowReset: true,
				help: help,
				onChange: function ( v ) {
					props.onChange( withDev( props.value, device, v === undefined || v === null ? '' : v ) );
				},
				__nextHasNoMarginBottom: true,
				__next40pxDefaultSize: true,
			} )
		);
	}

	/** Padding / margin per device with linked sides. */
	function SpacingControl( props ) {
		var d = useDevice();
		var device = d[ 0 ];
		var linkState = useState( false );
		var linked = linkState[ 0 ];
		var sides = props.sides || SIDES;
		var box = dev( props.value, device ) || {};
		var fallback = device === 'd' ? {} : ( ( device === 'm' && dev( props.value, 't' ) ) || {} );
		var dBox = dev( props.value, 'd' ) || {};

		function hint( side ) {
			if ( device === 'd' ) {
				return '';
			}
			var v = fallback[ side ];
			if ( isEmpty( v ) ) {
				v = dBox[ side ];
			}
			return isEmpty( v ) ? '' : String( v );
		}
		function update( side, raw ) {
			var v = raw === '' ? '' : parseFloat( raw );
			if ( v !== '' && isNaN( v ) ) {
				v = '';
			}
			var next = Object.assign( {}, box );
			if ( linked ) {
				sides.forEach( function ( s ) {
					next[ s.key ] = v;
				} );
			} else {
				next[ side ] = v;
			}
			props.onChange( withDev( props.value, device, next ) );
		}
		return el(
			Field,
			null,
			el( Heading, {
				label: props.label,
				responsive: true,
				device: device,
				setDevice: d[ 1 ],
				extra: el(
					'div',
					{ className: 'babl-lay-heading__tools' },
					el( 'select', {
						className: 'babl-lay-unit',
						value: props.unit || 'px',
						'aria-label': __( 'Unit', TD ),
						onChange: function ( e ) {
							props.onUnit( e.target.value );
						},
					}, ( props.units || [ 'px', 'em', 'rem', '%', 'vw', 'vh' ] ).map( function ( u ) {
						return el( 'option', { key: u, value: u }, u );
					} ) ),
					el( c.Button, {
						icon: linked ? 'admin-links' : 'editor-unlink',
						size: 'small',
						isPressed: linked,
						label: linked ? __( 'Unlink sides', TD ) : __( 'Link sides', TD ),
						showTooltip: true,
						onClick: function () {
							linkState[ 1 ]( ! linked );
						},
					} )
				),
			} ),
			el(
				'div',
				{ className: 'babl-lay-box babl-lay-box--' + sides.length },
				sides.map( function ( s ) {
					return el(
						'label',
						{ key: s.key, className: 'babl-lay-box__item' },
						el( 'input', {
							type: 'number',
							value: isEmpty( box[ s.key ] ) ? '' : box[ s.key ],
							placeholder: hint( s.key ),
							onChange: function ( e ) {
								update( s.key, e.target.value );
							},
						} ),
						el( 'span', null, s.label )
					);
				} )
			),
			device !== 'd' ? el( 'p', { className: 'babl-lay-help' }, __( 'Empty boxes use the larger screen value shown in grey.', TD ) ) : null
		);
	}

	function MediaField( props ) {
		var value = props.value || {};
		return el(
			Field,
			null,
			el( Heading, { label: props.label } ),
			el(
				be.MediaUploadCheck,
				{ fallback: el( 'p', null, __( 'You do not have permission to upload media.', TD ) ) },
				el( be.MediaUpload, {
					allowedTypes: [ 'image' ],
					value: value.id,
					onSelect: function ( media ) {
						props.onChange( { id: media.id, url: media.url, alt: media.alt || '' } );
					},
					render: function ( obj ) {
						return el(
							'div',
							{ className: 'babl-ed-media' },
							value.url ? el( 'img', { src: value.url, alt: '' } ) : null,
							el(
								'div',
								{ className: 'babl-ed-media__actions' },
								el( c.Button, { variant: 'secondary', size: 'compact', onClick: obj.open }, value.url ? __( 'Replace', TD ) : __( 'Choose image', TD ) ),
								value.url ? el( c.Button, { variant: 'tertiary', isDestructive: true, size: 'compact', onClick: function () { props.onChange( {} ); } }, __( 'Remove', TD ) ) : null
							)
						);
					},
				} )
			)
		);
	}

	/* ================================================================ shared panels */

	function attrSetter( set, key ) {
		return function ( v ) {
			var u = {};
			u[ key ] = v;
			set( u );
		};
	}

	function BackgroundPanel( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		var type = a.bgType || 'none';
		return el(
			c.PanelBody,
			{ title: __( 'Background', TD ), initialOpen: false },
			el( Seg, {
				label: __( 'Type', TD ),
				value: type,
				onChange: attrSetter( set, 'bgType' ),
				options: [
					{ value: 'none', label: __( 'None', TD ) },
					{ value: 'color', label: __( 'Color', TD ) },
					{ value: 'gradient', label: __( 'Gradient', TD ) },
					{ value: 'image', label: __( 'Image', TD ) },
				],
			} ),
			type === 'color' ? el( ColorField, { label: __( 'Background color', TD ), value: a.bgColor, onChange: attrSetter( set, 'bgColor' ) } ) : null,
			type === 'gradient' ? el(
				Fragment,
				null,
				el( ColorField, { label: __( 'Start color', TD ), value: a.gradFrom, onChange: attrSetter( set, 'gradFrom' ) } ),
				el( ColorField, { label: __( 'End color', TD ), value: a.gradTo, onChange: attrSetter( set, 'gradTo' ) } ),
				el( Seg, {
					label: __( 'Gradient shape', TD ),
					value: a.gradType || 'linear',
					onChange: attrSetter( set, 'gradType' ),
					options: [ { value: 'linear', label: __( 'Linear', TD ) }, { value: 'radial', label: __( 'Radial', TD ) } ],
				} ),
				a.gradType !== 'radial' ? el( Range, { label: __( 'Angle (degrees)', TD ), value: a.gradAngle, min: 0, max: 360, onChange: attrSetter( set, 'gradAngle' ) } ) : null
			) : null,
			type === 'image' ? el(
				Fragment,
				null,
				el( MediaField, { label: __( 'Image', TD ), value: a.bgImage, onChange: attrSetter( set, 'bgImage' ) } ),
				el( Select, {
					label: __( 'Position', TD ),
					value: a.bgPosition || 'center center',
					onChange: attrSetter( set, 'bgPosition' ),
					options: [
						{ value: 'center center', label: __( 'Center', TD ) },
						{ value: 'center top', label: __( 'Top', TD ) },
						{ value: 'center bottom', label: __( 'Bottom', TD ) },
						{ value: 'left center', label: __( 'Left', TD ) },
						{ value: 'right center', label: __( 'Right', TD ) },
						{ value: 'left top', label: __( 'Top left', TD ) },
						{ value: 'right top', label: __( 'Top right', TD ) },
						{ value: 'left bottom', label: __( 'Bottom left', TD ) },
						{ value: 'right bottom', label: __( 'Bottom right', TD ) },
					],
				} ),
				el( Select, {
					label: __( 'Size', TD ),
					value: a.bgSize || 'cover',
					onChange: attrSetter( set, 'bgSize' ),
					options: [ { value: 'cover', label: __( 'Cover (fill)', TD ) }, { value: 'contain', label: __( 'Contain (fit)', TD ) }, { value: 'auto', label: __( 'Original size', TD ) } ],
				} ),
				el( Select, {
					label: __( 'Repeat', TD ),
					value: a.bgRepeat || 'no-repeat',
					onChange: attrSetter( set, 'bgRepeat' ),
					options: [ { value: 'no-repeat', label: __( 'No repeat', TD ) }, { value: 'repeat', label: __( 'Repeat', TD ) }, { value: 'repeat-x', label: __( 'Repeat across', TD ) }, { value: 'repeat-y', label: __( 'Repeat down', TD ) } ],
				} ),
				el( Toggle, { label: __( 'Fixed background (parallax)', TD ), help: __( 'Desktop only; tablets and phones scroll normally.', TD ), value: a.bgFixed, onChange: attrSetter( set, 'bgFixed' ) } ),
				el( ColorField, { label: __( 'Color behind the image', TD ), value: a.bgColor, onChange: attrSetter( set, 'bgColor' ) } )
			) : null,
			type !== 'none' ? el(
				Fragment,
				null,
				el( ColorField, { label: __( 'Overlay color', TD ), value: a.overlayColor, onChange: attrSetter( set, 'overlayColor' ) } ),
				a.overlayColor ? el( Range, { label: __( 'Overlay opacity (%)', TD ), value: a.overlayOpacity, min: 0, max: 100, onChange: attrSetter( set, 'overlayOpacity' ) } ) : null
			) : null,
			el( ColorField, { label: __( 'Text color', TD ), value: a.contentColor, onChange: attrSetter( set, 'contentColor' ) } )
		);
	}

	function BorderPanel( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		return el(
			c.PanelBody,
			{ title: __( 'Border, corners and shadow', TD ), initialOpen: false },
			el( Range, { label: __( 'Border width (px)', TD ), value: a.borderWidth, min: 0, max: 20, onChange: attrSetter( set, 'borderWidth' ) } ),
			a.borderWidth ? el(
				Fragment,
				null,
				el( Seg, {
					label: __( 'Border style', TD ),
					value: a.borderStyle || 'solid',
					onChange: attrSetter( set, 'borderStyle' ),
					options: [ { value: 'solid', label: __( 'Solid', TD ) }, { value: 'dashed', label: __( 'Dashed', TD ) }, { value: 'dotted', label: __( 'Dotted', TD ) }, { value: 'double', label: __( 'Double', TD ) } ],
				} ),
				el( ColorField, { label: __( 'Border color', TD ), value: a.borderColor, onChange: attrSetter( set, 'borderColor' ) } )
			) : null,
			el( ResponsiveRange, { label: __( 'Corner radius (px)', TD ), value: a.radius, min: 0, max: 200, initial: 0, unit: 'px', onChange: attrSetter( set, 'radius' ) } ),
			el( Select, {
				label: __( 'Shadow', TD ),
				value: a.shadow || 'none',
				onChange: attrSetter( set, 'shadow' ),
				options: [
					{ value: 'none', label: __( 'None', TD ) },
					{ value: 'sm', label: __( 'Small', TD ) },
					{ value: 'md', label: __( 'Medium', TD ) },
					{ value: 'lg', label: __( 'Large', TD ) },
					{ value: 'xl', label: __( 'Extra large', TD ) },
					{ value: 'glow', label: __( 'Brand glow', TD ) },
				],
			} )
		);
	}

	function VisibilityPanel( props ) {
		var hide = props.attributes.hide || {};
		function set( key, v ) {
			props.setAttributes( { hide: withDev( hide, key, v ) } );
		}
		return el(
			c.PanelBody,
			{ title: __( 'Visibility', TD ), initialOpen: false },
			el( Toggle, { label: __( 'Hide on desktop', TD ), value: hide.d, onChange: function ( v ) { set( 'd', v ); } } ),
			el( Toggle, { label: __( 'Hide on tablet', TD ), value: hide.t, onChange: function ( v ) { set( 't', v ); } } ),
			el( Toggle, { label: __( 'Hide on phone', TD ), value: hide.m, onChange: function ( v ) { set( 'm', v ); } } ),
			el( 'p', { className: 'babl-lay-help' }, __( 'Hidden parts stay visible but faded in the editor, so you can still edit them.', TD ) )
		);
	}

	function AnimationPanel( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		return el(
			c.PanelBody,
			{ title: __( 'Entrance animation', TD ), initialOpen: false },
			el( Field, null, el(
				c.SelectControl,
				{
					label: __( 'Animation', TD ),
					value: animName( a.animation ),
					onChange: attrSetter( set, 'animation' ),
					help: __( 'Plays once when it scrolls into view. Visitors who prefer reduced motion see no animation.', TD ),
					__nextHasNoMarginBottom: true,
					__next40pxDefaultSize: true,
				},
				( window.bablAnimations || [ { value: '', label: __( 'None', TD ) } ] ).map( function ( g ) {
					if ( g.options ) {
						return el( 'optgroup', { key: g.label, label: g.label }, g.options.map( function ( o ) {
							return el( 'option', { key: o.value, value: o.value }, o.label );
						} ) );
					}
					return el( 'option', { key: 'none', value: '' }, g.label );
				} )
			) ),
			animName( a.animation ) ? el(
				Fragment,
				null,
				el( Range, { label: __( 'Delay (ms)', TD ), value: a.animDelay, min: 0, max: 3000, step: 50, onChange: attrSetter( set, 'animDelay' ) } ),
				el( Range, { label: __( 'Duration (ms)', TD ), value: a.animDuration, min: 200, max: 3000, step: 50, onChange: attrSetter( set, 'animDuration' ) } )
			) : null
		);
	}

	/* ================================================================ section */

	var PRESETS = [
		{ key: '100', cols: [ 100 ], equal: true },
		{ key: '50-50', cols: [ 50, 50 ], equal: true },
		{ key: '33-33-33', cols: [ 33.33, 33.33, 33.33 ], equal: true },
		{ key: '25x4', cols: [ 25, 25, 25, 25 ], equal: true },
		{ key: '66-33', cols: [ 66.66, 33.34 ] },
		{ key: '33-66', cols: [ 33.34, 66.66 ] },
		{ key: '25-50-25', cols: [ 25, 50, 25 ] },
		{ key: '40-60', cols: [ 40, 60 ] },
		{ key: '60-40', cols: [ 60, 40 ] },
		{ key: '20x5', cols: [ 20, 20, 20, 20, 20 ], equal: true },
		{ key: '16x6', cols: [ 16.66, 16.66, 16.66, 16.66, 16.66, 16.7 ], equal: true },
		{ key: '25-75', cols: [ 25, 75 ] },
	];

	function presetLabel( p ) {
		return p.cols.map( function ( w ) {
			return Math.round( w );
		} ).join( ' / ' );
	}

	function PresetIcon( props ) {
		return el(
			'span',
			{ className: 'babl-lay-preset__icon', 'aria-hidden': true },
			props.cols.map( function ( w, i ) {
				return el( 'i', { key: i, style: { flexGrow: w } } );
			} )
		);
	}

	function PresetGrid( props ) {
		return el(
			'div',
			{ className: 'babl-lay-presets' + ( props.large ? ' is-large' : '' ) },
			PRESETS.map( function ( p ) {
				return el(
					'button',
					{
						key: p.key,
						type: 'button',
						className: 'babl-lay-preset',
						onClick: function () {
							props.onPick( p );
						},
						title: presetLabel( p ),
					},
					el( PresetIcon, { cols: p.cols } ),
					props.large ? el( 'span', { className: 'babl-lay-preset__label' }, presetLabel( p ) ) : el( 'span', { className: 'screen-reader-text' }, presetLabel( p ) )
				);
			} )
		);
	}

	function useColumns( clientId ) {
		return useSelect( function ( select ) {
			return select( 'core/block-editor' ).getBlocks( clientId );
		}, [ clientId ] );
	}

	function buildColumns( existing, widths ) {
		var out = widths.map( function ( w, i ) {
			var old = existing[ i ];
			var attrs = Object.assign( {}, old ? old.attributes : {} );
			attrs.width = { d: w === null ? '' : w, t: '', m: '' };
			var inner = old ? old.innerBlocks : [];
			return createBlock( COLUMN, attrs, inner.map( function ( b ) {
				return wp.blocks.cloneBlock( b );
			} ) );
		} );
		// Content of columns that no longer exist moves into the last column.
		if ( existing.length > widths.length && out.length ) {
			var last = out[ out.length - 1 ];
			existing.slice( widths.length ).forEach( function ( old ) {
				old.innerBlocks.forEach( function ( b ) {
					last.innerBlocks.push( wp.blocks.cloneBlock( b ) );
				} );
			} );
		}
		return out;
	}

	function ColumnsPanel( props ) {
		var columns = props.columns;
		var editor = useDispatch( 'core/block-editor' );
		var d = useDevice();
		var device = d[ 0 ];
		function apply( widths ) {
			editor.replaceInnerBlocks( props.clientId, buildColumns( columns, widths ), false );
		}
		var total = columns.reduce( function ( sum, col ) {
			var w = dev( col.attributes.width, 'd' );
			return isEmpty( w ) ? sum : sum + Number( w );
		}, 0 );
		var allSet = columns.length && columns.every( function ( col ) {
			return ! isEmpty( dev( col.attributes.width, 'd' ) );
		} );
		return el(
			c.PanelBody,
			{ title: __( 'Columns', TD ), initialOpen: true },
			el( Range, {
				label: __( 'Number of columns', TD ),
				value: columns.length,
				min: 1,
				max: 6,
				onChange: function ( n ) {
					var widths = [];
					for ( var i = 0; i < n; i++ ) {
						widths.push( null );
					}
					apply( widths );
				},
			} ),
			el( Heading, { label: __( 'Quick layouts', TD ) } ),
			el( PresetGrid, {
				onPick: function ( p ) {
					apply( p.cols.map( function ( w ) {
						return p.equal ? null : w;
					} ) );
				},
			} ),
			el( Heading, { label: __( 'Column widths (%)', TD ), responsive: true, device: device, setDevice: d[ 1 ] } ),
			columns.map( function ( col, i ) {
				var width = col.attributes.width || {};
				var value = dev( width, device );
				var fallback = inherited( width, device );
				return el(
					Field,
					{ key: col.clientId },
					el( c.RangeControl, {
						/* translators: %d: column number. */
						label: sprintf( __( 'Column %d', TD ), i + 1 ),
						value: isEmpty( value ) ? undefined : Number( value ),
						initialPosition: isEmpty( fallback ) ? Math.round( 100 / columns.length ) : Number( fallback ),
						min: 5,
						max: 100,
						step: 0.5,
						allowReset: true,
						onChange: function ( v ) {
							editor.updateBlockAttributes( col.clientId, { width: withDev( width, device, v === undefined || v === null ? '' : v ) } );
						},
						__nextHasNoMarginBottom: true,
						__next40pxDefaultSize: true,
					} )
				);
			} ),
			device === 'd' && allSet && Math.abs( total - 100 ) > 0.6
				/* translators: %s: total width. */
				? el( 'p', { className: 'babl-lay-help is-warning' }, sprintf( __( 'Widths add up to %s%%. Use 100%% to fill one row; more than 100%% wraps onto a new row.', TD ), Math.round( total * 10 ) / 10 ) )
				: null,
			el( 'p', { className: 'babl-lay-help' }, device === 'd'
				? __( 'Empty widths share the row equally.', TD )
				: __( 'Set tablet or phone widths (for example 50 for two per row) when columns are not stacked on that screen.', TD ) ),
			el( c.Button, {
				variant: 'secondary',
				size: 'compact',
				onClick: function () {
					columns.forEach( function ( col ) {
						editor.updateBlockAttributes( col.clientId, { width: { d: '', t: '', m: '' } } );
					} );
				},
			}, __( 'Make all columns equal', TD ) )
		);
	}

	function ShapeFields( props ) {
		var shape = props.value || {};
		function set( key, v ) {
			var next = Object.assign( {}, shape );
			next[ key ] = v;
			props.onChange( next );
		}
		var options = [ { value: '', label: __( 'None', TD ) } ].concat( Object.keys( SHAPES ).map( function ( key ) {
			return { value: key, label: SHAPES[ key ][ 0 ] };
		} ) );
		return el(
			Fragment,
			null,
			el( Select, { label: props.label, value: shape.type || '', options: options, onChange: function ( v ) { set( 'type', v ); } } ),
			shape.type ? el(
				Fragment,
				null,
				el( ColorField, { label: __( 'Shape color', TD ), value: shape.color, onChange: function ( v ) { set( 'color', v ); } } ),
				el( Range, { label: __( 'Height (px)', TD ), value: isEmpty( shape.height ) ? 80 : shape.height, min: 10, max: 300, onChange: function ( v ) { set( 'height', v ); } } ),
				el( Toggle, { label: __( 'Flip', TD ), value: shape.flip, onChange: function ( v ) { set( 'flip', v ); } } ),
				el( Toggle, { label: __( 'Show in front of the content', TD ), value: shape.front, onChange: function ( v ) { set( 'front', v ); } } )
			) : null
		);
	}

	function SectionInspector( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		var hasMinHeight = [ 'd', 't', 'm' ].some( function ( k ) {
			return ! isEmpty( dev( a.minHeight, k ) );
		} );
		return el(
			be.InspectorControls,
			null,
			el( ColumnsPanel, { clientId: props.clientId, columns: props.columns } ),
			el(
				c.PanelBody,
				{ title: __( 'Layout', TD ), initialOpen: false },
				props.nested
					? el( 'p', { className: 'babl-lay-help' }, __( 'This section is inside a column, so it uses the width of that column.', TD ) )
					: el( Seg, {
						label: __( 'Section width', TD ),
						value: a.stretch === false ? 'theme' : ( a.contentWidth === 'full' ? 'full100' : 'full' ),
						onChange: function ( v ) {
							if ( v === 'theme' ) {
								set( { stretch: false } );
							} else {
								set( { stretch: true, contentWidth: v === 'full100' ? 'full' : 'boxed', align: 'full' } );
							}
						},
						options: [
							{ value: 'theme', label: __( 'Theme width', TD ) },
							{ value: 'full', label: __( 'Full width', TD ) },
							{ value: 'full100', label: __( '100% width', TD ) },
						],
						help: a.stretch === false
							? __( 'The section stays inside your theme\'s content area.', TD )
							: ( a.contentWidth === 'full'
								? __( 'Section and columns both run edge to edge on every theme.', TD )
								: __( 'The background runs edge to edge on every theme; the columns stay in a centered box.', TD ) ),
					} ),
				a.stretch === false || props.nested ? el( Seg, {
					label: __( 'Content width', TD ),
					value: a.contentWidth || 'boxed',
					onChange: attrSetter( set, 'contentWidth' ),
					options: [ { value: 'boxed', label: __( 'Boxed', TD ) }, { value: 'full', label: __( 'Full width', TD ) } ],
				} ) : null,
				a.contentWidth !== 'full' ? el( Range, { label: __( 'Content max width (px)', TD ), value: isEmpty( a.maxWidth ) ? 1200 : a.maxWidth, min: 480, max: 2000, step: 10, onChange: attrSetter( set, 'maxWidth' ) } ) : null,
				el( ResponsiveRange, { label: __( 'Space between columns (px)', TD ), value: a.gap, min: 0, max: 160, initial: 32, unit: 'px', onChange: attrSetter( set, 'gap' ) } ),
				el( ResponsiveRange, {
					label: __( 'Minimum height', TD ),
					value: a.minHeight,
					min: 0,
					max: a.minHeightUnit === 'vh' ? 100 : 1200,
					initial: 0,
					unit: a.minHeightUnit === 'vh' ? 'vh' : 'px',
					onChange: attrSetter( set, 'minHeight' ),
					extra: el( 'select', {
						className: 'babl-lay-unit',
						value: a.minHeightUnit || 'px',
						'aria-label': __( 'Unit', TD ),
						onChange: function ( e ) {
							set( { minHeightUnit: e.target.value } );
						},
					}, el( 'option', { value: 'px' }, 'px' ), el( 'option', { value: 'vh' }, 'vh' ) ),
				} ),
				hasMinHeight ? el( Seg, {
					label: __( 'Content position in a tall section', TD ),
					value: a.contentPosition || 'center',
					onChange: attrSetter( set, 'contentPosition' ),
					options: [ { value: 'top', label: __( 'Top', TD ) }, { value: 'center', label: __( 'Middle', TD ) }, { value: 'bottom', label: __( 'Bottom', TD ) } ],
				} ) : null,
				el( Seg, {
					label: __( 'Column height and alignment', TD ),
					value: a.vAlign || 'stretch',
					onChange: attrSetter( set, 'vAlign' ),
					options: [
						{ value: 'stretch', label: __( 'Equal height', TD ) },
						{ value: 'top', label: __( 'Top', TD ) },
						{ value: 'center', label: __( 'Middle', TD ) },
						{ value: 'bottom', label: __( 'Bottom', TD ) },
					],
				} ),
				( a.vAlign || 'stretch' ) === 'stretch' ? el( Toggle, {
					label: __( 'Equal height content', TD ),
					help: __( 'The last block in each column (a card, info box or pricing table) grows to fill the column, so the boxes line up.', TD ),
					value: !! a.equalContent,
					onChange: attrSetter( set, 'equalContent' ),
				} ) : null,
				el( Select, {
					label: __( 'Horizontal distribution', TD ),
					help: __( 'Used when the columns do not fill the row.', TD ),
					value: a.justify || 'start',
					onChange: attrSetter( set, 'justify' ),
					options: [
						{ value: 'start', label: __( 'Start', TD ) },
						{ value: 'center', label: __( 'Center', TD ) },
						{ value: 'end', label: __( 'End', TD ) },
						{ value: 'space-between', label: __( 'Space between', TD ) },
						{ value: 'space-around', label: __( 'Space around', TD ) },
					],
				} ),
				el( Seg, {
					label: __( 'Stack columns on', TD ),
					value: a.stackOn || 'mobile',
					onChange: attrSetter( set, 'stackOn' ),
					options: [ { value: 'tablet', label: __( 'Tablet & phone', TD ) }, { value: 'mobile', label: __( 'Phone', TD ) }, { value: 'none', label: __( 'Never', TD ) } ],
				} ),
				a.stackOn !== 'none' ? el( Toggle, { label: __( 'Reverse order when stacked', TD ), value: a.reverseOnStack, onChange: attrSetter( set, 'reverseOnStack' ) } ) : null,
				el( Select, {
					label: __( 'HTML tag', TD ),
					value: a.tag || 'section',
					onChange: attrSetter( set, 'tag' ),
					options: [ 'section', 'div', 'header', 'footer', 'main', 'article', 'aside' ].map( function ( t ) {
						return { value: t, label: '<' + t + '>' };
					} ),
				} )
			),
			el(
				c.PanelBody,
				{ title: __( 'Spacing', TD ), initialOpen: false },
				el( SpacingControl, { label: __( 'Padding', TD ), value: a.padding, unit: a.paddingUnit, onUnit: attrSetter( set, 'paddingUnit' ), onChange: attrSetter( set, 'padding' ) } ),
				el( SpacingControl, {
					label: __( 'Margin', TD ),
					value: a.margin,
					unit: a.marginUnit,
					units: [ 'px', 'em', 'rem', 'vh' ],
					sides: [ SIDES[ 0 ], SIDES[ 2 ] ],
					onUnit: attrSetter( set, 'marginUnit' ),
					onChange: attrSetter( set, 'margin' ),
				} ),
				el( 'p', { className: 'babl-lay-help' }, __( 'Leave margin empty to keep your theme\'s spacing between blocks. Negative values pull the section up or down.', TD ) )
			),
			el( BackgroundPanel, { attributes: a, setAttributes: set } ),
			el( BorderPanel, { attributes: a, setAttributes: set } ),
			el(
				c.PanelBody,
				{ title: __( 'Shape dividers', TD ), initialOpen: false },
				el( ShapeFields, { label: __( 'Top divider', TD ), value: a.shapeTop, onChange: attrSetter( set, 'shapeTop' ) } ),
				el( 'hr', { className: 'babl-lay-sep' } ),
				el( ShapeFields, { label: __( 'Bottom divider', TD ), value: a.shapeBottom, onChange: attrSetter( set, 'shapeBottom' ) } ),
				el( 'p', { className: 'babl-lay-help' }, __( 'Tip: give the divider the background color of the section next to it.', TD ) )
			),
			el( VisibilityPanel, { attributes: a, setAttributes: set } ),
			el( AnimationPanel, { attributes: a, setAttributes: set } ),
			el(
				c.PanelBody,
				{ title: __( 'Overflow and layering', TD ), initialOpen: false },
				el( Toggle, { label: __( 'Clip content that overflows', TD ), value: a.overflow === 'hidden', onChange: function ( v ) { set( { overflow: v ? 'hidden' : 'visible' } ); } } ),
				el( Field, null, el( c.TextControl, {
					label: __( 'Z-index', TD ),
					type: 'number',
					value: a.zIndex || '',
					help: __( 'Only needed when sections overlap, for example with negative margins.', TD ),
					onChange: attrSetter( set, 'zIndex' ),
					__nextHasNoMarginBottom: true,
					__next40pxDefaultSize: true,
				} ) )
			)
		);
	}

	function SectionPlaceholder( props ) {
		return el(
			'div',
			{ className: 'babl-lay-placeholder' },
			el( 'p', { className: 'babl-lay-placeholder__title' }, __( 'Choose a layout', TD ) ),
			el( 'p', { className: 'babl-lay-placeholder__text' }, __( 'You can change the number and width of the columns any time in the sidebar.', TD ) ),
			el( PresetGrid, { large: true, onPick: props.onPick } )
		);
	}

	function SectionEdit( props ) {
		var a = props.attributes;
		var columns = useColumns( props.clientId );
		var editor = useDispatch( 'core/block-editor' );
		var nested = useSelect( function ( select ) {
			return select( 'core/block-editor' ).getBlockParentsByBlockName( props.clientId, COLUMN ).length > 0;
		}, [ props.clientId ] );
		var look = sectionLook( a );
		var Tag = choice( a.tag, [ 'section', 'div', 'header', 'footer', 'main', 'article', 'aside' ], 'section' );
		var blockProps = be.useBlockProps( { className: look.classes.join( ' ' ), style: look.vars } );
		var innerProps = be.useInnerBlocksProps(
			{ className: 'babl-section__inner' },
			{ allowedBlocks: [ COLUMN ], orientation: 'horizontal', renderAppender: false, templateLock: false }
		);
		function pick( p ) {
			editor.replaceInnerBlocks( props.clientId, buildColumns( columns, p.cols.map( function ( w ) {
				return p.equal ? null : w;
			} ) ), true );
		}
		return el(
			Fragment,
			null,
			el(
				be.BlockControls,
				{ group: 'block' },
				el( c.ToolbarButton, {
					icon: 'plus-alt2',
					label: __( 'Add a column', TD ),
					disabled: columns.length >= 6,
					onClick: function () {
						editor.insertBlock( createBlock( COLUMN, {} ), columns.length, props.clientId );
					},
				} )
			),
			el( SectionInspector, { attributes: a, setAttributes: props.setAttributes, clientId: props.clientId, columns: columns, nested: nested } ),
			el(
				Tag,
				blockProps,
				look.overlay ? el( 'span', { className: 'babl-section__overlay', 'aria-hidden': true } ) : null,
				el( Shape, { shape: a.shapeTop, position: 'top' } ),
				columns.length ? el( 'div', innerProps ) : el( SectionPlaceholder, { onPick: pick } ),
				el( Shape, { shape: a.shapeBottom, position: 'bottom' } )
			)
		);
	}

	/* ================================================================ column */

	function ColumnInspector( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		var d = useDevice();
		var order = a.order || {};
		return el(
			be.InspectorControls,
			null,
			el(
				c.PanelBody,
				{ title: __( 'Column', TD ), initialOpen: true },
				el( ResponsiveRange, {
					label: __( 'Width (%)', TD ),
					value: a.width,
					min: 5,
					max: 100,
					step: 0.5,
					unit: '%',
					onChange: attrSetter( set, 'width' ),
					help: d[ 0 ] === 'd' ? __( 'Empty = share the row equally with the other columns.', TD ) : undefined,
				} ),
				el( Seg, {
					label: __( 'Vertical position of the content', TD ),
					value: a.vAlign || 'top',
					onChange: attrSetter( set, 'vAlign' ),
					options: [
						{ value: 'top', label: __( 'Top', TD ) },
						{ value: 'center', label: __( 'Middle', TD ) },
						{ value: 'bottom', label: __( 'Bottom', TD ) },
						{ value: 'space-between', label: __( 'Spread', TD ) },
					],
				} ),
				el( Seg, {
					label: __( 'Text alignment', TD ),
					value: a.contentAlign || '',
					onChange: attrSetter( set, 'contentAlign' ),
					options: [
						{ value: '', label: __( 'Theme', TD ) },
						{ value: 'left', label: __( 'Left', TD ), icon: 'editor-alignleft' },
						{ value: 'center', label: __( 'Center', TD ), icon: 'editor-aligncenter' },
						{ value: 'right', label: __( 'Right', TD ), icon: 'editor-alignright' },
					],
				} ),
				el( Heading, { label: __( 'Order when stacked or wrapped', TD ) } ),
				el(
					'div',
					{ className: 'babl-lay-two' },
					el( c.TextControl, {
						label: __( 'Tablet', TD ),
						type: 'number',
						value: isEmpty( order.t ) ? '' : order.t,
						onChange: function ( v ) {
							set( { order: withDev( order, 't', v === '' ? '' : parseInt( v, 10 ) ) } );
						},
						__nextHasNoMarginBottom: true,
					} ),
					el( c.TextControl, {
						label: __( 'Phone', TD ),
						type: 'number',
						value: isEmpty( order.m ) ? '' : order.m,
						onChange: function ( v ) {
							set( { order: withDev( order, 'm', v === '' ? '' : parseInt( v, 10 ) ) } );
						},
						__nextHasNoMarginBottom: true,
					} )
				),
				el( 'p', { className: 'babl-lay-help' }, __( 'Lower numbers come first. Use -1 to move a column to the top.', TD ) ),
				el( Toggle, { label: __( 'Sticky while scrolling (desktop)', TD ), value: a.sticky, onChange: attrSetter( set, 'sticky' ) } ),
				a.sticky ? el( Range, { label: __( 'Distance from the top (px)', TD ), value: isEmpty( a.stickyTop ) ? 24 : a.stickyTop, min: 0, max: 200, onChange: attrSetter( set, 'stickyTop' ) } ) : null
			),
			el(
				c.PanelBody,
				{ title: __( 'Spacing', TD ), initialOpen: false },
				el( SpacingControl, { label: __( 'Padding', TD ), value: a.padding, unit: a.paddingUnit, onUnit: attrSetter( set, 'paddingUnit' ), onChange: attrSetter( set, 'padding' ) } )
			),
			el( BackgroundPanel, { attributes: a, setAttributes: set } ),
			el( BorderPanel, { attributes: a, setAttributes: set } ),
			el( VisibilityPanel, { attributes: a, setAttributes: set } ),
			el( AnimationPanel, { attributes: a, setAttributes: set } )
		);
	}

	function ColumnEdit( props ) {
		var a = props.attributes;
		var hasChildren = useSelect( function ( select ) {
			return select( 'core/block-editor' ).getBlockCount( props.clientId ) > 0;
		}, [ props.clientId ] );
		var look = columnLook( a );
		if ( ! hasChildren ) {
			look.classes.push( 'is-empty' );
		}
		var blockProps = be.useBlockProps( { className: look.classes.join( ' ' ), style: look.vars } );
		var innerProps = be.useInnerBlocksProps(
			{ className: 'babl-column__inner is-layout-flow' },
			{ templateLock: false, renderAppender: hasChildren ? undefined : be.InnerBlocks.ButtonBlockAppender }
		);
		return el(
			Fragment,
			null,
			el( ColumnInspector, { attributes: a, setAttributes: props.setAttributes } ),
			el(
				'div',
				blockProps,
				look.overlay ? el( 'span', { className: 'babl-column__overlay', 'aria-hidden': true } ) : null,
				el( 'div', innerProps )
			)
		);
	}

	/* ================================================================ container */

	var CON_KEYWORDS = {
		direction: [ '--bx-dir', [ 'row', 'row-reverse', 'column', 'column-reverse' ] ],
		justify: [ '--bx-jc', [ 'flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly' ] ],
		alignItems: [ '--bx-ai', [ 'stretch', 'flex-start', 'center', 'flex-end', 'baseline' ] ],
		wrap: [ '--bx-wrap', [ 'nowrap', 'wrap' ] ],
	};

	function containerLook( a, isEmptyBox ) {
		var vars = {};
		var display = a.display === 'grid' ? 'grid' : 'flex';
		var classes = [ 'babl', 'babl-con', 'babl-con--' + display, 'babl-is-editor' ];
		classes.push( a.contentWidth === 'full' ? 'is-content-full' : 'is-content-boxed' );
		if ( display === 'flex' && a.grow !== false ) {
			classes.push( 'has-grow' );
		}
		classes.push( 'babl-con--pos-' + choice( a.contentPosition, [ 'top', 'center', 'bottom' ], 'center' ) );
		if ( a.overflow === 'hidden' ) {
			classes.push( 'has-overflow-hidden' );
		}
		if ( isEmptyBox ) {
			classes.push( 'is-empty' );
		}
		Object.keys( CON_KEYWORDS ).forEach( function ( key ) {
			var def = CON_KEYWORDS[ key ];
			[ 'd', 't', 'm' ].forEach( function ( d ) {
				var v = dev( a[ key ], d );
				if ( def[ 1 ].indexOf( v ) !== -1 ) {
					vars[ def[ 0 ] + '-' + d ] = v;
				}
			} );
		} );
		responsiveVars( vars, '--bx-cols', a.gridCols, '', 1, 12 );
		responsiveVars( vars, '--bx-gap', a.gap, 'px', 0, 400 );
		responsiveVars( vars, '--bx-rgap', a.rowGap, 'px', 0, 400 );
		vars[ '--bx-flow' ] = choice( a.gridFlow, [ 'row', 'column', 'row dense' ], 'row' );
		vars[ '--bx-ji' ] = choice( a.justifyItems, [ 'stretch', 'start', 'center', 'end' ], 'stretch' );
		var max = num( isEmpty( a.maxWidth ) ? 1200 : a.maxWidth, 200, 4000 );
		if ( max !== '' ) {
			vars[ '--bx-maxw' ] = max + 'px';
		}
		var z = num( a.zIndex, -100, 9999 );
		if ( z !== '' ) {
			vars[ '--bx-z' ] = z;
			classes.push( 'has-z' );
		}
		if ( responsiveVars( vars, '--bx-minh', a.minHeight, a.minHeightUnit === 'vh' ? 'vh' : 'px', 0, 4000 ).length ) {
			classes.push( 'has-min-height' );
		}
		boxVars( vars, '--bx-p', a.padding, a.paddingUnit );
		boxVars( vars, '--bx-m', a.margin, a.marginUnit ).forEach( function ( side ) {
			classes.push( 'has-m-' + side );
		} );
		var overlay = decor( a, '--bx', vars, classes );
		return { vars: clean( vars ), classes: classes, overlay: overlay };
	}

	/** One keyword per device (direction, alignment…), shown as buttons or a select. */
	function ResponsiveChoice( props ) {
		var d = useDevice();
		var device = d[ 0 ];
		var value = dev( props.value, device );
		var fallback = inherited( props.value, device );
		var shown = isEmpty( value ) ? ( isEmpty( fallback ) ? props.initial : fallback ) : value;
		var help = props.help;
		if ( device !== 'd' && isEmpty( value ) ) {
			help = __( 'Uses the larger screen setting until you pick one here.', TD );
		}
		function change( v ) {
			props.onChange( withDev( props.value, device, v ) );
		}
		return el(
			Field,
			null,
			el( Heading, { label: props.label, responsive: true, device: device, setDevice: d[ 1 ] } ),
			props.select
				? el( c.SelectControl, {
					value: shown,
					options: props.options,
					onChange: change,
					__nextHasNoMarginBottom: true,
					__next40pxDefaultSize: true,
				} )
				: el(
					'div',
					{ className: 'babl-ed-seg', role: 'group', 'aria-label': props.label },
					props.options.map( function ( o ) {
						var active = shown === o.value;
						return el( c.Button, {
							key: o.value,
							variant: active ? 'primary' : 'secondary',
							isPressed: active,
							size: 'compact',
							icon: o.icon,
							label: o.icon ? o.label : undefined,
							showTooltip: !! o.icon,
							onClick: function () {
								change( o.value );
							},
						}, o.icon ? null : o.label );
					} )
				),
			device !== 'd' && ! isEmpty( value ) ? el( c.Button, {
				variant: 'link',
				className: 'babl-lay-reset',
				onClick: function () {
					change( '' );
				},
			}, __( 'Use the larger screen setting', TD ) ) : null,
			help ? el( 'p', { className: 'babl-lay-help' }, help ) : null
		);
	}

	function ContainerInspector( props ) {
		var a = props.attributes;
		var set = props.setAttributes;
		var grid = a.display === 'grid';
		var hasMinHeight = [ 'd', 't', 'm' ].some( function ( k ) {
			return ! isEmpty( dev( a.minHeight, k ) );
		} );
		return el(
			be.InspectorControls,
			null,
			el(
				c.PanelBody,
				{ title: __( 'Container', TD ), initialOpen: true },
				el( Seg, {
					label: __( 'Layout', TD ),
					value: grid ? 'grid' : 'flex',
					onChange: attrSetter( set, 'display' ),
					options: [ { value: 'flex', label: __( 'Flexbox', TD ) }, { value: 'grid', label: __( 'Grid', TD ) } ],
					help: grid
						? __( 'Blocks fill a grid of equal columns, row by row.', TD )
						: __( 'Blocks sit in a row or a column, with alignment and wrapping.', TD ),
				} ),
				grid ? null : el( ResponsiveChoice, {
					label: __( 'Direction', TD ),
					value: a.direction,
					initial: 'row',
					onChange: attrSetter( set, 'direction' ),
					options: [
						{ value: 'row', icon: 'arrow-right-alt', label: __( 'Row', TD ) },
						{ value: 'column', icon: 'arrow-down-alt', label: __( 'Column', TD ) },
						{ value: 'row-reverse', icon: 'arrow-left-alt', label: __( 'Row, reversed', TD ) },
						{ value: 'column-reverse', icon: 'arrow-up-alt', label: __( 'Column, reversed', TD ) },
					],
				} ),
				grid ? el( ResponsiveRange, { label: __( 'Columns', TD ), value: a.gridCols, min: 1, max: 12, initial: 3, onChange: attrSetter( set, 'gridCols' ) } ) : null,
				grid ? el( Select, {
					label: __( 'Fill order', TD ),
					value: a.gridFlow || 'row',
					onChange: attrSetter( set, 'gridFlow' ),
					options: [
						{ value: 'row', label: __( 'Row by row', TD ) },
						{ value: 'column', label: __( 'Column by column', TD ) },
						{ value: 'row dense', label: __( 'Row by row, fill gaps', TD ) },
					],
				} ) : null,
				grid ? null : el( ResponsiveChoice, {
					label: __( 'Justify content', TD ),
					value: a.justify,
					initial: 'flex-start',
					select: true,
					onChange: attrSetter( set, 'justify' ),
					options: [
						{ value: 'flex-start', label: __( 'Start', TD ) },
						{ value: 'center', label: __( 'Center', TD ) },
						{ value: 'flex-end', label: __( 'End', TD ) },
						{ value: 'space-between', label: __( 'Space between', TD ) },
						{ value: 'space-around', label: __( 'Space around', TD ) },
						{ value: 'space-evenly', label: __( 'Space evenly', TD ) },
					],
				} ),
				el( ResponsiveChoice, {
					label: __( 'Align items', TD ),
					value: a.alignItems,
					initial: 'stretch',
					select: true,
					onChange: attrSetter( set, 'alignItems' ),
					options: [
						{ value: 'stretch', label: __( 'Stretch (equal height)', TD ) },
						{ value: 'flex-start', label: __( 'Start', TD ) },
						{ value: 'center', label: __( 'Center', TD ) },
						{ value: 'flex-end', label: __( 'End', TD ) },
						{ value: 'baseline', label: __( 'Baseline', TD ) },
					],
				} ),
				grid ? el( Select, {
					label: __( 'Justify items in their cell', TD ),
					value: a.justifyItems || 'stretch',
					onChange: attrSetter( set, 'justifyItems' ),
					options: [
						{ value: 'stretch', label: __( 'Stretch', TD ) },
						{ value: 'start', label: __( 'Start', TD ) },
						{ value: 'center', label: __( 'Center', TD ) },
						{ value: 'end', label: __( 'End', TD ) },
					],
				} ) : null,
				grid ? null : el( ResponsiveChoice, {
					label: __( 'Wrap', TD ),
					value: a.wrap,
					initial: 'nowrap',
					onChange: attrSetter( set, 'wrap' ),
					options: [ { value: 'nowrap', label: __( 'No wrap', TD ) }, { value: 'wrap', label: __( 'Wrap', TD ) } ],
				} ),
				grid ? null : el( Toggle, {
					label: __( 'Equal width items', TD ),
					help: __( 'Every block inside grows to share the space equally.', TD ),
					value: a.grow !== false,
					onChange: attrSetter( set, 'grow' ),
				} ),
				el( ResponsiveRange, { label: grid ? __( 'Column gap (px)', TD ) : __( 'Gap (px)', TD ), value: a.gap, min: 0, max: 200, initial: 24, unit: 'px', onChange: attrSetter( set, 'gap' ) } ),
				el( ResponsiveRange, { label: __( 'Row gap (px)', TD ), value: a.rowGap, min: 0, max: 200, initial: 24, unit: 'px', help: __( 'Empty uses the gap above.', TD ), onChange: attrSetter( set, 'rowGap' ) } )
			),
			el(
				c.PanelBody,
				{ title: __( 'Size', TD ), initialOpen: false },
				props.nested
					? el( 'p', { className: 'babl-lay-help' }, __( 'This container is inside another layout block, so it uses the width it gets there.', TD ) )
					: el( Seg, {
						label: __( 'Container width', TD ),
						value: a.stretch ? ( a.contentWidth === 'full' ? 'full100' : 'full' ) : 'theme',
						onChange: function ( v ) {
							if ( v === 'theme' ) {
								set( { stretch: false } );
							} else {
								set( { stretch: true, contentWidth: v === 'full100' ? 'full' : 'boxed', align: 'full' } );
							}
						},
						options: [
							{ value: 'theme', label: __( 'Theme width', TD ) },
							{ value: 'full', label: __( 'Full width', TD ) },
							{ value: 'full100', label: __( '100% width', TD ) },
						],
						help: a.stretch
							? ( a.contentWidth === 'full'
								? __( 'Background and content run edge to edge.', TD )
								: __( 'The background runs edge to edge; the content stays in a centered box.', TD ) )
							: __( 'The container stays inside your theme\'s content area.', TD ),
					} ),
				! a.stretch || props.nested ? el( Seg, {
					label: __( 'Content width', TD ),
					value: a.contentWidth || 'boxed',
					onChange: attrSetter( set, 'contentWidth' ),
					options: [ { value: 'boxed', label: __( 'Boxed', TD ) }, { value: 'full', label: __( 'Full width', TD ) } ],
				} ) : null,
				a.contentWidth !== 'full' ? el( Range, { label: __( 'Content max width (px)', TD ), value: isEmpty( a.maxWidth ) ? 1200 : a.maxWidth, min: 200, max: 2000, step: 10, onChange: attrSetter( set, 'maxWidth' ) } ) : null,
				el( ResponsiveRange, {
					label: __( 'Minimum height', TD ),
					value: a.minHeight,
					min: 0,
					max: a.minHeightUnit === 'vh' ? 100 : 1200,
					initial: 0,
					unit: a.minHeightUnit === 'vh' ? 'vh' : 'px',
					onChange: attrSetter( set, 'minHeight' ),
					extra: el( 'select', {
						className: 'babl-lay-unit',
						value: a.minHeightUnit || 'px',
						'aria-label': __( 'Unit', TD ),
						onChange: function ( e ) {
							set( { minHeightUnit: e.target.value } );
						},
					}, el( 'option', { value: 'px' }, 'px' ), el( 'option', { value: 'vh' }, 'vh' ) ),
				} ),
				hasMinHeight ? el( Seg, {
					label: __( 'Content position in a tall container', TD ),
					value: a.contentPosition || 'center',
					onChange: attrSetter( set, 'contentPosition' ),
					options: [ { value: 'top', label: __( 'Top', TD ) }, { value: 'center', label: __( 'Middle', TD ) }, { value: 'bottom', label: __( 'Bottom', TD ) } ],
				} ) : null,
				el( Select, {
					label: __( 'HTML tag', TD ),
					value: a.tag || 'div',
					onChange: attrSetter( set, 'tag' ),
					options: [ 'div', 'section', 'header', 'footer', 'main', 'article', 'aside', 'nav' ].map( function ( t ) {
						return { value: t, label: '<' + t + '>' };
					} ),
				} )
			),
			el(
				c.PanelBody,
				{ title: __( 'Spacing', TD ), initialOpen: false },
				el( SpacingControl, { label: __( 'Padding', TD ), value: a.padding, unit: a.paddingUnit, onUnit: attrSetter( set, 'paddingUnit' ), onChange: attrSetter( set, 'padding' ) } ),
				el( SpacingControl, {
					label: __( 'Margin', TD ),
					value: a.margin,
					unit: a.marginUnit,
					units: [ 'px', 'em', 'rem', 'vh' ],
					sides: [ SIDES[ 0 ], SIDES[ 2 ] ],
					onUnit: attrSetter( set, 'marginUnit' ),
					onChange: attrSetter( set, 'margin' ),
				} )
			),
			el( BackgroundPanel, { attributes: a, setAttributes: set } ),
			el( BorderPanel, { attributes: a, setAttributes: set } ),
			el( VisibilityPanel, { attributes: a, setAttributes: set } ),
			el( AnimationPanel, { attributes: a, setAttributes: set } ),
			el(
				c.PanelBody,
				{ title: __( 'Overflow and layering', TD ), initialOpen: false },
				el( Toggle, { label: __( 'Clip content that overflows', TD ), value: a.overflow === 'hidden', onChange: function ( v ) { set( { overflow: v ? 'hidden' : 'visible' } ); } } ),
				el( Field, null, el( c.TextControl, {
					label: __( 'Z-index', TD ),
					type: 'number',
					value: a.zIndex || '',
					onChange: attrSetter( set, 'zIndex' ),
					__nextHasNoMarginBottom: true,
					__next40pxDefaultSize: true,
				} ) )
			)
		);
	}

	function ContainerEdit( props ) {
		var a = props.attributes;
		var count = useSelect( function ( select ) {
			return select( 'core/block-editor' ).getBlockCount( props.clientId );
		}, [ props.clientId ] );
		var nested = useSelect( function ( select ) {
			var store = select( 'core/block-editor' );
			return store.getBlockParentsByBlockName( props.clientId, [ COLUMN, 'bright-addons/container' ] ).length > 0;
		}, [ props.clientId ] );
		var look = containerLook( a, count === 0 );
		var Tag = choice( a.tag, [ 'div', 'section', 'header', 'footer', 'main', 'article', 'aside', 'nav' ], 'div' );
		var row = a.display !== 'grid' && String( dev( a.direction, 'd' ) || 'row' ).indexOf( 'row' ) === 0;
		var blockProps = be.useBlockProps( { className: look.classes.join( ' ' ), style: look.vars } );
		var innerProps = be.useInnerBlocksProps(
			{ className: 'babl-con__inner' },
			{
				templateLock: false,
				orientation: row ? 'horizontal' : 'vertical',
				renderAppender: count ? be.InnerBlocks.DefaultBlockAppender : be.InnerBlocks.ButtonBlockAppender,
			}
		);
		return el(
			Fragment,
			null,
			el( ContainerInspector, { attributes: a, setAttributes: props.setAttributes, nested: nested } ),
			el(
				Tag,
				blockProps,
				look.overlay ? el( 'span', { className: 'babl-con__overlay', 'aria-hidden': true } ) : null,
				el( 'div', innerProps )
			)
		);
	}

	/* ================================================================ register */

	function save() {
		return el( be.InnerBlocks.Content );
	}

	var icon = function ( paths ) {
		return { src: el( 'svg', { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24' }, paths ), foreground: BRAND };
	};

	function enabled( name ) {
		var list = window.bablLayoutData && window.bablLayoutData.blocks;
		return ! Array.isArray( list ) || list.indexOf( name ) !== -1;
	}

	var register = function ( name, settings ) {
		if ( enabled( name ) && ! wp.blocks.getBlockType( name ) ) {
			wp.blocks.registerBlockType( name, settings );
		}
	};

	register( 'bright-addons/section', {
		icon: icon( [
			el( 'rect', { key: 1, x: 2.75, y: 4.75, width: 18.5, height: 14.5, rx: 2.5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } ),
			el( 'rect', { key: 2, x: 5.5, y: 7.5, width: 5.5, height: 9, rx: 1, fill: 'currentColor' } ),
			el( 'rect', { key: 3, x: 13, y: 7.5, width: 5.5, height: 9, rx: 1, fill: 'currentColor', opacity: 0.45 } ),
		] ),
		edit: SectionEdit,
		save: save,
	} );

	register( COLUMN, {
		icon: icon( [
			el( 'rect', { key: 1, x: 7.75, y: 3.75, width: 8.5, height: 16.5, rx: 2, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } ),
			el( 'path', { key: 2, d: 'M10 8h4M10 11h4M10 14h2.5', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' } ),
		] ),
		edit: ColumnEdit,
		save: save,
	} );

	register( 'bright-addons/container', {
		icon: icon( [
			el( 'rect', { key: 1, x: 2.75, y: 4.75, width: 18.5, height: 14.5, rx: 2.5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 } ),
			el( 'rect', { key: 2, x: 5.5, y: 7.5, width: 3.5, height: 9, rx: 1, fill: 'currentColor' } ),
			el( 'rect', { key: 3, x: 10.25, y: 7.5, width: 3.5, height: 9, rx: 1, fill: 'currentColor', opacity: 0.7 } ),
			el( 'rect', { key: 4, x: 15, y: 7.5, width: 3.5, height: 9, rx: 1, fill: 'currentColor', opacity: 0.45 } ),
		] ),
		edit: ContainerEdit,
		save: save,
	} );
}( window.wp ) );
