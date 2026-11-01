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
		add_action( 'admin_menu', array( $this, 'menu' ) );
		add_action( 'admin_init', array( $this, 'register_setting' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'assets' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( BABL_FILE ), array( $this, 'action_links' ) );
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
		foreach ( BABL_Plugin::block_slugs() as $slug ) {
			if ( in_array( $slug, $hidden, true ) ) {
				continue;
			}
			$meta            = wp_json_file_decode( BABL_PATH . 'blocks/' . $slug . '/block.json', array( 'associative' => true ) );
			$blocks[ $slug ] = array(
				'title'       => isset( $meta['title'] ) ? $meta['title'] : $slug,
				'description' => isset( $meta['description'] ) ? $meta['description'] : '',
			);
		}
		uasort(
			$blocks,
			function ( $a, $b ) {
				return strcasecmp( $a['title'], $b['title'] );
			}
		);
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
				<a class="babl-admin__pro" href="<?php echo esc_url( 'https://brightaddons.com/' ); ?>" target="_blank" rel="noopener noreferrer">
					<strong><?php esc_html_e( 'Bright Addons Pro', 'bright-addons-blocks-library' ); ?></strong>
					<span><?php esc_html_e( 'More blocks, Elementor widgets and extensions with one licence.', 'bright-addons-blocks-library' ); ?></span>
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
								<strong><?php echo esc_html( $block['title'] ); ?></strong>
								<span><?php echo esc_html( $block['description'] ); ?></span>
							</span>
						</label>
					<?php endforeach; ?>
				</div>
				<?php submit_button( __( 'Save changes', 'bright-addons-blocks-library' ) ); ?>
			</form>
		</div>
		<?php
	}
}
