/**
 * Bright Addons for Gutenberg Blocks – Header and Footer Builder: settings panel
 * in the block editor (type, where it shows, header scrolling) and starter
 * layouts for an empty template.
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
	var __ = wp.i18n.__;
	var c = wp.components;
	var useSelect = wp.data.useSelect;
	var useDispatch = wp.data.useDispatch;
	var createBlock = wp.blocks.createBlock;
	var apiFetch = wp.apiFetch;

	var TD = 'bright-addons-blocks-library';
	var POST_TYPE = 'babl_template';
	var DATA = window.bablThemeBuilder || { groups: [], labels: {}, sticky: [], presetType: '' };
	var Panel = ( wp.editor && wp.editor.PluginDocumentSettingPanel ) || ( wp.editPost && wp.editPost.PluginDocumentSettingPanel );

	if ( ! Panel || ! wp.plugins ) {
		return;
	}

	var FLAT = {};
	DATA.groups.forEach( function ( group ) {
		group.options.forEach( function ( o ) {
			FLAT[ o.value ] = o.label;
		} );
	} );

	/* ---------------------------------------------------------------- starters */

	function section( attrs, columns ) {
		return createBlock( 'bright-addons/section', attrs, columns.map( function ( col ) {
			return createBlock( 'bright-addons/column', col[ 0 ], col[ 1 ] );
		} ) );
	}

	function starterHeader() {
		return [
			section(
				{
					stretch: true,
					contentWidth: 'boxed',
					stackOn: 'none',
					vAlign: 'center',
					gap: { d: 24, t: 16, m: 12 },
					padding: { d: { top: 16, right: 24, bottom: 16, left: 24 }, t: { top: '', right: '', bottom: '', left: '' }, m: { top: 12, right: 16, bottom: 12, left: 16 } },
					bgType: 'color',
					bgColor: '#ffffff',
					shadow: 'sm',
				},
				[
					[ { width: { d: 25, t: 30, m: 50 }, vAlign: 'center' }, [ createBlock( 'bright-addons/site-logo', {} ) ] ],
					[ { width: { d: 50, t: 40, m: 50 }, vAlign: 'center' }, [ createBlock( 'bright-addons/nav-menu', { contentAlign: 'right', breakpoint: 'tablet', mobileStyle: 'offcanvas' } ) ] ],
					[ { width: { d: 25, t: 30, m: '' }, vAlign: 'center', hide: { d: false, t: false, m: true } }, [
						createBlock( 'core/buttons', { layout: { type: 'flex', justifyContent: 'right' } }, [ createBlock( 'core/button', { text: __( 'Get started', TD ) } ) ] ),
					] ],
				]
			),
		];
	}

	function starterFooter() {
		return [
			section(
				{
					stretch: true,
					contentWidth: 'boxed',
					stackOn: 'mobile',
					gap: { d: 48, t: 32, m: 28 },
					padding: { d: { top: 64, right: 24, bottom: 40, left: 24 }, t: { top: 48, right: '', bottom: 32, left: '' }, m: { top: 40, right: 16, bottom: 28, left: 16 } },
					bgType: 'color',
					bgColor: '#14122B',
					contentColor: '#ffffff',
				},
				[
					[ {}, [
						createBlock( 'bright-addons/site-logo', { titleColor: '#ffffff', taglineColor: '#C9C4F0' } ),
						createBlock( 'core/paragraph', { content: __( 'A short line about your business and what you do best.', TD ) } ),
					] ],
					[ {}, [
						createBlock( 'core/heading', { level: 4, content: __( 'Contact', TD ) } ),
						createBlock( 'bright-addons/contact-info', { iconColor: '#6F4EFB', labelColor: '#A9A4D6', valueColor: '#ffffff' } ),
					] ],
					[ {}, [
						createBlock( 'core/heading', { level: 4, content: __( 'Follow us', TD ) } ),
						createBlock( 'bright-addons/social-icons', {} ),
					] ],
				]
			),
			section(
				{
					stretch: true,
					contentWidth: 'boxed',
					padding: { d: { top: 20, right: 24, bottom: 20, left: 24 }, t: { top: '', right: '', bottom: '', left: '' }, m: { top: 16, right: 16, bottom: 16, left: 16 } },
					bgType: 'color',
					bgColor: '#0D0B20',
					contentColor: '#C9C4F0',
				},
				[ [ {}, [ createBlock( 'bright-addons/copyright', { textColor: '#C9C4F0', linkColor: '#ffffff', sepColor: '#6B6B85' } ) ] ] ]
			),
		];
	}

	function starterMega() {
		function list( title, links ) {
			return [
				createBlock( 'core/heading', { level: 6, content: title } ),
				createBlock( 'core/list', {}, links.map( function ( text ) {
					return createBlock( 'core/list-item', { content: '<a href="#">' + text + '</a>' } );
				} ) ),
			];
		}
		return [
			section(
				{
					stretch: false,
					contentWidth: 'full',
					stackOn: 'mobile',
					gap: { d: 32, t: 24, m: 16 },
					padding: { d: { top: 28, right: 32, bottom: 28, left: 32 }, t: { top: '', right: '', bottom: '', left: '' }, m: { top: 8, right: 0, bottom: 8, left: 0 } },
				},
				[
					[ {}, list( __( 'Services', TD ), [ __( 'Web design', TD ), __( 'Development', TD ), __( 'SEO', TD ), __( 'Maintenance', TD ) ] ) ],
					[ {}, list( __( 'Industries', TD ), [ __( 'Retail', TD ), __( 'Health', TD ), __( 'Education', TD ), __( 'Hospitality', TD ) ] ) ],
					[ {}, list( __( 'Company', TD ), [ __( 'About us', TD ), __( 'Our work', TD ), __( 'Careers', TD ), __( 'Contact', TD ) ] ) ],
					[ { width: { d: 34, t: '', m: '' }, bgType: 'color', bgColor: '#F6F5FF', radius: { d: 14, t: '', m: '' }, padding: { d: { top: 20, right: 20, bottom: 20, left: 20 }, t: { top: '', right: '', bottom: '', left: '' }, m: { top: '', right: '', bottom: '', left: '' } } }, [
						createBlock( 'bright-addons/info-box', { icon: 'rocket', title: __( 'Start a project', TD ), text: __( 'Tell us what you need and get a quote within a day.', TD ), linkText: __( 'Get a quote', TD ), linkUrl: '#', boxed: false } ),
					] ],
				]
			),
		];
	}

	/* ---------------------------------------------------------------- rule picker */

	function useLabels() {
		var state = useState( DATA.labels || {} );
		return [
			state[ 0 ],
			function ( token, label ) {
				var next = Object.assign( {}, state[ 0 ] );
				next[ token ] = label;
				state[ 1 ]( next );
			},
		];
	}

	function tokenLabel( token, labels ) {
		if ( FLAT[ token ] ) {
			return FLAT[ token ];
		}
		if ( labels[ token ] ) {
			return labels[ token ];
		}
		return token;
	}

	function Search( props ) {
		var q = useState( '' );
		var results = useState( [] );
		var busy = useState( false );
		var timer = useRef( null );

		useEffect( function () {
			var term = q[ 0 ].trim();
			window.clearTimeout( timer.current );
			if ( term.length < 2 ) {
				results[ 1 ]( [] );
				return;
			}
			timer.current = window.setTimeout( function () {
				busy[ 1 ]( true );
				apiFetch( {
					path: '/wp/v2/search?' + new window.URLSearchParams( { search: term, type: props.kind === 'term' ? 'term' : 'post', per_page: 12 } ).toString(),
				} ).then( function ( list ) {
					results[ 1 ]( ( list || [] ).filter( function ( item ) {
						return item.subtype !== POST_TYPE;
					} ) );
					busy[ 1 ]( false );
				} ).catch( function () {
					busy[ 1 ]( false );
				} );
			}, 300 );
		}, [ q[ 0 ] ] );

		return el(
			'div',
			{ className: 'babl-tb-search' },
			el( c.TextControl, {
				label: props.kind === 'term' ? __( 'Search categories, tags and terms', TD ) : __( 'Search posts, pages and custom post types', TD ),
				value: q[ 0 ],
				onChange: q[ 1 ],
				placeholder: __( 'Type at least 2 letters', TD ),
				__nextHasNoMarginBottom: true,
				__next40pxDefaultSize: true,
			} ),
			busy[ 0 ] ? el( c.Spinner ) : null,
			results[ 0 ].length ? el(
				'ul',
				{ className: 'babl-tb-results' },
				results[ 0 ].map( function ( item ) {
					var title = String( item.title || '' ).replace( /<[^>]*>/g, '' ) || '#' + item.id;
					return el(
						'li',
						{ key: item.id },
						el( c.Button, {
							variant: 'tertiary',
							onClick: function () {
								props.onPick( ( props.kind === 'term' ? 'term:' : 'post:' ) + item.id, title + ' (' + item.subtype + ')' );
								q[ 1 ]( '' );
							},
						}, title, el( 'span', { className: 'babl-tb-sub' }, item.subtype ) )
					);
				} )
			) : null
		);
	}

	function RuleList( props ) {
		var adding = useState( '' );
		var list = props.value || [];

		function add( token, label ) {
			if ( ! token || list.indexOf( token ) !== -1 ) {
				return;
			}
			if ( label ) {
				props.setLabel( token, label );
			}
			props.onChange( list.concat( [ token ] ) );
			adding[ 1 ]( '' );
		}

		return el(
			'div',
			{ className: 'babl-tb-rules' },
			el( 'p', { className: 'babl-tb-rules__title' }, props.title ),
			list.length
				? el(
					'ul',
					{ className: 'babl-tb-chips' },
					list.map( function ( token ) {
						return el(
							'li',
							{ key: token, className: 'babl-tb-chip' },
							el( 'span', null, tokenLabel( token, props.labels ) ),
							el( c.Button, {
								icon: 'no-alt',
								size: 'small',
								label: __( 'Remove', TD ),
								onClick: function () {
									props.onChange( list.filter( function ( t ) {
										return t !== token;
									} ) );
								},
							} )
						);
					} )
				)
				: el( 'p', { className: 'babl-tb-empty' }, props.empty ),
			el(
				'select',
				{
					className: 'components-select-control__input babl-tb-select',
					value: '',
					'aria-label': props.addLabel,
					onChange: function ( e ) {
						var v = e.target.value;
						if ( v === '__post' || v === '__term' ) {
							adding[ 1 ]( v === '__post' ? 'post' : 'term' );
						} else {
							add( v );
						}
					},
				},
				el( 'option', { value: '' }, props.addLabel ),
				DATA.groups.map( function ( group ) {
					return el(
						'optgroup',
						{ key: group.label, label: group.label },
						group.options.filter( function ( o ) {
							return ! ( props.noSite && o.value === 'site' );
						} ).map( function ( o ) {
							return el( 'option', { key: o.value, value: o.value, disabled: list.indexOf( o.value ) !== -1 }, o.label );
						} )
					);
				} ),
				el(
					'optgroup',
					{ label: __( 'Specific items', TD ) },
					el( 'option', { value: '__post' }, __( 'A specific post, page or custom post…', TD ) ),
					el( 'option', { value: '__term' }, __( 'A specific category, tag or term…', TD ) )
				)
			),
			adding[ 0 ] ? el(
				Fragment,
				null,
				el( Search, { kind: adding[ 0 ], onPick: add } ),
				el( c.Button, { variant: 'link', onClick: function () { adding[ 1 ]( '' ); } }, __( 'Cancel', TD ) )
			) : null
		);
	}

	/* ---------------------------------------------------------------- panel */

	function SettingsPanel() {
		var info = useSelect( function ( select ) {
			var editor = select( 'core/editor' );
			return {
				postType: editor.getCurrentPostType(),
				meta: editor.getEditedPostAttribute( 'meta' ) || {},
				isNew: editor.isEditedPostNew(),
				blockCount: select( 'core/block-editor' ).getBlockCount(),
			};
		}, [] );
		var editPost = useDispatch( 'core/editor' ).editPost;
		var blocks = useDispatch( 'core/block-editor' );
		var labels = useLabels();
		var meta = info.meta;
		var type = meta._babl_type || 'header';
		var rules = meta._babl_rules || { include: [], except: [] };
		var options = meta._babl_options || { sticky: 'none' };

		function setMeta( key, value ) {
			var patch = {};
			patch[ key ] = value;
			editPost( { meta: patch } );
		}

		// New template: preset the type from the "Add a header / footer" button and show it on the entire site.
		useEffect( function () {
			if ( info.postType !== POST_TYPE || ! info.isNew ) {
				return;
			}
			var patch = {};
			if ( DATA.presetType && DATA.presetType !== type ) {
				patch._babl_type = DATA.presetType;
			}
			if ( ( DATA.presetType || type ) !== 'mega' && ( ! rules.include || ! rules.include.length ) ) {
				patch._babl_rules = { include: [ 'site' ], except: rules.except || [] };
			}
			if ( Object.keys( patch ).length ) {
				editPost( { meta: patch } );
			}
		}, [ info.postType, info.isNew ] );

		// Open the panel on template screens: it is where the template is set up.
		useEffect( function () {
			if ( info.postType !== POST_TYPE ) {
				return;
			}
			var name = 'babl-theme-builder/babl-template-settings';
			var editor = wp.data.select( 'core/editor' );
			var actions = wp.data.dispatch( 'core/editor' );
			if ( editor.isEditorPanelOpened && actions.toggleEditorPanelOpened && ! editor.isEditorPanelOpened( name ) ) {
				actions.toggleEditorPanelOpened( name );
			}
		}, [ info.postType ] );

		if ( info.postType !== POST_TYPE ) {
			return null;
		}

		return el(
			Panel,
			{ name: 'babl-template-settings', title: __( 'Header & Footer settings', TD ), className: 'babl-tb-panel' },
			el( c.RadioControl, {
				label: __( 'This template is a', TD ),
				selected: type,
				options: [ { value: 'header', label: __( 'Header', TD ) }, { value: 'footer', label: __( 'Footer', TD ) }, { value: 'mega', label: __( 'Mega menu', TD ) } ],
				onChange: function ( v ) {
					setMeta( '_babl_type', v );
				},
			} ),
			type === 'mega' ? el( 'p', { className: 'babl-tb-help' }, __( 'A mega menu opens from a menu item. Design it here, publish it, then go to Appearance › Menus, open a top-level item and pick this mega menu under "Mega menu". Show the menu with the Bright Addons Nav Menu block.', TD ) ) : null,
			type !== 'mega' ? el( RuleList, {
				title: __( 'Show on', TD ),
				empty: __( 'Not shown anywhere yet.', TD ),
				addLabel: __( '+ Add a place to show it', TD ),
				value: rules.include,
				labels: labels[ 0 ],
				setLabel: labels[ 1 ],
				onChange: function ( list ) {
					setMeta( '_babl_rules', { include: list, except: rules.except || [] } );
				},
			} ) : null,
			type !== 'mega' ? el( RuleList, {
				title: __( 'But not on', TD ),
				empty: __( 'No exceptions.', TD ),
				addLabel: __( '+ Add an exception', TD ),
				noSite: true,
				value: rules.except,
				labels: labels[ 0 ],
				setLabel: labels[ 1 ],
				onChange: function ( list ) {
					setMeta( '_babl_rules', { include: rules.include || [], except: list } );
				},
			} ) : null,
			type === 'header' ? el( c.SelectControl, {
				label: __( 'While scrolling', TD ),
				value: options.sticky || 'none',
				options: DATA.sticky,
				onChange: function ( v ) {
					setMeta( '_babl_options', { sticky: v } );
				},
				__nextHasNoMarginBottom: true,
				__next40pxDefaultSize: true,
			} ) : null,
			type !== 'mega' ? el( 'p', { className: 'babl-tb-help' }, __( 'When several headers (or footers) fit a page, the most specific one is used: a single page or term first, then the front page, then a post type, archive or taxonomy, then the entire site.', TD ) ) : null,
			! info.blockCount ? el(
				'div',
				{ className: 'babl-tb-starter' },
				el( c.Button, {
					variant: 'secondary',
					onClick: function () {
						blocks.resetBlocks( type === 'footer' ? starterFooter() : ( type === 'mega' ? starterMega() : starterHeader() ) );
					},
				}, type === 'footer' ? __( 'Start with a ready-made footer', TD ) : ( type === 'mega' ? __( 'Start with a ready-made mega menu', TD ) : __( 'Start with a ready-made header', TD ) ) )
			) : null
		);
	}

	wp.plugins.registerPlugin( 'babl-theme-builder', { render: SettingsPanel, icon: null } );
}( window.wp ) );
