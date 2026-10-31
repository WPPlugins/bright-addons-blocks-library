<?php
/**
 * PDF Viewer – the browser's own PDF viewer in an iframe, with a title bar.
 * view.js swaps in a card with open and download buttons on browsers that
 * cannot show PDFs inside a page (most phones).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_source = babl_choice( babl_attr( $babl_a, 'fileSource', 'media' ), array( 'media', 'url' ), 'media' );
$babl_url    = '';
$babl_name   = '';
$babl_bytes  = 0;

if ( 'url' === $babl_source ) {
	$babl_url = esc_url_raw( trim( (string) babl_attr( $babl_a, 'url', '' ) ), array( 'http', 'https' ) );
	if ( '' !== $babl_url ) {
		$babl_name = sanitize_text_field( rawurldecode( wp_basename( (string) wp_parse_url( $babl_url, PHP_URL_PATH ) ) ) );
	}
} else {
	$babl_file = babl_attr( $babl_a, 'file', array() );
	$babl_file = is_array( $babl_file ) ? $babl_file : array();
	$babl_id   = isset( $babl_file['id'] ) ? absint( $babl_file['id'] ) : 0;
	if ( $babl_id && 'application/pdf' === get_post_mime_type( $babl_id ) ) {
		$babl_url  = (string) wp_get_attachment_url( $babl_id );
		$babl_name = get_the_title( $babl_id );
		$babl_path = get_attached_file( $babl_id );
		if ( $babl_path && is_readable( $babl_path ) ) {
			$babl_bytes = (int) filesize( $babl_path );
		}
	} elseif ( ! empty( $babl_file['url'] ) ) {
		$babl_url  = esc_url_raw( (string) $babl_file['url'], array( 'http', 'https' ) );
		$babl_name = sanitize_text_field( wp_basename( (string) wp_parse_url( $babl_url, PHP_URL_PATH ) ) );
	}
}

if ( '' === $babl_url ) {
	if ( current_user_can( 'edit_posts' ) ) {
		?>
		<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-pdf', 'babl-pdf--empty' ) ) ); ?>>
			<span class="babl-pdf__empty-icon"><?php babl_the_icon( 'file-text' ); ?></span>
			<p class="babl-pdf__empty-title"><?php esc_html_e( 'PDF Viewer', 'bright-addons-blocks-library' ); ?></p>
			<p class="babl-pdf__empty-text"><?php esc_html_e( 'Choose a PDF from the Media Library or paste its address in the block settings.', 'bright-addons-blocks-library' ); ?></p>
		</div>
		<?php
	}
	return;
}

$babl_title = trim( (string) babl_attr( $babl_a, 'title', '' ) );
$babl_title = '' !== $babl_title ? $babl_title : $babl_name;
$babl_page  = max( 1, min( 9999, absint( babl_attr( $babl_a, 'page', 1 ) ) ) );
$babl_zoom  = babl_choice( (string) babl_attr( $babl_a, 'zoom', 'page-width' ), array( 'page-width', 'page-fit', '100', '' ), 'page-width' );

// Viewer hints after "#": understood by Chrome, Edge and Firefox; others ignore them.
$babl_hints = array( 'page=' . $babl_page );
if ( '' !== $babl_zoom ) {
	$babl_hints[] = 'zoom=' . $babl_zoom;
	if ( 'page-width' === $babl_zoom ) {
		$babl_hints[] = 'view=FitH';
	} elseif ( 'page-fit' === $babl_zoom ) {
		$babl_hints[] = 'view=Fit';
	}
}
if ( ! babl_attr( $babl_a, 'toolbar', true ) ) {
	$babl_hints[] = 'toolbar=0';
}
$babl_viewer = strtok( $babl_url, '#' ) . '#' . implode( '&', $babl_hints );
$babl_size   = ( 'media' === $babl_source && babl_attr( $babl_a, 'showSize', true ) && $babl_bytes > 0 ) ? size_format( $babl_bytes, 1 ) : '';
$babl_header = (bool) babl_attr( $babl_a, 'header', true );
$babl_open   = trim( (string) babl_attr( $babl_a, 'openText', '' ) );
$babl_down   = trim( (string) babl_attr( $babl_a, 'downloadText', '' ) );
$babl_dlname = sanitize_file_name( '' !== $babl_name ? $babl_name : $babl_title );
if ( '' !== $babl_dlname && '.pdf' !== strtolower( substr( $babl_dlname, -4 ) ) ) {
	$babl_dlname .= '.pdf';
}
$babl_vars                    = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent'     => 'accent',
		'--babl-pdf-bar'    => 'barBg',
		'--babl-pdf-title'  => 'titleColor',
		'--babl-pdf-viewer' => 'boxBg',
	)
);
$babl_vars['--babl-pdf-height'] = max( 240, min( 1400, absint( babl_attr( $babl_a, 'height', 680 ) ) ) ) . 'px';
$babl_fallback                  = (string) babl_attr( $babl_a, 'fallbackText', '' );

// Prints the open and download buttons.
$babl_actions = function ( $open, $down, $url, $dlname, $extra = '' ) {
	if ( '' === $open && '' === $down ) {
		return;
	}
	?>
	<span class="babl-pdf__actions <?php echo esc_attr( $extra ); ?>">
		<?php if ( '' !== $open ) : ?>
			<a class="babl-pdf__btn babl-pdf__btn--open" href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noopener"><?php babl_the_icon( 'external-link' ); ?><span><?php echo esc_html( $open ); ?></span></a>
		<?php endif; ?>
		<?php if ( '' !== $down ) : ?>
			<a class="babl-pdf__btn babl-pdf__btn--download" href="<?php echo esc_url( $url ); ?>" download="<?php echo esc_attr( $dlname ); ?>"><?php babl_the_icon( 'download' ); ?><span><?php echo esc_html( $down ); ?></span></a>
		<?php endif; ?>
	</span>
	<?php
};
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-pdf' ), $babl_vars, array( 'data-phones' => 'buttons' === babl_attr( $babl_a, 'phones', 'auto' ) ? 'buttons' : 'auto' ) ) ); ?>>
	<?php if ( $babl_header ) : ?>
		<div class="babl-pdf__bar">
			<span class="babl-pdf__icon"><?php babl_the_icon( 'file-text' ); ?></span>
			<span class="babl-pdf__name">
				<span class="babl-pdf__title"><?php echo esc_html( $babl_title ); ?></span>
				<?php if ( '' !== $babl_size ) : ?>
					<span class="babl-pdf__meta">
						<?php
						/* translators: %s: file size, for example 1.2 MB. */
						echo esc_html( sprintf( __( 'PDF, %s', 'bright-addons-blocks-library' ), $babl_size ) );
						?>
					</span>
				<?php endif; ?>
			</span>
			<?php $babl_actions( $babl_open, $babl_down, $babl_url, $babl_dlname ); ?>
		</div>
	<?php endif; ?>
	<div class="babl-pdf__frame">
		<iframe class="babl-pdf__iframe" src="<?php echo esc_url( $babl_viewer ); ?>" title="<?php echo esc_attr( $babl_title ); ?>" loading="lazy"></iframe>
		<div class="babl-pdf__fallback" hidden>
			<span class="babl-pdf__fallback-icon"><?php babl_the_icon( 'file-text' ); ?></span>
			<?php if ( ! $babl_header && '' !== $babl_title ) : ?>
				<p class="babl-pdf__fallback-title"><?php echo esc_html( $babl_title ); ?></p>
			<?php endif; ?>
			<p class="babl-pdf__fallback-text"><?php echo esc_html( $babl_fallback ); ?></p>
			<?php
			$babl_actions(
				'' !== $babl_open ? $babl_open : __( 'Open PDF', 'bright-addons-blocks-library' ),
				'' !== $babl_down ? $babl_down : __( 'Download', 'bright-addons-blocks-library' ),
				$babl_url,
				$babl_dlname
			);
			?>
		</div>
	</div>
	<?php if ( ! $babl_header ) : ?>
		<?php $babl_actions( $babl_open, $babl_down, $babl_url, $babl_dlname, 'babl-pdf__actions--foot' ); ?>
	<?php endif; ?>
</div>
