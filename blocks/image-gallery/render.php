<?php
/**
 * Image Gallery – front-end markup. Links point at the full image, so
 * without JavaScript a click simply opens the file; view.js turns
 * "Lightbox" links into an accessible lightbox.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_is_rest = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_list    = babl_attr( $babl_a, 'images', array() );
$babl_list    = is_array( $babl_list ) ? array_slice( $babl_list, 0, 100 ) : array();
$babl_size    = babl_choice( babl_attr( $babl_a, 'imageSize', 'medium_large' ), array( 'thumbnail', 'medium', 'medium_large', 'large', 'full' ), 'medium_large' );
$babl_link_to = babl_choice( babl_attr( $babl_a, 'linkTo', 'lightbox' ), array( 'lightbox', 'file', 'attachment', 'none' ), 'lightbox' );
$babl_source  = babl_choice( babl_attr( $babl_a, 'captionSource', 'none' ), array( 'none', 'caption', 'title', 'alt' ), 'none' );
$babl_cap_pos = babl_choice( babl_attr( $babl_a, 'captionPosition', 'hover' ), array( 'below', 'overlay', 'hover' ), 'hover' );
$babl_ratio   = babl_choice( babl_attr( $babl_a, 'ratio', '1/1' ), array( '1/1', '4/3', '3/2', '16/9', '3/4', 'auto' ), '1/1' );

$babl_clamp = function ( $key, $default, $min, $max ) use ( $babl_a ) {
	$value = babl_attr( $babl_a, $key, $default );
	return is_numeric( $value ) ? (int) max( $min, min( $max, (float) $value ) ) : $default;
};

$babl_layout = babl_choice( babl_attr( $babl_a, 'galLayout', 'grid' ), array( 'grid', 'masonry', 'carousel' ), 'grid' );

// Filter groups: every image remembers the groups it is in (an image can be in several).
$babl_groups = array();
$babl_tags   = array();
if ( babl_attr( $babl_a, 'useFilter', false ) ) {
	$babl_list = array();
	$babl_raw  = babl_attr( $babl_a, 'filterGroups', array() );
	foreach ( is_array( $babl_raw ) ? array_slice( $babl_raw, 0, 20 ) : array() as $babl_gi => $babl_group ) {
		$babl_gname = trim( (string) babl_attr( $babl_group, 'name', '' ) );
		$babl_gimgs = babl_attr( $babl_group, 'images', array() );
		if ( '' === $babl_gname || ! is_array( $babl_gimgs ) || ! $babl_gimgs ) {
			continue;
		}
		$babl_slug                 = 'g' . $babl_gi;
		$babl_groups[ $babl_slug ] = $babl_gname;
		foreach ( array_slice( $babl_gimgs, 0, 100 ) as $babl_gimg ) {
			if ( ! is_array( $babl_gimg ) ) {
				continue;
			}
			$babl_key = ! empty( $babl_gimg['id'] ) ? 'id' . absint( $babl_gimg['id'] ) : 'u' . md5( (string) babl_attr( $babl_gimg, 'url' ) );
			if ( ! isset( $babl_tags[ $babl_key ] ) ) {
				$babl_list[]          = $babl_gimg;
				$babl_tags[ $babl_key ] = array();
			}
			$babl_tags[ $babl_key ][] = $babl_slug;
		}
	}
	$babl_list = array_slice( $babl_list, 0, 100 );
}

// Collect usable images.
$babl_items = array();
foreach ( $babl_list as $babl_image ) {
	if ( ! is_array( $babl_image ) ) {
		continue;
	}
	$babl_key = ! empty( $babl_image['id'] ) ? 'id' . absint( $babl_image['id'] ) : 'u' . md5( (string) babl_attr( $babl_image, 'url' ) );
	$babl_id  = isset( $babl_image['id'] ) ? absint( $babl_image['id'] ) : 0;
	$babl_url = isset( $babl_image['url'] ) ? (string) $babl_image['url'] : '';
	if ( $babl_id && ! wp_attachment_is_image( $babl_id ) ) {
		continue;
	}
	if ( ! $babl_id && '' === $babl_url ) {
		continue;
	}
	$babl_alt = $babl_id ? (string) get_post_meta( $babl_id, '_wp_attachment_image_alt', true ) : (string) babl_attr( $babl_image, 'alt' );
	$babl_cap = '';
	if ( 'caption' === $babl_source ) {
		$babl_cap = $babl_id ? (string) wp_get_attachment_caption( $babl_id ) : (string) babl_attr( $babl_image, 'caption' );
	} elseif ( 'title' === $babl_source && $babl_id ) {
		$babl_cap = (string) get_the_title( $babl_id );
	} elseif ( 'alt' === $babl_source ) {
		$babl_cap = $babl_alt;
	}
	$babl_items[] = array(
		'id'      => $babl_id,
		'url'     => $babl_id ? (string) wp_get_attachment_image_url( $babl_id, 'full' ) : $babl_url,
		'alt'     => $babl_alt,
		'caption' => trim( wp_strip_all_tags( $babl_cap ) ),
		'tags'    => isset( $babl_tags[ $babl_key ] ) ? $babl_tags[ $babl_key ] : array(),
	);
}

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-gal-cap-bg'    => 'captionBg',
		'--babl-gal-cap-color' => 'captionColor',
		'--babl-gal-filter-bg' => 'filterBg',
		'--babl-gal-filter-tx' => 'filterText',
	)
);

$babl_vars['--babl-gal-cols']   = (string) $babl_clamp( 'columns', 3, 1, 6 );
$babl_vars['--babl-gal-cols-m'] = (string) $babl_clamp( 'mobileColumns', 2, 1, 3 );
$babl_vars['--babl-gal-gap']    = $babl_clamp( 'gap', 12, 0, 60 ) . 'px';
$babl_vars['--babl-gal-radius'] = $babl_clamp( 'radius', 12, 0, 40 ) . 'px';
$babl_vars['--babl-gal-ratio']  = $babl_ratio;

$babl_classes = array(
	'babl-gal',
	'babl-gal--cap-' . $babl_cap_pos,
	'babl-gal--hover-' . babl_choice( babl_attr( $babl_a, 'hover', 'zoom' ), array( 'zoom', 'lift', 'grayscale', 'darken', 'none' ), 'zoom' ),
	'auto' === $babl_ratio || 'masonry' === $babl_layout ? 'is-auto' : '',
	'babl-gal--' . $babl_layout,
);

if ( empty( $babl_items ) ) {
	if ( ! $babl_is_rest ) {
		return;
	}
	// Editor only: a friendly placeholder grid.
	$babl_classes[] = 'is-placeholder';
	?>
	<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
		<div class="babl-gal__grid">
			<?php for ( $babl_i = 0; $babl_i < 6; $babl_i++ ) : ?>
				<figure class="babl-gal__item"><span class="babl-gal__media babl-gal__ph babl-gal__ph--<?php echo esc_attr( (string) ( $babl_i % 3 ) ); ?>"><?php babl_the_icon( 'image' ); ?></span></figure>
			<?php endfor; ?>
		</div>
		<p class="babl-gal__hint"><?php esc_html_e( 'Choose images in the block settings (Images → Choose images).', 'bright-addons-blocks-library' ); ?></p>
	</div>
	<?php
	return;
}
$babl_count  = count( $babl_items );
$babl_labels = array(
	'dialog' => __( 'Image viewer', 'bright-addons-blocks-library' ),
	'close'  => __( 'Close', 'bright-addons-blocks-library' ),
	'prev'   => __( 'Previous image', 'bright-addons-blocks-library' ),
	'next'   => __( 'Next image', 'bright-addons-blocks-library' ),
	/* translators: 1: current image number, 2: number of images. Keep %1$s and %2$s. */
	'count'  => __( '%1$s of %2$s', 'bright-addons-blocks-library' ),
);
?>
<?php
$babl_extra = 'lightbox' === $babl_link_to ? array( 'data-labels' => wp_json_encode( $babl_labels ) ) : array();
if ( 'carousel' === $babl_layout ) {
	$babl_extra['data-autoplay'] = babl_attr( $babl_a, 'carouselAutoplay', false ) ? 'true' : 'false';
	$babl_extra['data-interval'] = (string) max( 2000, min( 10000, absint( babl_attr( $babl_a, 'carouselInterval', 4000 ) ) ) );
}
$babl_all = trim( (string) babl_attr( $babl_a, 'allLabel', '' ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, $babl_extra ) ); ?>>
	<?php if ( count( $babl_groups ) > 1 ) : ?>
		<div class="babl-gal__filters babl-gal__filters--<?php echo esc_attr( babl_choice( babl_attr( $babl_a, 'filterAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' ) ); ?>" role="group" aria-label="<?php esc_attr_e( 'Filter the images', 'bright-addons-blocks-library' ); ?>">
			<button type="button" class="babl-gal__filter" data-filter="*" aria-pressed="true"><?php echo esc_html( '' !== $babl_all ? $babl_all : __( 'All', 'bright-addons-blocks-library' ) ); ?></button>
			<?php foreach ( $babl_groups as $babl_slug => $babl_gname ) : ?>
				<button type="button" class="babl-gal__filter" data-filter="<?php echo esc_attr( $babl_slug ); ?>" aria-pressed="false"><?php echo esc_html( $babl_gname ); ?></button>
			<?php endforeach; ?>
		</div>
	<?php endif; ?>
	<ul class="babl-gal__grid" role="list"<?php echo 'carousel' === $babl_layout ? ' tabindex="0" aria-label="' . esc_attr__( 'Image carousel', 'bright-addons-blocks-library' ) . '"' : ''; ?>>
		<?php foreach ( $babl_items as $babl_index => $babl_item ) : ?>
			<?php
			$babl_img = $babl_item['id']
				? wp_get_attachment_image(
					$babl_item['id'],
					$babl_size,
					false,
					array(
						'class'   => 'babl-gal__img',
						'alt'     => $babl_item['alt'],
						'loading' => 'lazy',
					)
				)
				: babl_image( array( 'url' => $babl_item['url'], 'alt' => $babl_item['alt'] ), $babl_size, 'babl-gal__img' );
			if ( ! $babl_img ) {
				continue;
			}
			$babl_href = '';
			if ( 'lightbox' === $babl_link_to || 'file' === $babl_link_to ) {
				$babl_href = $babl_item['url'];
			} elseif ( 'attachment' === $babl_link_to && $babl_item['id'] ) {
				$babl_href = (string) get_attachment_link( $babl_item['id'] );
			}
			$babl_cap = $babl_item['caption'];
			?>
			<li class="babl-gal__item"<?php echo $babl_item['tags'] ? ' data-tags="' . esc_attr( implode( ' ', $babl_item['tags'] ) ) . '"' : ''; ?>>
				<figure class="babl-gal__figure">
					<?php if ( '' !== $babl_href ) : ?>
						<?php if ( 'lightbox' === $babl_link_to ) : ?>
							<?php
							/* translators: 1: image number, 2: number of images. */
							$babl_open = sprintf( __( 'Open image %1$d of %2$d', 'bright-addons-blocks-library' ), $babl_index + 1, $babl_count );
							?>
							<a class="babl-gal__media" href="<?php echo esc_url( $babl_href ); ?>" data-babl-lightbox data-caption="<?php echo esc_attr( $babl_cap ); ?>" data-alt="<?php echo esc_attr( $babl_item['alt'] ); ?>" aria-label="<?php echo esc_attr( '' !== $babl_item['alt'] ? $babl_item['alt'] . ' – ' . $babl_open : $babl_open ); ?>">
						<?php else : ?>
							<a class="babl-gal__media" href="<?php echo esc_url( $babl_href ); ?>">
						<?php endif; ?>
					<?php else : ?>
						<span class="babl-gal__media">
					<?php endif; ?>
						<?php echo wp_kses_post( $babl_img ); ?>
						<?php if ( '' !== $babl_cap && 'below' !== $babl_cap_pos ) : ?>
							<span class="babl-gal__caption babl-gal__caption--on" aria-hidden="true"><?php echo esc_html( $babl_cap ); ?></span>
						<?php endif; ?>
					<?php if ( '' !== $babl_href ) : ?>
						</a>
					<?php else : ?>
						</span>
					<?php endif; ?>
					<?php if ( '' !== $babl_cap ) : ?>
						<figcaption class="babl-gal__caption babl-gal__caption--below<?php echo 'below' !== $babl_cap_pos ? ' babl-sr-only' : ''; ?>"><?php echo esc_html( $babl_cap ); ?></figcaption>
					<?php endif; ?>
				</figure>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php if ( 'carousel' === $babl_layout && babl_attr( $babl_a, 'carouselArrows', true ) ) : ?>
		<div class="babl-gal__nav">
			<button type="button" class="babl-gal__arrow babl-gal__prev" aria-label="<?php esc_attr_e( 'Previous images', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-left' ); ?></button>
			<button type="button" class="babl-gal__arrow babl-gal__next" aria-label="<?php esc_attr_e( 'Next images', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-right' ); ?></button>
		</div>
	<?php endif; ?>
</div>
