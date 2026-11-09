<?php
/**
 * Settings page: switch blocks on or off.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Admin screens.
 */
final class BABL_Admin {

	const PAGE = 'bright-addons-blocks';

	/**
	 * Bright Addons Pro plans page, tagged so visits from this plugin can be told apart.
	 */
	const PRO_URL = 'https://brightaddons.com/pricing/?utm_source=wp-plugin&utm_medium=settings&utm_campaign=free-blocks-plugin';

	/**
	 * Plugin row links.
	 */
	const DOCS_URL    = 'https://brightaddons.com/docs/?utm_source=wp-plugin&utm_medium=plugins-list&utm_campaign=free-blocks-plugin';
	const SUPPORT_URL = 'https://wordpress.org/support/plugin/bright-addons-blocks-library/';

	/**
	 * Instance.
	 *
	 * @var BABL_Admin|null
	 */
	private static $instance = null;

	/**
	 * Get the instance.
	 *
	 * @return BABL_Admin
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
		add_action( 'admin_menu', array( $this, 'menu' ), 9 );
		add_action( 'admin_init', array( $this, 'register_setting' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'assets' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( BABL_FILE ), array( $this, 'action_links' ) );
		add_filter( 'plugin_row_meta', array( $this, 'row_meta' ), 10, 2 );
	}

	/**
	 * Menu item.
	 *
	 * @return void
	 */
	public function menu() {
		$icon = 'data:image/svg+xml;base64,' . base64_encode( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="#a7aaad" d="M6 2.5a1.5 1.5 0 0 1 1.5 1.5v4.05A5 5 0 1 1 4.5 12.5V4A1.5 1.5 0 0 1 6 2.5Zm3.5 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm6.2-8 .55 1.45L17.7 4l-1.45.55-.55 1.45-.55-1.45L13.7 4l1.45-.55Z"/></svg>' ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- data URI for the menu icon.
		add_menu_page(
			__( 'Bright Addons Blocks', 'bright-addons-blocks-library' ),
			__( 'Bright Blocks', 'bright-addons-blocks-library' ),
			'manage_options',
			self::PAGE,
			array( $this, 'render' ),
			$icon,
			58
		);
		// First submenu item: the block switches (the Header & Footer list is added by its post type).
		add_submenu_page(
			self::PAGE,
			__( 'Bright Addons Blocks', 'bright-addons-blocks-library' ),
			__( 'Blocks', 'bright-addons-blocks-library' ),
			'manage_options',
			self::PAGE,
			array( $this, 'render' )
		);
	}

	/**
	 * Settings API registration.
	 *
	 * @return void
	 */
	public function register_setting() {
		register_setting(
			'babl_settings',
			BABL_Plugin::OPTION_DISABLED,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitize' ),
				'default'           => array(),
			)
		);
	}

	/**
	 * Turn the submitted on/off values into the list of switched-off blocks.
	 *
	 * @param mixed $value Submitted value: slug => 'on' | 'off'.
	 * @return string[]
	 */
	public function sanitize( $value ) {
		$known    = BABL_Plugin::block_slugs();
		$disabled = array();
		if ( is_array( $value ) ) {
			foreach ( $value as $slug => $state ) {
				$slug = sanitize_key( $slug );
				if ( in_array( $slug, $known, true ) && 'off' === $state ) {
					$disabled[] = $slug;
				}
			}
		}
		return $disabled;
	}

	/**
	 * Styles for our page only.
	 *
	 * @param string $hook Current admin page.
	 * @return void
	 */
	public function assets( $hook ) {
		if ( 'toplevel_page_' . self::PAGE !== $hook ) {
			return;
		}
		wp_enqueue_style( 'babl-admin', BABL_URL . 'assets/css/admin.css', array(), BABL_VERSION );
		wp_enqueue_script( 'babl-admin', BABL_URL . 'assets/js/admin.js', array(), BABL_VERSION, true );
	}

	/**
	 * "Settings" link on the Plugins screen.
	 *
	 * @param array $links Links.
	 * @return array
	 */
	public function action_links( $links ) {
		array_unshift( $links, '<a href="' . esc_url( admin_url( 'admin.php?page=' . self::PAGE ) ) . '">' . esc_html__( 'Settings', 'bright-addons-blocks-library' ) . '</a>' );
		if ( ! defined( 'BAPRO_VERSION' ) ) {
			$links[] = '<a href="' . esc_url( self::PRO_URL ) . '" target="_blank" rel="noopener noreferrer" style="color:#6f4efb;font-weight:600">' . esc_html__( 'Get Pro', 'bright-addons-blocks-library' ) . '</a>';
		}
		return $links;
	}

	/**
	 * Docs and support links under the plugin description on the Plugins screen.
	 *
	 * @param array  $links Links.
	 * @param string $file  Plugin file.
	 * @return array
	 */
	public function row_meta( $links, $file ) {
		if ( plugin_basename( BABL_FILE ) !== $file ) {
			return $links;
		}
		$links[] = '<a href="' . esc_url( self::DOCS_URL ) . '" target="_blank" rel="noopener noreferrer">' . esc_html__( 'Docs', 'bright-addons-blocks-library' ) . '</a>';
		$links[] = '<a href="' . esc_url( self::SUPPORT_URL ) . '" target="_blank" rel="noopener noreferrer">' . esc_html__( 'Support', 'bright-addons-blocks-library' ) . '</a>';
		return $links;
	}

	/**
	 * Page markup.
	 *
	 * @return void
	 */
	public function render() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$disabled = BABL_Plugin::disabled_blocks();
		$blocks   = array();
		$hidden   = (array) apply_filters( 'babl_admin_hidden_blocks', array() );
		foreach ( BABL_Plugin::blocks() as $slug => $info ) {
			if ( in_array( $slug, $hidden, true ) ) {
				continue;
			}
			$meta            = wp_json_file_decode( $info['path'] . '/block.json', array( 'associative' => true ) );
			$blocks[ $slug ] = array(
				'title'       => isset( $meta['title'] ) ? $meta['title'] : $slug,
				'description' => isset( $meta['description'] ) ? $meta['description'] : '',
				'pro'         => ! empty( $info['pro'] ),
			);
		}
		uasort(
			$blocks,
			function ( $a, $b ) {
				if ( $a['pro'] !== $b['pro'] ) {
					return $a['pro'] ? 1 : -1;
				}
				return strcasecmp( $a['title'], $b['title'] );
			}
		);
		$pro_active = defined( 'BAPRO_VERSION' );
		$pro_count  = count( wp_list_filter( $blocks, array( 'pro' => true ) ) );
		$active = count( $blocks ) - count( array_intersect( $disabled, array_keys( $blocks ) ) );
		?>
		<div class="wrap babl-admin">
			<h1 class="screen-reader-text"><?php esc_html_e( 'Bright Addons Blocks', 'bright-addons-blocks-library' ); ?></h1>
			<hr class="wp-header-end" />
			<div class="babl-admin__hero">
				<div>
					<p class="babl-admin__eyebrow"><?php esc_html_e( 'Bright Addons', 'bright-addons-blocks-library' ); ?></p>
					<h2 class="babl-admin__title"><?php esc_html_e( 'Blocks Library', 'bright-addons-blocks-library' ); ?></h2>
					<p>
						<?php
						printf(
							/* translators: 1: number of active blocks, 2: total number of blocks. */
							esc_html__( '%1$d of %2$d blocks are switched on. Switch off the ones you do not use and they will not load at all.', 'bright-addons-blocks-library' ),
							(int) $active,
							(int) count( $blocks )
						);
						?>
					</p>
				</div>
				<a class="babl-admin__pro" href="<?php echo esc_url( admin_url( 'edit.php?post_type=' . BABL_Theme_Builder::POST_TYPE ) ); ?>">
					<strong><?php esc_html_e( 'Header & Footer Builder', 'bright-addons-blocks-library' ); ?></strong>
					<span><?php esc_html_e( 'Design your site header and footer with blocks and choose the pages they show on.', 'bright-addons-blocks-library' ); ?></span>
				</a>
			</div>

			<form method="post" action="options.php">
				<?php settings_fields( 'babl_settings' ); ?>
				<div class="babl-admin__bar">
					<h2><?php esc_html_e( 'Blocks', 'bright-addons-blocks-library' ); ?></h2>
					<div>
						<button type="button" class="button" data-babl-all="on"><?php esc_html_e( 'Switch all on', 'bright-addons-blocks-library' ); ?></button>
						<button type="button" class="button" data-babl-all="off"><?php esc_html_e( 'Switch all off', 'bright-addons-blocks-library' ); ?></button>
					</div>
				</div>
				<div class="babl-admin__grid">
					<?php foreach ( $blocks as $slug => $block ) : ?>
						<?php
						$field = BABL_Plugin::OPTION_DISABLED . '[' . $slug . ']';
						$on    = ! in_array( $slug, $disabled, true );
						?>
						<label class="babl-admin__card">
							<input type="hidden" name="<?php echo esc_attr( $field ); ?>" value="off" />
							<input type="checkbox" class="babl-admin__switch" name="<?php echo esc_attr( $field ); ?>" value="on" <?php checked( $on ); ?> />
							<span class="babl-admin__text">
								<strong>
									<?php echo esc_html( $block['title'] ); ?>
									<?php if ( $block['pro'] ) : ?>
										<span class="babl-admin__badge"><?php esc_html_e( 'Pro', 'bright-addons-blocks-library' ); ?></span>
									<?php endif; ?>
								</strong>
								<span><?php echo esc_html( $block['description'] ); ?></span>
							</span>
						</label>
					<?php endforeach; ?>
				</div>
				<?php submit_button( __( 'Save changes', 'bright-addons-blocks-library' ) ); ?>
			</form>

			<div class="babl-admin__boxes">
				<?php if ( $pro_active ) : ?>
					<div class="babl-admin__box babl-admin__box--pro">
						<p class="babl-admin__eyebrow"><?php esc_html_e( 'Bright Addons Pro', 'bright-addons-blocks-library' ); ?></p>
						<h2><?php esc_html_e( 'Pro is active', 'bright-addons-blocks-library' ); ?></h2>
						<p>
							<?php
							printf(
								/* translators: %d: number of Pro blocks. */
								esc_html( _n( '%d Pro block is listed above with a Pro label, next to the free blocks.', '%d Pro blocks are listed above with a Pro label, next to the free blocks.', $pro_count, 'bright-addons-blocks-library' ) ),
								(int) $pro_count
							);
							?>
						</p>
						<p class="babl-admin__note"><?php esc_html_e( 'Find them in the block inserter under "Bright Addons Pro".', 'bright-addons-blocks-library' ); ?></p>
					</div>
				<?php else : ?>
					<div class="babl-admin__box babl-admin__box--pro">
						<p class="babl-admin__eyebrow"><?php esc_html_e( 'Bright Addons Pro', 'bright-addons-blocks-library' ); ?></p>
						<h2><?php esc_html_e( 'Want more? Go Pro', 'bright-addons-blocks-library' ); ?></h2>
						<p><?php esc_html_e( 'One licence for everything Bright Addons makes, including every free block and widget.', 'bright-addons-blocks-library' ); ?></p>
						<ul>
							<li><?php esc_html_e( '35 Pro blocks: animated headlines, image hotspots, timelines, charts, popups, galleries, sliders and more', 'bright-addons-blocks-library' ); ?></li>
							<li><?php esc_html_e( '80 premium Elementor widgets and 10 extensions', 'bright-addons-blocks-library' ); ?></li>
							<li><?php esc_html_e( 'Popup Builder and a full Theme Builder for Elementor', 'bright-addons-blocks-library' ); ?></li>
							<li><?php esc_html_e( 'Priority email support', 'bright-addons-blocks-library' ); ?></li>
						</ul>
						<p>
							<a class="button button-primary babl-admin__cta" href="<?php echo esc_url( self::PRO_URL ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'See Pro plans', 'bright-addons-blocks-library' ); ?></a>
						</p>
						<p class="babl-admin__note"><?php esc_html_e( 'This free plugin is complete on its own and never needs Pro.', 'bright-addons-blocks-library' ); ?></p>
					</div>
				<?php endif; ?>
				<div class="babl-admin__box">
					<h2><?php esc_html_e( 'Help and feedback', 'bright-addons-blocks-library' ); ?></h2>
					<p><?php esc_html_e( 'Questions, ideas for new blocks or found a bug? We read every message.', 'bright-addons-blocks-library' ); ?></p>
					<p>
						<a href="<?php echo esc_url( self::DOCS_URL ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Documentation', 'bright-addons-blocks-library' ); ?></a>
						&middot;
						<a href="<?php echo esc_url( self::SUPPORT_URL ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Support forum', 'bright-addons-blocks-library' ); ?></a>
						&middot;
						<a href="<?php echo esc_url( BABL_Review_Notice::REVIEW_URL ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Leave a review', 'bright-addons-blocks-library' ); ?></a>
					</p>
				</div>
			</div>
		</div>
		<?php
	}
}
