<?php
/**
 * Header and Footer Builder: design a site header or footer with blocks and
 * choose where it shows – the entire site, the front page, all posts, pages
 * or custom post types, archives, taxonomies, or single posts and terms.
 *
 * Works with block themes (the theme's header / footer template part is
 * replaced) and classic themes (the theme's header.php / footer.php is
 * replaced by a minimal page opening / closing around the template).
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Theme builder.
 */
final class BABL_Theme_Builder {

	const POST_TYPE    = 'babl_template';
	const META_TYPE    = '_babl_type';
	const META_RULES   = '_babl_rules';
	const META_OPTIONS = '_babl_options';

	/**
	 * Template picked per type for this request.
	 *
	 * @var array
	 */
	private static $picked = array();

	/**
	 * Types already printed on this page.
	 *
	 * @var array
	 */
	private static $printed = array();

	/**
	 * Rendered template HTML, rendered early so block styles load in <head>.
	 *
	 * @var array
	 */
	private static $html = array();

	/**
	 * Template types.
	 *
	 * @return array
	 */
	public static function types() {
		return array(
			'header' => __( 'Header', 'bright-addons-blocks-library' ),
			'footer' => __( 'Footer', 'bright-addons-blocks-library' ),
			'mega'   => __( 'Mega menu', 'bright-addons-blocks-library' ),
		);
	}

	/**
	 * Header scroll behaviours.
	 *
	 * @return array
	 */
	public static function sticky_modes() {
		return array(
			'none'   => __( 'Scrolls away with the page', 'bright-addons-blocks-library' ),
			'sticky' => __( 'Always stays at the top', 'bright-addons-blocks-library' ),
			'smart'  => __( 'Hides when scrolling down, shows when scrolling up', 'bright-addons-blocks-library' ),
		);
	}

	/**
	 * Hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_action( 'init', array( __CLASS__, 'register' ) );
		add_action( 'enqueue_block_editor_assets', array( __CLASS__, 'editor_assets' ) );
		add_action( 'template_redirect', array( __CLASS__, 'protect_templates' ) );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'assets' ), 1 );
		add_action( 'get_header', array( __CLASS__, 'override_header' ), 0 );
		add_action( 'get_footer', array( __CLASS__, 'override_footer' ), 0 );
		add_filter( 'render_block', array( __CLASS__, 'block_theme_parts' ), 10, 2 );
		add_filter( 'template_include', array( __CLASS__, 'template_include' ), 60 );
		add_filter( 'body_class', array( __CLASS__, 'body_class' ) );
		if ( is_admin() ) {
			add_filter( 'manage_' . self::POST_TYPE . '_posts_columns', array( __CLASS__, 'columns' ) );
			add_action( 'manage_' . self::POST_TYPE . '_posts_custom_column', array( __CLASS__, 'column_content' ), 10, 2 );
			add_action( 'admin_notices', array( __CLASS__, 'list_notice' ) );
		}
	}

	/* ---------------------------------------------------------------- setup */

	/**
	 * Post type and meta.
	 *
	 * @return void
	 */
	public static function register() {
		register_post_type(
			self::POST_TYPE,
			array(
				'labels'              => array(
					'name'          => __( 'Headers & Footers', 'bright-addons-blocks-library' ),
					'singular_name' => __( 'Header or Footer', 'bright-addons-blocks-library' ),
					'menu_name'     => __( 'Header & Footer', 'bright-addons-blocks-library' ),
					'all_items'     => __( 'Header & Footer', 'bright-addons-blocks-library' ),
					'add_new'       => __( 'Add new', 'bright-addons-blocks-library' ),
					'add_new_item'  => __( 'Add a header or footer', 'bright-addons-blocks-library' ),
					'edit_item'     => __( 'Edit header or footer', 'bright-addons-blocks-library' ),
					'new_item'      => __( 'New header or footer', 'bright-addons-blocks-library' ),
					'view_item'     => __( 'Preview', 'bright-addons-blocks-library' ),
					'search_items'  => __( 'Search headers and footers', 'bright-addons-blocks-library' ),
					'not_found'     => __( 'No headers or footers yet.', 'bright-addons-blocks-library' ),
				),
				'public'              => false,
				'publicly_queryable'  => true,
				'exclude_from_search' => true,
				'show_ui'             => true,
				'show_in_menu'        => BABL_Admin::PAGE,
				'show_in_nav_menus'   => false,
				'show_in_admin_bar'   => false,
				'show_in_rest'        => true,
				'rewrite'             => false,
				'query_var'           => true,
				'has_archive'         => false,
				'hierarchical'        => false,
				'capability_type'     => 'page',
				'map_meta_cap'        => true,
				'supports'            => array( 'title', 'editor', 'revisions', 'custom-fields' ),
			)
		);

		$auth = static function ( $allowed, $meta_key, $post_id ) {
			return current_user_can( 'edit_post', $post_id );
		};
		register_post_meta(
			self::POST_TYPE,
			self::META_TYPE,
			array(
				'type'              => 'string',
				'single'            => true,
				'default'           => 'header',
				'show_in_rest'      => true,
				'sanitize_callback' => array( __CLASS__, 'sanitize_type' ),
				'auth_callback'     => $auth,
			)
		);
		register_post_meta(
			self::POST_TYPE,
			self::META_RULES,
			array(
				'type'              => 'object',
				'single'            => true,
				'default'           => array(
					'include' => array(),
					'except' => array(),
				),
				'show_in_rest'      => array(
					'schema' => array(
						'type'       => 'object',
						'properties' => array(
							'include' => array(
								'type'  => 'array',
								'items' => array( 'type' => 'string' ),
							),
							'except' => array(
								'type'  => 'array',
								'items' => array( 'type' => 'string' ),
							),
						),
					),
				),
				'sanitize_callback' => array( __CLASS__, 'sanitize_rules' ),
				'auth_callback'     => $auth,
			)
		);
		register_post_meta(
			self::POST_TYPE,
			self::META_OPTIONS,
			array(
				'type'              => 'object',
				'single'            => true,
				'default'           => array( 'sticky' => 'none' ),
				'show_in_rest'      => array(
					'schema' => array(
						'type'       => 'object',
						'properties' => array(
							'sticky' => array( 'type' => 'string' ),
						),
					),
				),
				'sanitize_callback' => array( __CLASS__, 'sanitize_options' ),
				'auth_callback'     => $auth,
			)
		);

		wp_register_style( 'babl-theme-builder', BABL_URL . 'assets/css/theme-builder.css', array(), BABL_VERSION );
		wp_register_script( 'babl-theme-builder', BABL_URL . 'assets/js/theme-builder.js', array(), BABL_VERSION, true );
	}

	/**
	 * Type value.
	 *
	 * @param mixed $value Value.
	 * @return string
	 */
	public static function sanitize_type( $value ) {
		return is_string( $value ) && isset( self::types()[ $value ] ) ? $value : 'header';
	}

	/**
	 * Whether a rule token is valid. Tokens: site, front, blog, search, 404,
	 * author, date, single:{post type}, archive:{post type}, tax:{taxonomy},
	 * post:{id}, term:{id}.
	 *
	 * @param string $token Token.
	 * @return bool
	 */
	public static function valid_token( $token ) {
		if ( ! is_string( $token ) ) {
			return false;
		}
		if ( in_array( $token, array( 'site', 'front', 'blog', 'search', '404', 'author', 'date' ), true ) ) {
			return true;
		}
		return (bool) preg_match( '/^(single|archive):[a-z0-9_-]{1,40}$|^tax:[a-z0-9_-]{1,40}$|^(post|term):[1-9][0-9]{0,18}$/', $token );
	}

	/**
	 * Rules value.
	 *
	 * @param mixed $value Value.
	 * @return array
	 */
	public static function sanitize_rules( $value ) {
		$out = array(
			'include' => array(),
			'except' => array(),
		);
		if ( ! is_array( $value ) ) {
			return $out;
		}
		foreach ( array( 'include', 'except' ) as $key ) {
			if ( isset( $value[ $key ] ) && is_array( $value[ $key ] ) ) {
				$out[ $key ] = array_slice( array_values( array_unique( array_filter( $value[ $key ], array( __CLASS__, 'valid_token' ) ) ) ), 0, 200 );
			}
		}
		return $out;
	}

	/**
	 * Options value.
	 *
	 * @param mixed $value Value.
	 * @return array
	 */
	public static function sanitize_options( $value ) {
		$sticky = is_array( $value ) && isset( $value['sticky'] ) ? $value['sticky'] : 'none';
		return array( 'sticky' => isset( self::sticky_modes()[ $sticky ] ) ? $sticky : 'none' );
	}

	/**
	 * Saved rules.
	 *
	 * @param int $id Template.
	 * @return array
	 */
	public static function get_rules( $id ) {
		return self::sanitize_rules( get_post_meta( $id, self::META_RULES, true ) );
	}

	/**
	 * Saved options.
	 *
	 * @param int $id Template.
	 * @return array
	 */
	public static function get_options( $id ) {
		return self::sanitize_options( get_post_meta( $id, self::META_OPTIONS, true ) );
	}

	/* ---------------------------------------------------------------- rules */

	/**
	 * Choices for the display rule picker, grouped.
	 *
	 * @return array List of groups: { label, options: [ { value, label } ] }.
	 */
	public static function rule_groups() {
		$general = array(
			array( 'site', __( 'Entire site', 'bright-addons-blocks-library' ) ),
			array( 'front', __( 'Front page', 'bright-addons-blocks-library' ) ),
			array( 'blog', __( 'Blog page (latest posts)', 'bright-addons-blocks-library' ) ),
			array( 'search', __( 'Search results', 'bright-addons-blocks-library' ) ),
			array( '404', __( 'Page not found (404)', 'bright-addons-blocks-library' ) ),
			array( 'author', __( 'Author archives', 'bright-addons-blocks-library' ) ),
			array( 'date', __( 'Date archives', 'bright-addons-blocks-library' ) ),
		);
		$groups  = array(
			array(
				'label'   => __( 'General', 'bright-addons-blocks-library' ),
				'options' => $general,
			),
		);

		$singles  = array();
		$archives = array();
		foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $pt ) {
			if ( in_array( $pt->name, array( 'attachment', self::POST_TYPE ), true ) ) {
				continue;
			}
			/* translators: %s: post type name, for example "Posts" or "Products". */
			$singles[] = array( 'single:' . $pt->name, sprintf( __( 'All %s', 'bright-addons-blocks-library' ), $pt->labels->name ) );
			if ( 'post' === $pt->name || $pt->has_archive ) {
				/* translators: %s: post type name. */
				$archives[] = array( 'archive:' . $pt->name, sprintf( __( '%s archive', 'bright-addons-blocks-library' ), $pt->labels->name ) );
			}
		}
		$groups[] = array(
			'label'   => __( 'Posts, pages and custom post types', 'bright-addons-blocks-library' ),
			'options' => $singles,
		);

		$taxes = array();
		foreach ( get_taxonomies( array( 'public' => true ), 'objects' ) as $tax ) {
			if ( 'post_format' === $tax->name ) {
				continue;
			}
			/* translators: %s: taxonomy name, for example "Categories". */
			$taxes[] = array( 'tax:' . $tax->name, sprintf( __( 'All %s archives', 'bright-addons-blocks-library' ), $tax->labels->name ) );
		}
		$groups[] = array(
			'label'   => __( 'Archives and taxonomies', 'bright-addons-blocks-library' ),
			'options' => array_merge( $archives, $taxes ),
		);

		foreach ( $groups as &$group ) {
			$group['options'] = array_map(
				static function ( $pair ) {
					return array(
						'value' => $pair[0],
						'label' => $pair[1],
					);
				},
				$group['options']
			);
		}
		return $groups;
	}

	/**
	 * Readable name of a rule token.
	 *
	 * @param string $token Token.
	 * @return string
	 */
	public static function token_label( $token ) {
		static $flat = null;
		if ( null === $flat ) {
			$flat = array();
			foreach ( self::rule_groups() as $group ) {
				foreach ( $group['options'] as $option ) {
					$flat[ $option['value'] ] = $option['label'];
				}
			}
		}
		if ( isset( $flat[ $token ] ) ) {
			return $flat[ $token ];
		}
		if ( 0 === strpos( $token, 'post:' ) ) {
			$post = get_post( (int) substr( $token, 5 ) );
			if ( $post ) {
				$type = get_post_type_object( $post->post_type );
				return ( $type ? $type->labels->singular_name . ': ' : '' ) . ( '' !== $post->post_title ? $post->post_title : '#' . $post->ID );
			}
		}
		if ( 0 === strpos( $token, 'term:' ) ) {
			$term = get_term( (int) substr( $token, 5 ) );
			if ( $term && ! is_wp_error( $term ) ) {
				$tax = get_taxonomy( $term->taxonomy );
				return ( $tax ? $tax->labels->singular_name . ': ' : '' ) . $term->name;
			}
		}
		return $token;
	}

	/**
	 * How well one rule fits the current request (0 = not at all).
	 * More specific rules weigh more.
	 *
	 * @param string $token Token.
	 * @return int
	 */
	public static function rule_weight( $token ) {
		$singular = is_singular() && ! is_singular( self::POST_TYPE );
		switch ( $token ) {
			case 'site':
				return 10;
			case 'front':
				return is_front_page() ? 80 : 0;
			case 'blog':
				return is_home() ? 70 : 0;
			case 'search':
				return is_search() ? 70 : 0;
			case '404':
				return is_404() ? 70 : 0;
			case 'author':
				return is_author() ? 40 : 0;
			case 'date':
				return is_date() ? 40 : 0;
		}
		list( $kind, $value ) = array_pad( explode( ':', $token, 2 ), 2, '' );
		switch ( $kind ) {
			case 'single':
				return $singular && is_singular( $value ) ? 50 : 0;
			case 'archive':
				if ( 'post' === $value ) {
					return ( is_home() || is_category() || is_tag() || is_date() || is_author() ) ? 30 : 0;
				}
				return is_post_type_archive( $value ) ? 50 : 0;
			case 'tax':
				if ( 'category' === $value ) {
					return is_category() ? 50 : 0;
				}
				if ( 'post_tag' === $value ) {
					return is_tag() ? 50 : 0;
				}
				return is_tax( $value ) ? 50 : 0;
			case 'post':
				return $singular && (int) get_queried_object_id() === (int) $value ? 100 : 0;
			case 'term':
				$object = get_queried_object();
				return ( is_category() || is_tag() || is_tax() ) && $object instanceof WP_Term && (int) $object->term_id === (int) $value ? 90 : 0;
		}
		return 0;
	}

	/**
	 * Score of a template for this request; 0 when it does not apply.
	 *
	 * @param int $id Template.
	 * @return int
	 */
	public static function match_score( $id ) {
		$rules = self::get_rules( $id );
		foreach ( $rules['except'] as $token ) {
			if ( self::rule_weight( $token ) > 0 ) {
				return 0;
			}
		}
		$best = 0;
		foreach ( $rules['include'] as $token ) {
			$best = max( $best, self::rule_weight( $token ) );
		}
		return $best;
	}

	/**
	 * Published templates of a type.
	 *
	 * @param string $type Type.
	 * @return int[]
	 */
	public static function templates_of( $type ) {
		return array_map(
			'intval',
			get_posts(
				array(
					'post_type'        => self::POST_TYPE,
					'post_status'      => 'publish',
					'posts_per_page'   => 100,
					'fields'           => 'ids',
					'orderby'          => 'modified',
					'order'            => 'DESC',
					'no_found_rows'    => true,
					'meta_query'       => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query -- small list of templates.
						array(
							'key'   => self::META_TYPE,
							'value' => $type,
						),
					),
				)
			)
		);
	}

	/**
	 * The template of a type for this request, or 0.
	 *
	 * @param string $type header|footer.
	 * @return int
	 */
	public static function template_for( $type ) {
		if ( array_key_exists( $type, self::$picked ) ) {
			return self::$picked[ $type ];
		}
		self::$picked[ $type ] = 0;
		if ( is_admin() || ! in_array( $type, array( 'header', 'footer' ), true ) || is_singular( self::POST_TYPE ) ) {
			return 0;
		}
		// Bright Addons for Elementor has its own Header and Footer Builder: when it
		// already shows a template here, ours steps aside so a page never gets two.
		if ( class_exists( '\BrightAddons\Theme_Builder' ) && method_exists( '\BrightAddons\Theme_Builder', 'template_for' ) && \BrightAddons\Theme_Builder::template_for( $type ) ) {
			return 0;
		}
		$best  = 0;
		$score = 0;
		foreach ( self::templates_of( $type ) as $id ) {
			$s = self::match_score( $id );
			if ( $s > $score ) {
				$score = $s;
				$best  = $id;
			}
		}
		/**
		 * Header or footer template used for this request (0 for the theme's own).
		 *
		 * @param int    $best Template ID.
		 * @param string $type header|footer.
		 */
		self::$picked[ $type ] = (int) apply_filters( 'babl_theme_template', $best, $type );
		return self::$picked[ $type ];
	}

	/* ---------------------------------------------------------------- output */

	/**
	 * Rendered blocks of a template, guarded against loops.
	 *
	 * @param int $id Template.
	 * @return string
	 */
	public static function content( $id ) {
		static $running = array();
		if ( isset( self::$html[ $id ] ) ) {
			return self::$html[ $id ];
		}
		$post = get_post( $id );
		if ( ! $post || isset( $running[ $id ] ) ) {
			return '';
		}
		$running[ $id ]    = true;
		self::$html[ $id ] = do_shortcode( do_blocks( $post->post_content ) );
		unset( $running[ $id ] );
		return self::$html[ $id ];
	}

	/**
	 * Header / footer markup with its wrapper.
	 *
	 * @param string $type header|footer.
	 * @param int    $id   Template.
	 * @return string
	 */
	public static function location_html( $type, $id ) {
		$content = self::content( $id );
		if ( 'header' === $type ) {
			$sticky  = self::get_options( $id )['sticky'];
			$classes = 'babl-hf babl-hf--header' . ( 'none' !== $sticky ? ' is-sticky babl-hf--' . $sticky : '' );
			return '<header id="babl-site-header" class="' . esc_attr( $classes ) . '" data-babl-sticky="' . esc_attr( $sticky ) . '">' . $content . '</header>';
		}
		return '<footer id="babl-site-footer" class="babl-hf babl-hf--footer">' . $content . '</footer>';
	}

	/**
	 * Print a header or footer once per page.
	 *
	 * @param string $type header|footer.
	 * @return bool
	 */
	public static function print_location( $type ) {
		if ( isset( self::$printed[ $type ] ) ) {
			return true;
		}
		$id = self::template_for( $type );
		if ( ! $id ) {
			return false;
		}
		self::$printed[ $type ] = true;
		echo self::location_html( $type, $id ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- rendered blocks in our own escaped wrapper.
		return true;
	}

	/**
	 * Theme files for get_header( $name ) / get_footer( $name ).
	 *
	 * @param string      $base header|footer.
	 * @param string|null $name Name.
	 * @return array
	 */
	private static function theme_files( $base, $name ) {
		$files = array();
		if ( is_string( $name ) && '' !== $name ) {
			$files[] = $base . '-' . $name . '.php';
		}
		$files[] = $base . '.php';
		return $files;
	}

	/**
	 * Classic themes: our page opening and header in place of header.php.
	 * The theme file is then loaded into a discarded buffer, so WordPress
	 * does not load it again.
	 *
	 * @param string|null $name Header name.
	 * @return void
	 */
	public static function override_header( $name = null ) {
		if ( wp_is_block_theme() || isset( self::$printed['header'] ) || ! self::template_for( 'header' ) ) {
			return;
		}
		require BABL_PATH . 'templates/theme-header.php';
		remove_all_actions( 'wp_head' );
		ob_start();
		locate_template( self::theme_files( 'header', $name ), true );
		ob_end_clean();
	}

	/**
	 * Classic themes: our footer and page closing in place of footer.php.
	 *
	 * @param string|null $name Footer name.
	 * @return void
	 */
	public static function override_footer( $name = null ) {
		if ( wp_is_block_theme() || isset( self::$printed['footer'] ) || ! self::template_for( 'footer' ) ) {
			return;
		}
		require BABL_PATH . 'templates/theme-footer.php';
		remove_all_actions( 'wp_footer' );
		ob_start();
		locate_template( self::theme_files( 'footer', $name ), true );
		ob_end_clean();
	}

	/**
	 * Block themes: the header and footer template parts are replaced.
	 *
	 * @param string $html  Block output.
	 * @param array  $block Block.
	 * @return string
	 */
	public static function block_theme_parts( $html, $block ) {
		if ( is_admin() || ! is_array( $block ) || ! isset( $block['blockName'] ) || 'core/template-part' !== $block['blockName'] ) {
			return $html;
		}
		$attrs = isset( $block['attrs'] ) && is_array( $block['attrs'] ) ? $block['attrs'] : array();
		$area  = '';
		if ( isset( $attrs['tagName'] ) && in_array( $attrs['tagName'], array( 'header', 'footer' ), true ) ) {
			$area = $attrs['tagName'];
		} elseif ( isset( $attrs['area'] ) && in_array( $attrs['area'], array( 'header', 'footer' ), true ) ) {
			$area = $attrs['area'];
		} elseif ( isset( $attrs['slug'] ) && is_string( $attrs['slug'] ) ) {
			foreach ( array( 'header', 'footer' ) as $candidate ) {
				if ( $candidate === $attrs['slug'] || 0 === strpos( $attrs['slug'], $candidate . '-' ) ) {
					$area = $candidate;
				}
			}
		}
		if ( '' === $area || isset( self::$printed[ $area ] ) ) {
			return $html;
		}
		$id = self::template_for( $area );
		if ( ! $id ) {
			return $html;
		}
		self::$printed[ $area ] = true;
		return self::location_html( $area, $id );
	}

	/**
	 * Templates are previewed on a blank page.
	 *
	 * @param string $template Template file.
	 * @return string
	 */
	public static function template_include( $template ) {
		if ( is_admin() || ! is_singular( self::POST_TYPE ) ) {
			return $template;
		}
		return BABL_PATH . 'templates/theme-canvas.php';
	}

	/**
	 * Only people who can edit a template can preview it.
	 *
	 * @return void
	 */
	public static function protect_templates() {
		if ( ! is_singular( self::POST_TYPE ) ) {
			return;
		}
		if ( ! current_user_can( 'edit_post', (int) get_queried_object_id() ) ) {
			global $wp_query;
			$wp_query->set_404();
			status_header( 404 );
			nocache_headers();
		}
	}

	/**
	 * Body classes.
	 *
	 * @param array $classes Classes.
	 * @return array
	 */
	public static function body_class( $classes ) {
		if ( self::template_for( 'header' ) ) {
			$classes[] = 'babl-has-header';
		}
		if ( self::template_for( 'footer' ) ) {
			$classes[] = 'babl-has-footer';
		}
		if ( is_singular( self::POST_TYPE ) ) {
			$classes[] = 'babl-template-canvas';
		}
		return $classes;
	}

	/**
	 * Styles and script. The templates are rendered here, before <head> is
	 * printed, so the styles of the blocks inside them load in <head>.
	 *
	 * @return void
	 */
	public static function assets() {
		$header = self::template_for( 'header' );
		$footer = self::template_for( 'footer' );
		if ( ! $header && ! $footer && ! is_singular( self::POST_TYPE ) ) {
			return;
		}
		wp_enqueue_style( 'babl-theme-builder' );
		$preview = is_singular( self::POST_TYPE ) ? (int) get_queried_object_id() : 0;
		foreach ( array( $header, $footer, $preview ) as $id ) {
			if ( $id ) {
				self::content( $id );
			}
		}
		if ( $header && 'none' !== self::get_options( $header )['sticky'] ) {
			wp_enqueue_script( 'babl-theme-builder' );
		}
	}

	/* ---------------------------------------------------------------- editor */

	/**
	 * Settings panel in the block editor (template screens only).
	 *
	 * @return void
	 */
	public static function editor_assets() {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( ! $screen || self::POST_TYPE !== $screen->post_type ) {
			return;
		}
		wp_enqueue_script(
			'babl-theme-builder-editor',
			BABL_URL . 'assets/js/theme-builder-editor.js',
			array( 'wp-plugins', 'wp-element', 'wp-components', 'wp-data', 'wp-i18n', 'wp-api-fetch', 'wp-blocks', 'wp-editor', 'wp-core-data' ),
			BABL_VERSION,
			true
		);
		wp_set_script_translations( 'babl-theme-builder-editor', 'bright-addons-blocks-library', BABL_PATH . 'languages' );
		wp_enqueue_style( 'babl-theme-builder-editor', BABL_URL . 'assets/css/theme-builder-editor.css', array(), BABL_VERSION );

		$labels = array();
		$post   = get_post();
		if ( $post && self::POST_TYPE === $post->post_type ) {
			$rules = self::get_rules( $post->ID );
			foreach ( array_merge( $rules['include'], $rules['except'] ) as $token ) {
				$labels[ $token ] = self::token_label( $token );
			}
		}
		$type = '';
		if ( isset( $_GET['babl_type'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only preselects a field.
			$type = self::sanitize_type( sanitize_key( wp_unslash( $_GET['babl_type'] ) ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only preselects a field.
		}
		$sticky = array();
		foreach ( self::sticky_modes() as $value => $label ) {
			$sticky[] = array(
				'value' => $value,
				'label' => $label,
			);
		}
		wp_add_inline_script(
			'babl-theme-builder-editor',
			'window.bablThemeBuilder = ' . wp_json_encode(
				array(
					'groups'    => self::rule_groups(),
					'labels'    => $labels,
					'sticky'    => $sticky,
					'presetType' => $type,
				)
			) . ';',
			'before'
		);
	}

	/* ---------------------------------------------------------------- admin list */

	/**
	 * List columns.
	 *
	 * @param array $columns Columns.
	 * @return array
	 */
	public static function columns( $columns ) {
		$out = array();
		foreach ( $columns as $key => $label ) {
			$out[ $key ] = $label;
			if ( 'title' === $key ) {
				$out['babl_type']  = __( 'Type', 'bright-addons-blocks-library' );
				$out['babl_rules'] = __( 'Shows on', 'bright-addons-blocks-library' );
			}
		}
		return $out;
	}

	/**
	 * List cells.
	 *
	 * @param string $column  Column.
	 * @param int    $post_id Template.
	 * @return void
	 */
	public static function column_content( $column, $post_id ) {
		if ( 'babl_type' === $column ) {
			$type = self::sanitize_type( get_post_meta( $post_id, self::META_TYPE, true ) );
			echo esc_html( self::types()[ $type ] );
		} elseif ( 'babl_rules' === $column ) {
			if ( 'mega' === self::sanitize_type( get_post_meta( $post_id, self::META_TYPE, true ) ) ) {
				$used = get_posts(
					array(
						'post_type'      => 'nav_menu_item',
						'posts_per_page' => 50,
						'fields'         => 'ids',
						'no_found_rows'  => true,
						'meta_key'       => '_babl_mega', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- admin list, small result.
						'meta_value'     => $post_id, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value -- admin list, small result.
					)
				);
				$names = array();
				foreach ( $used as $item_id ) {
					$names[] = get_the_title( $item_id ) ? get_the_title( $item_id ) : get_the_title( (int) get_post_meta( $item_id, '_menu_item_object_id', true ) );
				}
				/* translators: %s: list of menu item names. */
				echo esc_html( $names ? sprintf( __( 'Menu items: %s', 'bright-addons-blocks-library' ), implode( ', ', array_filter( $names ) ) ) : __( 'Not attached to a menu item yet (Appearance › Menus)', 'bright-addons-blocks-library' ) );
				return;
			}
			$rules = self::get_rules( $post_id );
			$in    = array_map( array( __CLASS__, 'token_label' ), $rules['include'] );
			$out   = array_map( array( __CLASS__, 'token_label' ), $rules['except'] );
			echo esc_html( $in ? implode( ', ', $in ) : __( 'Nowhere yet', 'bright-addons-blocks-library' ) );
			if ( $out ) {
				echo '<br><span class="description">';
				/* translators: %s: list of places. */
				echo esc_html( sprintf( __( 'Not on: %s', 'bright-addons-blocks-library' ), implode( ', ', $out ) ) );
				echo '</span>';
			}
		}
	}

	/**
	 * Short help above the template list.
	 *
	 * @return void
	 */
	public static function list_notice() {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( ! $screen || 'edit-' . self::POST_TYPE !== $screen->id ) {
			return;
		}
		$new = admin_url( 'post-new.php?post_type=' . self::POST_TYPE );
		echo '<div class="notice notice-info babl-hf-intro"><p>';
		esc_html_e( 'Design your site header and footer with blocks, then choose where each one shows: the entire site, the front page, all posts, pages or custom post types, archives and taxonomies, or single pages and terms. When several fit a page, the most specific one wins. Mega menus are designed here too and attached to a menu item in Appearance › Menus.', 'bright-addons-blocks-library' );
		echo '</p><p>';
		echo '<a class="button button-primary" href="' . esc_url( add_query_arg( 'babl_type', 'header', $new ) ) . '">' . esc_html__( 'Add a header', 'bright-addons-blocks-library' ) . '</a> ';
		echo '<a class="button" href="' . esc_url( add_query_arg( 'babl_type', 'footer', $new ) ) . '">' . esc_html__( 'Add a footer', 'bright-addons-blocks-library' ) . '</a> ';
		echo '<a class="button" href="' . esc_url( add_query_arg( 'babl_type', 'mega', $new ) ) . '">' . esc_html__( 'Add a mega menu', 'bright-addons-blocks-library' ) . '</a>';
		echo '</p></div>';
	}
}
