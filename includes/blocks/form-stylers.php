<?php
/**
 * Form styler blocks: the bridge to Contact Form 7, WPForms, Gravity Forms and Fluent Forms.
 *
 * For each form plugin: is it active, which forms exist, does a form exist and
 * the form markup (built by the form plugin itself through its shortcode).
 * The blocks only style that markup; the form plugins keep handling sending,
 * validation and spam protection.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Block slug => plugin key.
 *
 * @return array
 */
function babl_form_stylers_blocks() {
	return array(
		'cf7-styler'           => 'cf7',
		'wpforms-styler'       => 'wpforms',
		'gravity-forms-styler' => 'gravity',
		'fluent-forms-styler'  => 'fluent',
	);
}

/**
 * Name of a form plugin, for notices.
 *
 * @param string $plugin Plugin key.
 * @return string
 */
function babl_form_stylers_name( $plugin ) {
	$names = array(
		'cf7'     => 'Contact Form 7',
		'wpforms' => 'WPForms',
		'gravity' => 'Gravity Forms',
		'fluent'  => 'Fluent Forms',
	);
	return isset( $names[ $plugin ] ) ? $names[ $plugin ] : '';
}

/**
 * Whether a form plugin is active.
 *
 * @param string $plugin Plugin key.
 * @return bool
 */
function babl_form_stylers_active( $plugin ) {
	switch ( $plugin ) {
		case 'cf7':
			return defined( 'WPCF7_VERSION' ) || class_exists( 'WPCF7_ContactForm' );
		case 'wpforms':
			return function_exists( 'wpforms' ) || defined( 'WPFORMS_VERSION' );
		case 'gravity':
			return class_exists( 'GFAPI' );
		case 'fluent':
			return defined( 'FLUENTFORM' ) || defined( 'FLUENTFORM_VERSION' ) || function_exists( 'wpFluentForm' );
	}
	return false;
}

/**
 * Forms of a plugin as id => title.
 *
 * @param string $plugin Plugin key.
 * @return array
 */
function babl_form_stylers_forms( $plugin ) {
	static $cache = array();
	if ( isset( $cache[ $plugin ] ) ) {
		return $cache[ $plugin ];
	}
	$forms = array();
	if ( ! babl_form_stylers_active( $plugin ) ) {
		return $forms;
	}

	if ( 'cf7' === $plugin || 'wpforms' === $plugin ) {
		$posts = get_posts(
			array(
				'post_type'      => 'cf7' === $plugin ? 'wpcf7_contact_form' : 'wpforms',
				'post_status'    => 'publish',
				'posts_per_page' => 100,
				'orderby'        => 'title',
				'order'          => 'ASC',
				'no_found_rows'  => true,
			)
		);
		foreach ( $posts as $post ) {
			/* translators: %d: form id. */
			$forms[ $post->ID ] = '' !== $post->post_title ? $post->post_title : sprintf( __( 'Form #%d', 'bright-addons-blocks-library' ), $post->ID );
		}
	} elseif ( 'gravity' === $plugin ) {
		if ( is_callable( array( 'GFAPI', 'get_forms' ) ) ) {
			$list = call_user_func( array( 'GFAPI', 'get_forms' ), true, false );
			if ( is_array( $list ) ) {
				foreach ( $list as $form ) {
					if ( ! is_array( $form ) || empty( $form['id'] ) ) {
						continue;
					}
					$id = absint( $form['id'] );
					/* translators: %d: form id. */
					$forms[ $id ] = isset( $form['title'] ) && '' !== (string) $form['title'] ? (string) $form['title'] : sprintf( __( 'Form #%d', 'bright-addons-blocks-library' ), $id );
				}
			}
		}
	} elseif ( 'fluent' === $plugin ) {
		global $wpdb;
		$table = $wpdb->prefix . 'fluentform_forms';
		// Fluent Forms keeps its forms in its own table; there is no WordPress API for it.
		$found = $wpdb->get_var( $wpdb->prepare( 'SHOW TABLES LIKE %s', $wpdb->esc_like( $table ) ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		if ( $found === $table ) {
			$rows = $wpdb->get_results( $wpdb->prepare( 'SELECT id, title FROM %i ORDER BY title ASC LIMIT 200', $table ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
			if ( is_array( $rows ) ) {
				foreach ( $rows as $row ) {
					$id = isset( $row->id ) ? absint( $row->id ) : 0;
					if ( $id ) {
						/* translators: %d: form id. */
						$forms[ $id ] = isset( $row->title ) && '' !== (string) $row->title ? (string) $row->title : sprintf( __( 'Form #%d', 'bright-addons-blocks-library' ), $id );
					}
				}
			}
		}
	}

	$cache[ $plugin ] = $forms;
	return $forms;
}

/**
 * Whether a form exists.
 *
 * @param string $plugin  Plugin key.
 * @param int    $form_id Form id.
 * @return bool
 */
function babl_form_stylers_exists( $plugin, $form_id ) {
	$form_id = absint( $form_id );
	if ( ! $form_id || ! babl_form_stylers_active( $plugin ) ) {
		return false;
	}
	switch ( $plugin ) {
		case 'cf7':
			return 'wpcf7_contact_form' === get_post_type( $form_id );
		case 'wpforms':
			return 'wpforms' === get_post_type( $form_id ) && 'publish' === get_post_status( $form_id );
	}
	$forms = babl_form_stylers_forms( $plugin );
	return isset( $forms[ $form_id ] );
}

/**
 * The form markup, built by the form plugin through its shortcode.
 *
 * @param string $plugin  Plugin key.
 * @param int    $form_id Form id.
 * @param array  $attrs   Block attributes.
 * @return string
 */
function babl_form_stylers_html( $plugin, $form_id, $attrs ) {
	$form_id = absint( $form_id );
	$title   = babl_attr( $attrs, 'showTitle', false ) ? 'true' : 'false';
	$desc    = babl_attr( $attrs, 'showDescription', false ) ? 'true' : 'false';
	switch ( $plugin ) {
		case 'cf7':
			return do_shortcode( sprintf( '[contact-form-7 id="%d"]', $form_id ) );
		case 'wpforms':
			return do_shortcode( sprintf( '[wpforms id="%d" title="%s" description="%s"]', $form_id, $title, $desc ) );
		case 'gravity':
			$ajax  = babl_attr( $attrs, 'ajax', true ) ? 'true' : 'false';
			$theme = babl_choice( babl_attr( $attrs, 'gfTheme', 'gravity-theme' ), array( 'gravity-theme', 'orbital', '' ), 'gravity-theme' );
			$theme = '' !== $theme ? ' theme="' . $theme . '"' : '';
			return do_shortcode( sprintf( '[gravityform id="%d" title="%s" description="%s" ajax="%s"%s]', $form_id, $title, $desc, $ajax, $theme ) );
		case 'fluent':
			return do_shortcode( sprintf( '[fluentform id="%d"]', $form_id ) );
	}
	return '';
}

/**
 * Print a form styler block. Called from each block's render.php.
 *
 * Visitors get nothing when the form plugin is missing or no form is chosen;
 * people who can edit posts get a short notice saying what to do.
 *
 * @param string $plugin Plugin key.
 * @param array  $attrs  Block attributes.
 * @return void
 */
function babl_form_stylers_render( $plugin, $attrs ) {
	$attrs   = is_array( $attrs ) ? $attrs : array();
	$name    = babl_form_stylers_name( $plugin );
	$form_id = absint( babl_attr( $attrs, 'formId', '' ) );
	$editor  = current_user_can( 'edit_posts' );
	$notice  = '';

	if ( ! babl_form_stylers_active( $plugin ) ) {
		/* translators: %s: form plugin name. */
		$notice = sprintf( __( 'Install and activate %s to show a form here.', 'bright-addons-blocks-library' ), $name );
	} elseif ( ! $form_id || ! babl_form_stylers_exists( $plugin, $form_id ) ) {
		$notice = empty( babl_form_stylers_forms( $plugin ) )
			/* translators: %s: form plugin name. */
			? sprintf( __( 'Create a form in %s first, then choose it in the block settings.', 'bright-addons-blocks-library' ), $name )
			: __( 'Choose a form in the block settings.', 'bright-addons-blocks-library' );
	}

	if ( '' !== $notice ) {
		if ( $editor ) {
			echo '<div ' . wp_kses_data( babl_wrapper( array( 'babl-fs-notice' ) ) ) . '>';
			babl_the_icon( 'file-text', 'babl-fs-notice__icon' );
			echo '<p class="babl-fs-notice__text"><strong>' . esc_html( $name ) . '</strong> ' . esc_html( $notice ) . '</p></div>';
		}
		return;
	}

	$html = babl_form_stylers_html( $plugin, $form_id, $attrs );
	if ( ! is_string( $html ) || '' === trim( $html ) ) {
		return;
	}

	$variant = babl_choice( babl_attr( $attrs, 'fieldStyle', 'outlined' ), array( 'outlined', 'filled', 'underline' ), 'outlined' );
	$button  = babl_choice( babl_attr( $attrs, 'buttonAlign', 'left' ), array( 'left', 'center', 'right', 'full' ), 'left' );
	$classes = array( 'babl-fs', 'babl-fs--' . $plugin, 'babl-fs--' . $variant, 'babl-fs--btn-' . $button );
	if ( babl_attr( $attrs, 'hideLabels', false ) ) {
		$classes[] = 'babl-fs--hide-labels';
	}
	if ( babl_attr( $attrs, 'boxed', false ) ) {
		$classes[] = 'is-boxed';
	}
	$vars = babl_color_vars(
		$attrs,
		array(
			'--babl-fs-box-bg'   => 'boxBg',
			'--babl-fs-field-bg' => 'fieldBg',
			'--babl-fs-border'   => 'borderColor',
			'--babl-fs-accent'   => 'accent',
			'--babl-fs-label'    => 'labelColor',
			'--babl-fs-text'     => 'textColor',
			'--babl-fs-btn-bg'   => 'buttonBg',
			'--babl-fs-btn-text' => 'buttonText',
			'--babl-fs-error'    => 'errorColor',
			'--babl-fs-success'  => 'successColor',
		)
	);
	$vars['--babl-fs-radius'] = min( 30, absint( babl_attr( $attrs, 'radius', 10 ) ) ) . 'px';
	$vars['--babl-fs-gap']    = min( 60, absint( babl_attr( $attrs, 'gap', 18 ) ) ) . 'px';

	echo '<div ' . wp_kses_data( babl_wrapper( $classes, $vars ) ) . '>';
	// The form plugin builds and escapes its own form markup.
	echo $html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
	echo '</div>';
}

/**
 * Hide each styler block from the inserter when its form plugin is not active.
 *
 * @param bool   $ok   Whether the block is available.
 * @param string $slug Block slug.
 * @return bool
 */
function babl_form_stylers_available( $ok, $slug ) {
	$blocks = babl_form_stylers_blocks();
	return isset( $blocks[ $slug ] ) ? babl_form_stylers_active( $blocks[ $slug ] ) : $ok;
}
add_filter( 'babl_block_available', 'babl_form_stylers_available', 10, 2 );

/**
 * Form lists for the block sidebars.
 *
 * @param array $sources Lists.
 * @return array
 */
function babl_form_stylers_sources( $sources ) {
	$keys = array(
		'cf7'     => 'cf7Forms',
		'wpforms' => 'wpForms',
		'gravity' => 'gravityForms',
		'fluent'  => 'fluentForms',
	);
	foreach ( $keys as $plugin => $key ) {
		$list = array();
		foreach ( babl_form_stylers_forms( $plugin ) as $id => $title ) {
			$list[] = array(
				'value' => (string) $id,
				'label' => $title,
			);
		}
		$sources[ $key ] = $list;
	}
	return $sources;
}
add_filter( 'babl_editor_sources', 'babl_form_stylers_sources' );
