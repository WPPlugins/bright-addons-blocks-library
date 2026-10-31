<?php
/**
 * Ajax Search – a search form with live results. Without JavaScript it is a
 * normal site search form (?s=). The searchable types are signed into the
 * markup and checked again by the REST route (includes/blocks/ajax-search.php).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_types  = babl_attr( $babl_a, 'postTypes', array( 'post', 'page' ) );
$babl_taxes  = babl_attr( $babl_a, 'taxonomies', array() );
$babl_signed = babl_ajax_search_sign(
	array(
		'types' => is_array( $babl_types ) ? $babl_types : array(),
		'taxes' => is_array( $babl_taxes ) ? $babl_taxes : array(),
		'count' => babl_attr( $babl_a, 'count', 5 ),
		'thumb' => (bool) babl_attr( $babl_a, 'showThumbs', true ),
	)
);
$babl_cfg    = $babl_signed['cfg'];
$babl_button = babl_choice( babl_attr( $babl_a, 'buttonType', 'icon' ), array( 'icon', 'text', 'none' ), 'icon' );
$babl_shape  = babl_choice( babl_attr( $babl_a, 'shape', 'rounded' ), array( 'rounded', 'pill', 'square' ), 'rounded' );
$babl_min    = max( 2, min( 5, absint( babl_attr( $babl_a, 'minChars', 3 ) ) ) );
$babl_uid    = wp_unique_id( 'babl-as-' );
$babl_label  = __( 'Search', 'bright-addons-blocks-library' );
$babl_ph     = babl_ajax_search_str( $babl_a, 'placeholder' );
$babl_btn_tx = trim( babl_ajax_search_str( $babl_a, 'buttonText', '' ) );
// Without JavaScript the form searches the whole site, or only that type when one type is chosen.
$babl_one    = 1 === count( $babl_cfg['types'] ) && 0 === count( $babl_cfg['taxes'] ) ? $babl_cfg['types'][0] : '';
$babl_data   = array(
	'url'     => esc_url_raw( rest_url( BABL_AJAX_SEARCH_NS . '/search' ) ),
	'cfg'     => $babl_signed['raw'],
	'sig'     => $babl_signed['sig'],
	'min'     => $babl_min,
	'all'     => babl_attr( $babl_a, 'viewAll', true ) ? babl_ajax_search_str( $babl_a, 'viewAllText', '' ) : '',
	'none'    => babl_ajax_search_str( $babl_a, 'noResults', '' ),
	'type'    => $babl_one,
	'loading' => __( 'Searching…', 'bright-addons-blocks-library' ),
	/* translators: %d: number of results. */
	'found'   => __( '%d results found. Use the up and down arrows to browse.', 'bright-addons-blocks-library' ),
	'error'   => __( 'Live results are not available right now. Press Enter to search the site.', 'bright-addons-blocks-library' ),
);
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent'     => 'accent',
		'--babl-as-field'   => 'fieldBg',
		'--babl-as-color'   => 'bodyColor',
		'--babl-as-results' => 'resultsBg',
	)
);
$babl_vars['--babl-as-h'] = max( 36, min( 72, absint( babl_attr( $babl_a, 'height', 52 ) ) ) ) . 'px';
$babl_max                 = absint( babl_attr( $babl_a, 'maxWidth', 0 ) );
if ( $babl_max >= 200 ) {
	$babl_vars['--babl-as-max'] = min( 1200, $babl_max ) . 'px';
}
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-as', 'babl-as--' . $babl_shape ), $babl_vars, array( 'data-babl-as' => wp_json_encode( $babl_data ) ) ) ); ?>>
	<form class="babl-as__form" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
		<div class="babl-as__field">
			<label class="babl-sr-only" for="<?php echo esc_attr( $babl_uid ); ?>"><?php echo esc_html( '' !== trim( $babl_ph ) ? $babl_ph : $babl_label ); ?></label>
			<?php if ( 'icon' !== $babl_button ) : ?>
				<span class="babl-as__lead" aria-hidden="true"><?php babl_the_icon( 'search' ); ?></span>
			<?php endif; ?>
			<input id="<?php echo esc_attr( $babl_uid ); ?>" class="babl-as__input" type="search" name="s" placeholder="<?php echo esc_attr( $babl_ph ); ?>" autocomplete="off" spellcheck="false" maxlength="100" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="<?php echo esc_attr( $babl_uid ); ?>-list">
			<?php if ( '' !== $babl_one ) : ?>
				<input type="hidden" name="post_type" value="<?php echo esc_attr( $babl_one ); ?>">
			<?php endif; ?>
			<span class="babl-as__spinner" aria-hidden="true"></span>
			<?php if ( 'none' !== $babl_button ) : ?>
				<button class="babl-as__btn babl-as__btn--<?php echo esc_attr( 'text' === $babl_button && '' !== $babl_btn_tx ? 'text' : 'icon' ); ?>" type="submit"<?php echo 'text' === $babl_button && '' !== $babl_btn_tx ? '' : ' aria-label="' . esc_attr( $babl_label ) . '"'; ?>>
					<?php if ( 'text' === $babl_button && '' !== $babl_btn_tx ) : ?>
						<?php echo esc_html( $babl_btn_tx ); ?>
					<?php else : ?>
						<?php babl_the_icon( 'search' ); ?>
					<?php endif; ?>
				</button>
			<?php endif; ?>
		</div>
		<div class="babl-as__panel" id="<?php echo esc_attr( $babl_uid ); ?>-list" role="listbox" aria-label="<?php esc_attr_e( 'Search suggestions', 'bright-addons-blocks-library' ); ?>" hidden></div>
		<p class="babl-sr-only babl-as__status" role="status" aria-live="polite"></p>
	</form>
</div>
