/**
 * Bright Addons for Gutenberg Blocks – editor.
 *
 * Registers the editor side of every block. Each block is rendered by PHP
 * (render.php), so the editor shows the real front-end output through
 * ServerSideRender, and the sidebar is built from window.bablBlocksConfig.
 *
 * Plain JavaScript using the WordPress globals – no build step needed.
 */
( function ( wp ) {
	'use strict';

	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var useState = wp.element.useState;
	var useEffect = wp.element.useEffect;
	var useRef = wp.element.useRef;
	var wysiwygCount = 0;
	var __ = wp.i18n.__;
	var sprintf = wp.i18n.sprintf;
	var be = wp.blockEditor;
	var c = wp.components;
	var ServerSideRender = wp.serverSideRender;
	var useSelect = wp.data.useSelect;

	var DATA = window.bablEditorData || { blocks: {}, icons: {}, palette: [], sources: {} };
	var CONFIG = window.bablBlocksConfig || {};
	var BRAND = '#6F4EFB';

	/* ---------------------------------------------------------------- helpers */

	function isShown( control, values ) {
		if ( ! control.show ) {
			return true;
		}
		return Object.keys( control.show ).every( function ( key ) {
			var want = control.show[ key ];
			return Array.isArray( want ) ? want.indexOf( values[ key ] ) !== -1 : values[ key ] === want;
		} );
	}

	function IconSvg( props ) {
		var svg = DATA.icons[ props.name ];
		if ( ! svg ) {
			return null;
		}
		return el( 'span', { className: 'babl-ed-icon', dangerouslySetInnerHTML: { __html: svg } } );
	}

	/* ---------------------------------------------------------------- controls */

	function SegmentedControl( props ) {
		var control = props.control;
		return el(
			c.BaseControl,
			{ label: control.label, help: control.help, __nextHasNoMarginBottom: true },
			el(
				'div',
				{ className: 'babl-ed-seg', role: 'group', 'aria-label': control.label },
				control.options.map( function ( option ) {
					var active = props.value === option.value;
					return el(
						c.Button,
						{
							key: String( option.value ),
							variant: active ? 'primary' : 'secondary',
							isPressed: active,
							size: 'compact',
							onClick: function () {
								props.onChange( option.value );
							},
						},
						option.label
					);
				} )
			)
		);
	}

	function ColorControl( props ) {
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			el( c.ColorPalette, {
				colors: DATA.palette,
				value: props.value || undefined,
				enableAlpha: true,
				clearable: true,
				onChange: function ( value ) {
					props.onChange( value || '' );
				},
			} )
		);
	}

	function MediaControl( props ) {
		var value = props.value || {};
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			el(
				be.MediaUploadCheck,
				{ fallback: el( 'p', null, __( 'You do not have permission to upload media.', 'bright-addons-blocks-library' ) ) },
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
								el( c.Button, { variant: 'secondary', size: 'compact', onClick: obj.open }, value.url ? __( 'Replace', 'bright-addons-blocks-library' ) : __( 'Choose image', 'bright-addons-blocks-library' ) ),
								value.url ?
									el( c.Button, { variant: 'tertiary', isDestructive: true, size: 'compact', onClick: function () { props.onChange( {} ); } }, __( 'Remove', 'bright-addons-blocks-library' ) )
									: null
							)
						);
					},
				} )
			)
		);
	}

	function IconControl( props ) {
		var state = useState( '' );
		var search = state[ 0 ];
		var setSearch = state[ 1 ];
		var names = Object.keys( DATA.icons ).filter( function ( name ) {
			return ! search || name.indexOf( search.toLowerCase() ) !== -1;
		} );
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			el( c.TextControl, {
				placeholder: __( 'Search icons', 'bright-addons-blocks-library' ),
				value: search,
				onChange: setSearch,
				__nextHasNoMarginBottom: true,
				__next40pxDefaultSize: true,
			} ),
			el(
				'div',
				{ className: 'babl-ed-icons' },
				props.control.allowEmpty ?
					el(
						c.Button,
						{
							className: 'babl-ed-icons__none' + ( ! props.value ? ' is-active' : '' ),
							label: __( 'No icon', 'bright-addons-blocks-library' ),
							onClick: function () {
								props.onChange( '' );
							},
						},
						'—'
					)
					: null,
				names.map( function ( name ) {
					return el(
						c.Button,
						{
							key: name,
							className: props.value === name ? 'is-active' : '',
							label: name,
							showTooltip: true,
							onClick: function () {
								props.onChange( name );
							},
						},
						el( IconSvg, { name: name } )
					);
				} )
			)
		);
	}

	function CategoryControl( props ) {
		var terms = useSelect( function ( select ) {
			return select( 'core' ).getEntityRecords( 'taxonomy', 'category', { per_page: 100, hide_empty: false } );
		}, [] );
		var options = [ { value: 0, label: __( 'All categories', 'bright-addons-blocks-library' ) } ];
		( terms || [] ).forEach( function ( term ) {
			options.push( { value: term.id, label: term.name } );
		} );
		return el( c.SelectControl, {
			label: props.control.label,
			value: props.value || 0,
			options: options,
			onChange: function ( value ) {
				props.onChange( parseInt( value, 10 ) || 0 );
			},
			__nextHasNoMarginBottom: true,
			__next40pxDefaultSize: true,
		} );
	}

	/**
	 * Visual editor (the classic WordPress editor, TinyMCE) for rich text fields.
	 * Falls back to a plain text area when the classic editor is not loaded.
	 */
	function WysiwygControl( props ) {
		var idRef = useRef( null );
		var changeRef = useRef( props.onChange );
		changeRef.current = props.onChange;
		if ( ! idRef.current ) {
			wysiwygCount++;
			idRef.current = 'babl-wysiwyg-' + wysiwygCount;
		}
		var available = !! ( wp.oldEditor && wp.oldEditor.initialize && window.tinymce );
		useEffect( function () {
			if ( ! available ) {
				return undefined;
			}
			var id = idRef.current;
			var area = document.getElementById( id );
			function send( html ) {
				changeRef.current( html );
			}
			function onInput() {
				send( area.value );
			}
			wp.oldEditor.initialize( id, {
				tinymce: {
					wpautop: true,
					height: 200,
					menubar: false,
					toolbar1: 'formatselect,bold,italic,bullist,numlist,link,blockquote,alignleft,aligncenter,alignright,undo,redo',
					toolbar2: '',
					setup: function ( ed ) {
						ed.on( 'change keyup undo redo SetContent', function () {
							send( ed.getContent() );
						} );
					},
				},
				quicktags: { buttons: 'strong,em,link,ul,ol,li,close' },
				mediaButtons: false,
			} );
			// The Text tab writes straight into the text area.
			area.addEventListener( 'input', onInput );
			return function () {
				area.removeEventListener( 'input', onInput );
				try {
					wp.oldEditor.remove( id );
				} catch ( e ) {}
			};
		}, [] );
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, id: idRef.current, className: 'babl-ed-wysiwyg', __nextHasNoMarginBottom: true },
			available ?
				el( 'textarea', { id: idRef.current, defaultValue: props.value || '', className: 'wp-editor-area', rows: 8 } )
				: el( c.TextareaControl, { value: props.value || '', onChange: props.onChange, rows: 8, __nextHasNoMarginBottom: true } )
		);
	}

	/**
	 * A select with option groups: groups = [ { label, value } | { label, options: [ { value, label } ] } ].
	 */
	function GroupedSelect( props ) {
		var children = props.groups.map( function ( g ) {
			if ( g.options ) {
				return el( 'optgroup', { key: g.label, label: g.label }, g.options.map( function ( o ) {
					return el( 'option', { key: o.value, value: o.value }, o.label );
				} ) );
			}
			return el( 'option', { key: 'v-' + g.value, value: g.value }, g.label );
		} );
		return el( c.SelectControl, Object.assign( {}, props.common, { value: props.value || '', onChange: props.onChange, __next40pxDefaultSize: true } ), children );
	}

	function GalleryControl( props ) {
		var images = Array.isArray( props.value ) ? props.value : [];
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			el(
				be.MediaUploadCheck,
				{ fallback: el( 'p', null, __( 'You do not have permission to upload media.', 'bright-addons-blocks-library' ) ) },
				el( be.MediaUpload, {
					allowedTypes: [ 'image' ],
					multiple: true,
					gallery: true,
					value: images.map( function ( image ) {
						return image.id;
					} ),
					onSelect: function ( media ) {
						props.onChange( media.map( function ( item ) {
							return { id: item.id, url: item.url, alt: item.alt || '', caption: item.caption || '' };
						} ) );
					},
					render: function ( obj ) {
						return el(
							'div',
							{ className: 'babl-ed-gallery' },
							images.length ?
								el(
									'div',
									{ className: 'babl-ed-gallery__thumbs' },
									images.slice( 0, 12 ).map( function ( image ) {
										return el( 'img', { key: image.id || image.url, src: image.url, alt: '' } );
									} )
								)
								: null,
							el(
								'div',
								{ className: 'babl-ed-media__actions' },
								el( c.Button, { variant: 'secondary', size: 'compact', onClick: obj.open }, images.length ? __( 'Edit gallery', 'bright-addons-blocks-library' ) : __( 'Choose images', 'bright-addons-blocks-library' ) ),
								images.length ?
									el( c.Button, { variant: 'tertiary', isDestructive: true, size: 'compact', onClick: function () { props.onChange( [] ); } }, __( 'Clear', 'bright-addons-blocks-library' ) )
									: null
							)
						);
					},
				} )
			)
		);
	}

	function FileControl( props ) {
		var value = props.value || {};
		var types = props.control.allowedTypes || [ 'application/pdf' ];
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			el(
				be.MediaUploadCheck,
				{ fallback: el( 'p', null, __( 'You do not have permission to upload media.', 'bright-addons-blocks-library' ) ) },
				el( be.MediaUpload, {
					allowedTypes: types,
					value: value.id,
					onSelect: function ( media ) {
						props.onChange( { id: media.id, url: media.url, name: media.filename || media.title || '' } );
					},
					render: function ( obj ) {
						return el(
							'div',
							{ className: 'babl-ed-media' },
							value.url ? el( 'p', { className: 'babl-ed-file' }, value.name || value.url ) : null,
							el(
								'div',
								{ className: 'babl-ed-media__actions' },
								el( c.Button, { variant: 'secondary', size: 'compact', onClick: obj.open }, value.url ? __( 'Replace file', 'bright-addons-blocks-library' ) : __( 'Choose file', 'bright-addons-blocks-library' ) ),
								value.url ?
									el( c.Button, { variant: 'tertiary', isDestructive: true, size: 'compact', onClick: function () { props.onChange( {} ); } }, __( 'Remove', 'bright-addons-blocks-library' ) )
									: null
							)
						);
					},
				} )
			)
		);
	}

	function sourceOptions( control ) {
		var list = control.source ? ( DATA.sources && DATA.sources[ control.source ] ) || [] : control.options || [];
		return list;
	}

	function MultiCheckControl( props ) {
		var selected = Array.isArray( props.value ) ? props.value : [];
		var options = sourceOptions( props.control );
		return el(
			c.BaseControl,
			{ label: props.control.label, help: props.control.help, __nextHasNoMarginBottom: true },
			options.length ?
				options.map( function ( option ) {
					return el( c.CheckboxControl, {
						key: String( option.value ),
						label: option.label,
						checked: selected.indexOf( option.value ) !== -1,
						onChange: function ( on ) {
							var next = selected.filter( function ( v ) {
								return v !== option.value;
							} );
							if ( on ) {
								next.push( option.value );
							}
							props.onChange( next );
						},
						__nextHasNoMarginBottom: true,
					} );
				} )
				: el( 'p', { className: 'babl-ed-empty' }, props.control.empty || __( 'Nothing to choose from yet.', 'bright-addons-blocks-library' ) )
		);
	}

	function SourceSelectControl( props ) {
		var options = sourceOptions( props.control );
		if ( ! options.length ) {
			return el( c.Notice, { status: 'warning', isDismissible: false }, props.control.empty || __( 'Nothing to choose from yet.', 'bright-addons-blocks-library' ) );
		}
		var list = [ { value: '', label: props.control.placeholder || __( '— Select —', 'bright-addons-blocks-library' ) } ].concat( options );
		return el( c.SelectControl, {
			label: props.control.label,
			help: props.control.help,
			value: props.value === undefined || props.value === null ? '' : String( props.value ),
			options: list.map( function ( o ) {
				return { value: String( o.value ), label: o.label };
			} ),
			onChange: props.onChange,
			__nextHasNoMarginBottom: true,
			__next40pxDefaultSize: true,
		} );
	}

	function RepeaterControl( props ) {
		var control = props.control;
		var items = Array.isArray( props.value ) ? props.value : [];
		var openState = useState( -1 );
		var open = openState[ 0 ];
		var setOpen = openState[ 1 ];

		function update( index, key, value ) {
			var next = items.map( function ( item, i ) {
				if ( i !== index ) {
					return item;
				}
				var copy = Object.assign( {}, item );
				copy[ key ] = value;
				return copy;
			} );
			props.onChange( next );
		}
		function move( index, delta ) {
			var target = index + delta;
			if ( target < 0 || target >= items.length ) {
				return;
			}
			var next = items.slice();
			var tmp = next[ index ];
			next[ index ] = next[ target ];
			next[ target ] = tmp;
			props.onChange( next );
			setOpen( target );
		}
		function remove( index ) {
			props.onChange( items.filter( function ( item, i ) {
				return i !== index;
			} ) );
			setOpen( -1 );
		}
		function add() {
			props.onChange( items.concat( [ Object.assign( {}, control.newItem || {} ) ] ) );
			setOpen( items.length );
		}

		return el(
			'div',
			{ className: 'babl-ed-repeater' },
			el( 'p', { className: 'babl-ed-repeater__label' }, control.label ),
			items.map( function ( item, index ) {
				var title = String( item[ control.itemLabel ] || '' ).replace( /<[^>]*>/g, '' ) ||
					/* translators: %d: item number. */
					sprintf( __( 'Item %d', 'bright-addons-blocks-library' ), index + 1 );
				var isOpen = open === index;
				return el(
					'div',
					{ key: index, className: 'babl-ed-repeater__item' + ( isOpen ? ' is-open' : '' ) },
					el(
						'div',
						{ className: 'babl-ed-repeater__head' },
						el(
							'button',
							{
								type: 'button',
								className: 'babl-ed-repeater__toggle',
								'aria-expanded': isOpen,
								onClick: function () {
									setOpen( isOpen ? -1 : index );
								},
							},
							title.length > 32 ? title.slice( 0, 32 ) + '…' : title
						),
						el( c.Button, { icon: 'arrow-up-alt2', size: 'small', label: __( 'Move up', 'bright-addons-blocks-library' ), disabled: index === 0, onClick: function () { move( index, -1 ); } } ),
						el( c.Button, { icon: 'arrow-down-alt2', size: 'small', label: __( 'Move down', 'bright-addons-blocks-library' ), disabled: index === items.length - 1, onClick: function () { move( index, 1 ); } } ),
						el( c.Button, { icon: 'trash', size: 'small', isDestructive: true, label: __( 'Remove', 'bright-addons-blocks-library' ), onClick: function () { remove( index ); } } )
					),
					isOpen ?
						el(
							'div',
							{ className: 'babl-ed-repeater__body' },
							control.fields.map( function ( field ) {
								return el( Control, {
									key: field.key,
									control: field,
									value: item[ field.key ],
									values: item,
									onChange: function ( value ) {
										update( index, field.key, value );
									},
								} );
							} )
						)
						: null
				);
			} ),
			el( c.Button, { variant: 'secondary', icon: 'plus-alt2', onClick: add, className: 'babl-ed-repeater__add' }, __( 'Add item', 'bright-addons-blocks-library' ) )
		);
	}

	function Control( props ) {
		var control = props.control;
		var value = props.value;
		var onChange = props.onChange;
		if ( ! isShown( control, props.values || {} ) ) {
			return null;
		}
		var common = { label: control.label, help: control.help, __nextHasNoMarginBottom: true };
		var field;
		switch ( control.type ) {
			case 'text':
			case 'url':
			case 'datetime':
				field = el( c.TextControl, Object.assign( {}, common, {
					type: control.type === 'url' ? 'url' : ( control.type === 'datetime' ? 'datetime-local' : 'text' ),
					placeholder: control.type === 'url' ? 'https://' : undefined,
					value: value === undefined || value === null ? '' : value,
					onChange: onChange,
					__next40pxDefaultSize: true,
				} ) );
				break;
			case 'textarea':
				field = el( c.TextareaControl, Object.assign( {}, common, { value: value || '', onChange: onChange, rows: control.rows || 4 } ) );
				break;
			case 'wysiwyg':
				field = el( WysiwygControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'code':
				field = el( c.TextareaControl, Object.assign( {}, common, { value: value || '', onChange: onChange, rows: control.rows || 10, className: 'babl-ed-code', spellCheck: false } ) );
				break;
			case 'gallery':
				field = el( GalleryControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'file':
				field = el( FileControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'multicheck':
				field = el( MultiCheckControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'source':
				field = el( SourceSelectControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'notice':
				field = el( c.Notice, { status: control.status || 'info', isDismissible: false }, control.label );
				break;
			case 'toggle':
				field = el( c.ToggleControl, Object.assign( {}, common, { checked: !! value, onChange: onChange } ) );
				break;
			case 'select':
				field = control.groups ?
					el( GroupedSelect, { common: common, groups: control.groups, value: value, onChange: onChange } )
					: el( c.SelectControl, Object.assign( {}, common, { value: value, options: control.options, onChange: onChange, __next40pxDefaultSize: true } ) );
				break;
			case 'buttons':
				field = el( SegmentedControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'range':
				field = el( c.RangeControl, Object.assign( {}, common, {
					value: value,
					min: control.min,
					max: control.max,
					step: control.step || 1,
					onChange: function ( v ) {
						onChange( v === undefined ? control.min : v );
					},
					__next40pxDefaultSize: true,
				} ) );
				break;
			case 'number':
				field = el( c.TextControl, Object.assign( {}, common, {
					type: 'number',
					value: value === undefined || value === null ? '' : value,
					onChange: function ( v ) {
						var n = parseFloat( v );
						onChange( isNaN( n ) ? 0 : n );
					},
					__next40pxDefaultSize: true,
				} ) );
				break;
			case 'color':
				field = el( ColorControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'media':
				field = el( MediaControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'icon':
				field = el( IconControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'category':
				field = el( CategoryControl, { control: control, value: value, onChange: onChange } );
				break;
			case 'repeater':
				field = el( RepeaterControl, { control: control, value: value, onChange: onChange } );
				break;
			default:
				field = null;
		}
		return el( 'div', { className: 'babl-ed-control babl-ed-control--' + control.type }, field );
	}

	/* ---------------------------------------------------------------- blocks */

	function Placeholder() {
		return el( 'div', { className: 'babl-ed-loading' }, el( c.Spinner ) );
	}

	function makeEdit( name, panels ) {
		return function Edit( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = be.useBlockProps( { className: 'babl-ed-wrap' } );
			var postId = useSelect( function ( select ) {
				var editor = select( 'core/editor' );
				return editor && editor.getCurrentPostId ? editor.getCurrentPostId() : 0;
			}, [] );
			return el(
				Fragment,
				null,
				el(
					be.InspectorControls,
					null,
					panels.map( function ( panel, index ) {
						return el(
							c.PanelBody,
							{ key: index, title: panel.title, initialOpen: panel.initialOpen === undefined ? index === 0 : panel.initialOpen },
							panel.controls.map( function ( control ) {
								return el( Control, {
									key: control.key,
									control: control,
									value: attributes[ control.key ],
									values: attributes,
									onChange: function ( value ) {
										var update = {};
										update[ control.key ] = value;
										setAttributes( update );
									},
								} );
							} )
						);
					} )
				),
				el(
					'div',
					blockProps,
					el( ServerSideRender, {
						block: name,
						attributes: attributes,
						httpMethod: 'POST',
						skipBlockSupportAttributes: true,
						urlQueryArgs: postId && 'number' === typeof postId ? { post_id: postId } : {},
						LoadingResponsePlaceholder: function ( p ) {
							return p.children ? el( 'div', { className: 'babl-ed-refreshing' }, p.children ) : el( Placeholder );
						},
					} )
				)
			);
		};
	}

	Object.keys( DATA.blocks ).forEach( function ( name ) {
		var config = CONFIG[ name ];
		if ( ! config || wp.blocks.getBlockType( name ) ) {
			return;
		}
		wp.blocks.registerBlockType( name, {
			icon: { src: DATA.blocks[ name ], foreground: BRAND },
			edit: makeEdit( name, config.panels ),
			save: function () {
				return null;
			},
		} );
	} );
}( window.wp ) );
