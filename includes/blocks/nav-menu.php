<?php
/**
 * Nav Menu block: menu list for the sidebar, the Menus screen in block
 * themes, the "Mega menu" setting on menu items, and the menu markup.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'babl_editor_sources', 'babl_nav_menu_editor_sources' );
add_action( 'after_setup_theme', 'babl_nav_menu_location', 20 );
add_action( 'wp_nav_menu_item_custom_fields', 'babl_nav_menu_item_fields', 10, 2 );
add_action( 'wp_update_nav_menu_item', 'babl_nav_menu_item_save', 10, 2 );

/**
 * Menus for the block sidebar.
 *
 * @param array $sources Sources.
 * @return array
 */
function babl_nav_menu_editor_sources( $sources ) {
	$list = array();
	foreach ( wp_get_nav_menus() as $menu ) {
		$list[] = array(
			'value' => (string) $menu->term_id,
			'label' => $menu->name,
		);
	}
	$sources['navMenus'] = $list;
	return $sources;
}

/**
 * Block themes hide Appearance › Menus unless a menu location exists, so one
 * is registered for them. Classic themes already have their own locations.
 *
 * @return void
 */
function babl_nav_menu_location() {
	if ( function_exists( 'wp_is_block_theme' ) && wp_is_block_theme() ) {
		register_nav_menus( array( 'babl-menu' => __( 'Bright Addons Nav Menu', 'bright-addons-blocks-library' ) ) );
	}
}

/**
 * Published and draft mega menu templates.
 *
 * @return WP_Post[]
 */
function babl_nav_menu_mega_templates() {
	static $list = null;
	if ( null === $list ) {
		$list = get_posts(
			array(
				'post_type'      => BABL_Theme_Builder::POST_TYPE,
				'post_status'    => array( 'publish', 'draft', 'private' ),
				'posts_per_page' => 100,
				'orderby'        => 'title',
				'order'          => 'ASC',
				'no_found_rows'  => true,
				'meta_query'     => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query -- small list of templates, admin only.
					array(
						'key'   => BABL_Theme_Builder::META_TYPE,
						'value' => 'mega',
					),
				),
			)
		);
	}
	return $list;
}

/**
 * "Mega menu" fields on each item in Appearance › Menus.
 *
 * @param int     $item_id Menu item ID.
 * @param WP_Post $item    Menu item.
 * @return void
 */
function babl_nav_menu_item_fields( $item_id, $item ) {
	$templates = babl_nav_menu_mega_templates();
	$current   = (int) get_post_meta( $item_id, '_babl_mega', true );
	$width     = (string) get_post_meta( $item_id, '_babl_mega_width', true );
	$new_url   = admin_url( 'post-new.php?post_type=' . BABL_Theme_Builder::POST_TYPE . '&babl_type=mega' );
	?>
	<div class="babl-mega-field description description-wide" style="margin:8px 0;padding:10px 12px;border-left:3px solid #6f4efb;background:#f6f5ff">
		<p style="margin:0 0 6px"><strong><?php esc_html_e( 'Mega menu (Bright Addons Nav Menu)', 'bright-addons-blocks-library' ); ?></strong></p>
		<?php if ( $templates ) : ?>
			<label for="babl-mega-<?php echo esc_attr( $item_id ); ?>">
				<?php esc_html_e( 'Show this mega menu when the item opens', 'bright-addons-blocks-library' ); ?><br>
				<select id="babl-mega-<?php echo esc_attr( $item_id ); ?>" name="babl_mega[<?php echo esc_attr( $item_id ); ?>]" class="widefat">
					<option value="0"><?php esc_html_e( '— None (normal dropdown) —', 'bright-addons-blocks-library' ); ?></option>
					<?php foreach ( $templates as $template ) : ?>
						<option value="<?php echo esc_attr( $template->ID ); ?>" <?php selected( $current, $template->ID ); ?>>
							<?php echo esc_html( ( '' !== $template->post_title ? $template->post_title : '#' . $template->ID ) . ( 'publish' !== $template->post_status ? ' (' . __( 'draft', 'bright-addons-blocks-library' ) . ')' : '' ) ); ?>
						</option>
					<?php endforeach; ?>
				</select>
			</label>
			<label for="babl-mega-width-<?php echo esc_attr( $item_id ); ?>" style="display:block;margin-top:6px">
				<?php esc_html_e( 'Width', 'bright-addons-blocks-library' ); ?><br>
				<select id="babl-mega-width-<?php echo esc_attr( $item_id ); ?>" name="babl_mega_width[<?php echo esc_attr( $item_id ); ?>]" class="widefat">
					<option value="auto" <?php selected( 'full' !== $width ); ?>><?php esc_html_e( 'Auto width (set in the Nav Menu block)', 'bright-addons-blocks-library' ); ?></option>
					<option value="full" <?php selected( 'full', $width ); ?>><?php esc_html_e( 'Full width of the window', 'bright-addons-blocks-library' ); ?></option>
				</select>
			</label>
			<span style="display:block;margin-top:6px;color:#646970"><?php esc_html_e( 'Works on top-level items. The item\'s sub-items are replaced by the mega menu.', 'bright-addons-blocks-library' ); ?></span>
		<?php else : ?>
			<span style="color:#646970">
				<?php esc_html_e( 'No mega menus yet.', 'bright-addons-blocks-library' ); ?>
				<a href="<?php echo esc_url( $new_url ); ?>"><?php esc_html_e( 'Design one with blocks', 'bright-addons-blocks-library' ); ?></a>
			</span>
		<?php endif; ?>
	</div>
	<?php
}

/**
 * Save the mega menu fields.
 *
 * @param int $menu_id Menu ID.
 * @param int $item_id Menu item ID.
 * @return void
 */
function babl_nav_menu_item_save( $menu_id, $item_id ) {
	// Only from the Menus screen form, which carries its own nonce.
	if ( ! isset( $_POST['update-nav-menu-nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['update-nav-menu-nonce'] ) ), 'update-nav_menu' ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_theme_options' ) || ! isset( $_POST['babl_mega'] ) || ! is_array( $_POST['babl_mega'] ) ) {
		return;
	}
	$megas  = array_map( 'absint', wp_unslash( $_POST['babl_mega'] ) );
	$widths = isset( $_POST['babl_mega_width'] ) && is_array( $_POST['babl_mega_width'] ) ? array_map( 'sanitize_key', wp_unslash( $_POST['babl_mega_width'] ) ) : array();
	if ( ! array_key_exists( $item_id, $megas ) ) {
		return;
	}
	$mega = $megas[ $item_id ];
	if ( $mega && BABL_Theme_Builder::POST_TYPE === get_post_type( $mega ) ) {
		update_post_meta( $item_id, '_babl_mega', $mega );
		update_post_meta( $item_id, '_babl_mega_width', isset( $widths[ $item_id ] ) && 'full' === $widths[ $item_id ] ? 'full' : 'auto' );
	} else {
		delete_post_meta( $item_id, '_babl_mega' );
		delete_post_meta( $item_id, '_babl_mega_width' );
	}
}

/* -------------------------------------------------------------------- render */

/**
 * Menu items as a tree: parent ID => list of items. Pages are used when no menu is chosen.
 *
 * @param int $menu_id Menu (term) ID, 0 for the pages fallback.
 * @return array
 */
function babl_nav_menu_tree( $menu_id ) {
	$items = array();
	if ( $menu_id ) {
		$items = wp_get_nav_menu_items( $menu_id, array( 'update_post_term_cache' => false ) );
		$items = is_array( $items ) ? $items : array();
		if ( $items && function_exists( '_wp_menu_item_classes_by_context' ) ) {
			_wp_menu_item_classes_by_context( $items );
		}
	} else {
		$current = is_singular() ? (int) get_queried_object_id() : 0;
		foreach ( get_pages(
			array(
				'parent'      => 0,
				'sort_column' => 'menu_order,post_title',
				'number'      => 6,
			)
		) as $page ) {
			$items[] = (object) array(
				'ID'                    => 'page-' . $page->ID,
				'db_id'                 => 0,
				'menu_item_parent'      => 0,
				'title'                 => get_the_title( $page ),
				'url'                   => get_permalink( $page ),
				'target'                => '',
				'xfn'                   => '',
				'attr_title'            => '',
				'classes'               => array(),
				'current'               => $current === (int) $page->ID,
				'current_item_ancestor' => false,
				'current_item_parent'   => false,
			);
		}
	}
	$tree = array();
	foreach ( $items as $item ) {
		$parent            = (string) (int) $item->menu_item_parent;
		$tree[ $parent ][] = $item;
	}
	return $tree;
}

/**
 * Markup of one level of the menu.
 *
 * @param array  $tree   Tree from babl_nav_menu_tree().
 * @param string $parent Parent item ID ('0' for the top level).
 * @param int    $depth  Depth.
 * @param string $uid    Unique prefix for IDs.
 * @return string
 */
function babl_nav_menu_items_html( $tree, $parent, $depth, $uid ) {
	if ( empty( $tree[ $parent ] ) || $depth > 5 ) {
		return '';
	}
	$chevron = '<svg class="babl-nav__chev" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
	$html    = '';
	foreach ( $tree[ $parent ] as $item ) {
		$id       = is_numeric( $item->ID ) ? (int) $item->ID : 0;
		$key      = (string) $id;
		$mega     = 0 === $depth && $id ? (int) get_post_meta( $id, '_babl_mega', true ) : 0;
		$mega_ok  = $mega && 'publish' === get_post_status( $mega ) && BABL_Theme_Builder::POST_TYPE === get_post_type( $mega );
		$children = $id && ! $mega_ok && ! empty( $tree[ $key ] );
		$classes  = array( 'babl-nav__item', 'babl-nav__item--d' . $depth );
		if ( $children ) {
			$classes[] = 'has-children';
		}
		if ( $mega_ok ) {
			$classes[] = 'has-mega';
		}
		if ( ! empty( $item->current ) ) {
			$classes[] = 'is-current';
		}
		if ( ! empty( $item->current_item_ancestor ) || ! empty( $item->current_item_parent ) ) {
			$classes[] = 'is-current-ancestor';
		}
		foreach ( (array) $item->classes as $class ) {
			if ( is_string( $class ) && '' !== $class && 0 !== strpos( $class, 'menu-item' ) && 0 !== strpos( $class, 'current' ) && 0 !== strpos( $class, 'page_item' ) && 0 !== strpos( $class, 'page-item' ) ) {
				$classes[] = sanitize_html_class( $class );
			}
		}
		$sub_id = $uid . '-' . ( $id ? $id : sanitize_key( (string) $item->ID ) );
		$url    = (string) $item->url;
		$attrs  = ' href="' . esc_url( '' !== $url ? $url : '#' ) . '"';
		if ( '' !== (string) $item->target ) {
			$attrs .= ' target="' . esc_attr( $item->target ) . '"';
		}
		$rel = trim( (string) $item->xfn . ( '_blank' === $item->target ? ' noopener noreferrer' : '' ) );
		if ( '' !== $rel ) {
			$attrs .= ' rel="' . esc_attr( $rel ) . '"';
		}
		if ( '' !== (string) $item->attr_title ) {
			$attrs .= ' title="' . esc_attr( $item->attr_title ) . '"';
		}
		if ( ! empty( $item->current ) ) {
			$attrs .= ' aria-current="page"';
		}
		$title = wp_kses( (string) $item->title, array( 'span' => array( 'class' => true ), 'strong' => array(), 'em' => array(), 'br' => array() ) );

		$html .= '<li class="' . esc_attr( implode( ' ', array_unique( $classes ) ) ) . '">';
		$html .= '<div class="babl-nav__row"><a class="babl-nav__link"' . $attrs . '><span class="babl-nav__text">' . $title . '</span></a>';
		if ( $children || $mega_ok ) {
			/* translators: %s: menu item name. */
			$label = sprintf( __( 'Show submenu for %s', 'bright-addons-blocks-library' ), wp_strip_all_tags( (string) $item->title ) );
			$html .= '<button type="button" class="babl-nav__toggle" aria-expanded="false" aria-controls="' . esc_attr( $sub_id ) . '"><span class="babl-sr-only">' . esc_html( $label ) . '</span>' . $chevron . '</button>';
		}
		$html .= '</div>';
		if ( $mega_ok ) {
			$width = 'full' === get_post_meta( $id, '_babl_mega_width', true ) ? 'full' : 'auto';
			$html .= '<div class="babl-nav__mega babl-nav__mega--' . $width . '" id="' . esc_attr( $sub_id ) . '"><div class="babl-nav__mega-inner">' . BABL_Theme_Builder::content( $mega ) . '</div></div>';
		} elseif ( $children ) {
			$html .= '<ul class="babl-nav__sub" id="' . esc_attr( $sub_id ) . '">' . babl_nav_menu_items_html( $tree, $key, $depth + 1, $uid ) . '</ul>';
		}
		$html .= '</li>';
	}
	return $html;
}
