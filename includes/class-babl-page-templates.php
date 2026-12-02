<?php
/**
 * Page templates in Page Attributes > Template, like Elementor's:
 * Block Canvas (only the content, no header or footer) and Block Full Width
 * (the site header and footer, content across the full width). When the theme
 * offers no templates of its own, "Theme" is added too, so the list reads
 * Default template, Block Canvas, Block Full Width, Theme.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Page templates.
 */
final class BABL_Page_Templates {

	/**
	 * Template value: only the content.
	 */
	const CANVAS = 'babl-canvas';

	/**
	 * Template value: header, footer and full width content.
	 */
	const FULL_WIDTH = 'babl-full-width';

	/**
	 * Template value: the theme's own page layout.
	 */
	const THEME = 'babl-theme';

	/**
	 * Hooks.
	 *
	 * @return void
	 */
	public static function init() {
		add_filter( 'theme_templates', array( __CLASS__, 'add_templates' ), 20, 4 );
		add_filter( 'template_include', array( __CLASS__, 'template_include' ), 50 );
		add_filter( 'body_class', array( __CLASS__, 'body_class' ) );
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'styles' ), 20 );
	}

	/**
	 * Post types that get the templates.
	 *
	 * @return string[]
	 */
	private static function post_types() {
		return (array) apply_filters( 'babl_page_template_post_types', array( 'page', 'post' ) );
	}

	/**
	 * Adds the templates to the list of the post type.
	 *
	 * @param array        $templates Templates: file => name.
	 * @param WP_Theme     $theme     Theme.
	 * @param WP_Post|null $post      Post being edited.
	 * @param string       $post_type Post type.
	 * @return array
	 */
	public static function add_templates( $templates, $theme = null, $post = null, $post_type = 'page' ) {
		$templates = is_array( $templates ) ? $templates : array();
		if ( ! in_array( (string) $post_type, self::post_types(), true ) ) {
			return $templates;
		}
		// Is there a template list already (from the theme or another plugin such as Elementor)?
		$had_list = ! empty( $templates );

		$templates[ self::CANVAS ]     = __( 'Block Canvas', 'bright-addons-blocks-library' );
		$templates[ self::FULL_WIDTH ] = __( 'Block Full Width', 'bright-addons-blocks-library' );
		if ( ! $had_list ) {
			$templates[ self::THEME ] = __( 'Theme', 'bright-addons-blocks-library' );
		}
		return $templates;
	}

	/**
	 * Template chosen for the shown item, if it is one of ours.
	 *
	 * @return string
	 */
	private static function current() {
		if ( is_admin() || ! is_singular( self::post_types() ) ) {
			return '';
		}
		$id = (int) get_queried_object_id();
		if ( ! $id ) {
			return '';
		}
		$slug = (string) get_page_template_slug( $id );
		return in_array( $slug, array( self::CANVAS, self::FULL_WIDTH, self::THEME ), true ) ? $slug : '';
	}

	/**
	 * Loads the file of the chosen template.
	 *
	 * @param string $template Template file.
	 * @return string
	 */
	public static function template_include( $template ) {
		$slug = self::current();
		if ( self::CANVAS === $slug ) {
			return BABL_PATH . 'templates/page-canvas.php';
		}
		if ( self::FULL_WIDTH === $slug ) {
			return BABL_PATH . 'templates/page-full-width.php';
		}
		// THEME: the theme's own page layout, the same as Default template.
		return $template;
	}

	/**
	 * Body classes.
	 *
	 * @param array $classes Classes.
	 * @return array
	 */
	public static function body_class( $classes ) {
		$slug = self::current();
		if ( '' !== $slug ) {
			$classes[] = 'babl-page-template';
			$classes[] = 'babl-page-template-' . sanitize_html_class( $slug );
		}
		return $classes;
	}

	/**
	 * Small layout styles for the two templates.
	 *
	 * @return void
	 */
	public static function styles() {
		$slug = self::current();
		if ( self::CANVAS !== $slug && self::FULL_WIDTH !== $slug ) {
			return;
		}
		$css = 'body.babl-page-template-babl-canvas,body.babl-page-template-babl-full-width{margin:0}'
			. '.babl-page-content{width:100%;max-width:none;margin:0;padding:0}'
			. '.babl-page-content>.alignwide,.babl-page-content>.alignfull{max-width:none}'
			. '.babl-page-content>:first-child{margin-top:0}.babl-page-content>:last-child{margin-bottom:0}';
		wp_register_style( 'babl-page-templates', false, array(), BABL_VERSION );
		wp_enqueue_style( 'babl-page-templates' );
		wp_add_inline_style( 'babl-page-templates', $css );
	}

	/**
	 * The content of the shown page as HTML.
	 *
	 * @return string
	 */
	public static function content_html() {
		ob_start();
		echo '<main id="content" class="babl-page-content">';
		while ( have_posts() ) {
			the_post();
			the_content();
			wp_link_pages();
		}
		echo '</main>';
		rewind_posts();
		return (string) ob_get_clean();
	}

	/**
	 * Prints the content of the shown page.
	 *
	 * @return void
	 */
	public static function the_content() {
		echo self::content_html(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- the page content, filtered by WordPress.
	}

	/**
	 * Header or footer of a block theme, as its rendered template part.
	 *
	 * @param string $area header or footer.
	 * @return string
	 */
	public static function block_part( $area ) {
		$area = 'footer' === $area ? 'footer' : 'header';
		return (string) do_blocks( '<!-- wp:template-part {"slug":"' . $area . '","tagName":"' . $area . '"} /-->' );
	}
}
