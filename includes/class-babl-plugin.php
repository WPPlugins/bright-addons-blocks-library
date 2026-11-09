<?php
/**
 * Registers assets, the block category and all blocks.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Main plugin class.
 */
final class BABL_Plugin {

	/**
	 * Option that stores the blocks the site owner switched off.
	 */
	const OPTION_DISABLED = 'babl_disabled_blocks';

	/**
	 * Instance.
	 *
	 * @var BABL_Plugin|null
	 */
	private static $instance = null;

	/**
	 * Get the instance.
	 *
	 * @return BABL_Plugin
	 */
	public static function instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Hooks.
	 */
	private function __construct() {
		add_action( 'init', array( $this, 'register_assets' ), 5 );
		add_action( 'init', array( $this, 'register_blocks' ) );
		add_filter( 'block_categories_all', array( $this, 'register_category' ), 10, 1 );
		add_action( 'enqueue_block_editor_assets', array( $this, 'editor_sources' ) );
	}

	/**
	 * Whether a block's required plugin (for example a form plugin) is active.
	 * Blocks that need another plugin hook into the `babl_block_available` filter.
	 *
	 * @param string $slug Block slug.
	 * @return bool
	 */
	public static function block_available( $slug ) {
		return (bool) apply_filters( 'babl_block_available', true, $slug );
	}

	/**
	 * Lists the sidebar needs at edit time only (post types, forms and so on).
	 * Blocks add their lists through the `babl_editor_sources` filter.
	 *
	 * @return void
	 */
	public function editor_sources() {
		// The visual editor used by rich text fields (the classic editor, TinyMCE).
		if ( function_exists( 'wp_enqueue_editor' ) ) {
			wp_enqueue_editor();
		}
		$sources = apply_filters( 'babl_editor_sources', array() );
		if ( empty( $sources ) || ! is_array( $sources ) ) {
			return;
		}
		wp_add_inline_script(
			'babl-editor',
			'window.bablEditorData = window.bablEditorData || {}; window.bablEditorData.sources = ' . wp_json_encode( $sources ) . ';',
			'before'
		);
	}

	/**
	 * Activation: make sure the settings option exists.
	 *
	 * @return void
	 */
	public static function activate() {
		if ( false === get_option( self::OPTION_DISABLED ) ) {
			add_option( self::OPTION_DISABLED, array() );
		}
	}

	/**
	 * Every block this plugin registers: its own blocks plus blocks from other
	 * plugins that use the same editor (Bright Addons Pro adds its folder through
	 * the `babl_block_folders` filter). Keys are used on the settings page.
	 *
	 * @return array[] key => array( 'path' => folder, 'pro' => bool )
	 */
	public static function blocks() {
		$blocks = array();
		foreach ( (array) glob( BABL_PATH . 'blocks/*/block.json' ) as $file ) {
			$blocks[ basename( dirname( $file ) ) ] = array(
				'path' => dirname( $file ),
				'pro'  => false,
			);
		}
		ksort( $blocks );
		/**
		 * Extra block folders: a list of array( 'dir' => absolute path of a folder that
		 * holds one sub-folder per block, 'prefix' => settings key prefix ).
		 */
		$folders = apply_filters( 'babl_block_folders', array() );
		foreach ( is_array( $folders ) ? $folders : array() as $folder ) {
			if ( empty( $folder['dir'] ) || ! is_dir( $folder['dir'] ) ) {
				continue;
			}
			$prefix = isset( $folder['prefix'] ) ? sanitize_key( $folder['prefix'] ) : 'pro-';
			$extra  = array();
			foreach ( (array) glob( trailingslashit( $folder['dir'] ) . '*/block.json' ) as $file ) {
				$extra[ $prefix . basename( dirname( $file ) ) ] = array(
					'path' => dirname( $file ),
					'pro'  => true,
				);
			}
			ksort( $extra );
			$blocks = array_merge( $blocks, $extra );
		}
		return $blocks;
	}

	/**
	 * Settings keys of every block (see blocks()).
	 *
	 * @return string[]
	 */
	public static function block_slugs() {
		return array_keys( self::blocks() );
	}

	/**
	 * Blocks switched off on the settings page.
	 *
	 * @return string[]
	 */
	public static function disabled_blocks() {
		$disabled = get_option( self::OPTION_DISABLED, array() );
		$disabled = is_array( $disabled ) ? array_map( 'sanitize_key', $disabled ) : array();
		// Column only lives inside Section, so it follows Section's switch.
		if ( in_array( 'section', $disabled, true ) && ! in_array( 'column', $disabled, true ) ) {
			$disabled[] = 'column';
		}
		return $disabled;
	}

	/**
	 * Shared scripts and styles used by block.json files.
	 *
	 * @return void
	 */
	public function register_assets() {
		wp_register_style( 'babl-common', BABL_URL . 'assets/css/common.css', array(), BABL_VERSION );
		wp_register_style( 'babl-editor', BABL_URL . 'assets/css/editor.css', array(), BABL_VERSION );

		wp_register_script( 'babl-blocks-config', BABL_URL . 'assets/js/blocks-config.js', array( 'wp-i18n' ), BABL_VERSION, true );
		wp_register_script(
			'babl-editor',
			BABL_URL . 'assets/js/editor.js',
			// Plugins that add blocks put their own settings script in front of the editor.
			array_merge(
				array( 'babl-blocks-config' ),
				(array) apply_filters( 'babl_editor_script_deps', array() ),
				array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render', 'wp-i18n', 'wp-data', 'wp-core-data' )
			),
			BABL_VERSION,
			true
		);

		$blocks   = array();
		$disabled = self::disabled_blocks();
		foreach ( self::blocks() as $slug => $block ) {
			if ( in_array( $slug, $disabled, true ) ) {
				continue;
			}
			$meta = wp_json_file_decode( $block['path'] . '/block.json', array( 'associative' => true ) );
			if ( is_array( $meta ) && isset( $meta['name'] ) ) {
				$blocks[ $meta['name'] ] = isset( $meta['icon'] ) ? $meta['icon'] : 'block-default';
			}
		}

		$icons = array();
		foreach ( array_keys( babl_icons() ) as $name ) {
			$icons[ $name ] = babl_icon( $name );
		}
		wp_add_inline_script(
			'babl-editor',
			'window.bablEditorData = ' . wp_json_encode(
				array(
					'blocks'  => $blocks,
					'icons'   => $icons,
					'palette' => array(
						array( 'name' => __( 'Violet', 'bright-addons-blocks-library' ), 'color' => '#6F4EFB' ),
						array( 'name' => __( 'Pink', 'bright-addons-blocks-library' ), 'color' => '#F54D94' ),
						array( 'name' => __( 'Gold', 'bright-addons-blocks-library' ), 'color' => '#FFD66B' ),
						array( 'name' => __( 'Ink', 'bright-addons-blocks-library' ), 'color' => '#14122B' ),
						array( 'name' => __( 'Slate', 'bright-addons-blocks-library' ), 'color' => '#4A4A68' ),
						array( 'name' => __( 'Soft', 'bright-addons-blocks-library' ), 'color' => '#F6F5FF' ),
						array( 'name' => __( 'White', 'bright-addons-blocks-library' ), 'color' => '#FFFFFF' ),
					),
				)
			) . ';',
			'before'
		);
		wp_set_script_translations( 'babl-blocks-config', 'bright-addons-blocks-library', BABL_PATH . 'languages' );
		wp_set_script_translations( 'babl-editor', 'bright-addons-blocks-library', BABL_PATH . 'languages' );
	}

	/**
	 * Register every block that is not switched off.
	 *
	 * @return void
	 */
	public function register_blocks() {
		$disabled = self::disabled_blocks();
		foreach ( self::blocks() as $slug => $block ) {
			if ( in_array( $slug, $disabled, true ) ) {
				continue;
			}
			$args = array();
			if ( ! self::block_available( $slug ) ) {
				// Keep rendering saved blocks, but hide the block from the inserter.
				$args['supports'] = array( 'inserter' => false );
			}
			$path = $block['path'];
			if ( $args ) {
				$meta             = wp_json_file_decode( $path . '/block.json', array( 'associative' => true ) );
				$args['supports'] = array_merge( isset( $meta['supports'] ) ? (array) $meta['supports'] : array(), $args['supports'] );
			}
			register_block_type( $path, $args );
		}
	}

	/**
	 * "Bright Addons" category at the top of the inserter.
	 *
	 * @param array $categories Categories.
	 * @return array
	 */
	public function register_category( $categories ) {
		foreach ( $categories as $category ) {
			if ( isset( $category['slug'] ) && 'bright-addons' === $category['slug'] ) {
				return $categories;
			}
		}
		array_unshift(
			$categories,
			array(
				'slug'  => 'bright-addons',
				'title' => __( 'Bright Addons', 'bright-addons-blocks-library' ),
				'icon'  => null,
			)
		);
		return $categories;
	}
}
