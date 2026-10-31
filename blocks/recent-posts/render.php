<?php
/**
 * Recent Posts – a compact list of posts with small images, numbers or titles only.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_type  = sanitize_key( babl_recent_posts_str( $babl_a, 'postType', 'post' ) );
$babl_type  = array_key_exists( $babl_type, babl_recent_posts_types() ) ? $babl_type : 'post';
$babl_order = babl_choice( babl_attr( $babl_a, 'orderBy', 'date' ), array( 'date', 'modified', 'comment_count', 'title', 'rand' ), 'date' );
$babl_count = max( 1, min( 20, absint( babl_attr( $babl_a, 'count', 5 ) ) ) );
$babl_skip  = ( babl_attr( $babl_a, 'excludeCurrent', true ) && is_singular() ) ? (int) get_queried_object_id() : 0;
$babl_args  = array(
	'post_type'           => $babl_type,
	'post_status'         => 'publish',
	'posts_per_page'      => $babl_count,
	'orderby'             => $babl_order,
	'order'               => 'title' === $babl_order ? 'ASC' : 'DESC',
	'offset'              => min( 20, absint( babl_attr( $babl_a, 'offset', 0 ) ) ),
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
	'has_password'        => false,
);
if ( $babl_skip ) {
	$babl_args['post__not_in'] = array( $babl_skip ); // phpcs:ignore WordPressVIPMinimum.Performance.WPQueryParams.PostNotIn_post__not_in -- One ID, the post being viewed.
}
$babl_cats = babl_attr( $babl_a, 'categories', array() );
if ( 'post' === $babl_type && is_array( $babl_cats ) ) {
	$babl_cats = array_values( array_filter( array_map( 'absint', $babl_cats ) ) );
	if ( $babl_cats ) {
		$babl_args['category__in'] = array_slice( $babl_cats, 0, 50 );
	}
}
$babl_query = new WP_Query( $babl_args );
$babl_style = babl_choice( babl_attr( $babl_a, 'variant', 'thumb-left' ), array( 'thumb-left', 'thumb-right', 'numbered', 'plain' ), 'thumb-left' );
$babl_shape = babl_choice( babl_attr( $babl_a, 'thumbShape', 'rounded' ), array( 'rounded', 'square', 'circle' ), 'rounded' );
$babl_tag   = babl_tag( babl_attr( $babl_a, 'titleTag', 'h4' ), 'h4' );
$babl_lines = min( 4, absint( babl_attr( $babl_a, 'titleLines', 2 ) ) );
$babl_meta  = babl_attr( $babl_a, 'meta', array( 'date' ) );
$babl_meta  = is_array( $babl_meta ) ? array_intersect( $babl_meta, array( 'date', 'category', 'author', 'comments' ) ) : array();
$babl_dfmt  = babl_choice( babl_attr( $babl_a, 'dateFormat', 'site' ), array( 'site', 'relative' ), 'site' );
$babl_thumb = in_array( $babl_style, array( 'thumb-left', 'thumb-right' ), true );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-rp-title' => 'titleColor',
		'--babl-rp-meta'  => 'metaColor',
		'--babl-accent'   => 'accent',
		'--babl-rp-line'  => 'lineColor',
	)
);
$babl_vars['--babl-cols']     = max( 1, min( 3, absint( babl_attr( $babl_a, 'columns', 1 ) ) ) );
$babl_vars['--babl-rp-thumb'] = max( 40, min( 140, absint( babl_attr( $babl_a, 'thumbSize', 72 ) ) ) ) . 'px';
if ( $babl_lines ) {
	$babl_vars['--babl-rp-lines'] = $babl_lines;
}
$babl_classes = array(
	'babl-rp',
	'babl-rp--' . $babl_style,
	'babl-rp--' . $babl_shape,
	babl_attr( $babl_a, 'dividers', true ) ? 'babl-rp--lines' : '',
	$babl_lines ? 'babl-rp--clamp' : '',
);
$babl_tags  = array(
	'time' => array( 'datetime' => true ),
	'span' => array(
		'class'       => true,
		'aria-hidden' => true,
	),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( $babl_query->have_posts() ) : ?>
		<ul class="babl-rp__list">
			<?php
			$babl_n = 0;
			while ( $babl_query->have_posts() ) :
				$babl_query->the_post();
				++$babl_n;
				$babl_title = get_the_title();
				$babl_title = '' !== $babl_title ? $babl_title : __( '(no title)', 'bright-addons-blocks-library' );
				$babl_line  = babl_recent_posts_meta( $babl_meta, $babl_dfmt );
				?>
				<li class="babl-rp__item">
					<?php if ( 'numbered' === $babl_style ) : ?>
						<span class="babl-rp__num" aria-hidden="true"><?php echo esc_html( number_format_i18n( $babl_n ) ); ?></span>
					<?php elseif ( $babl_thumb ) : ?>
						<a class="babl-rp__thumb" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
							<?php if ( has_post_thumbnail() ) : ?>
								<?php the_post_thumbnail( 'thumbnail', array( 'loading' => 'lazy', 'alt' => '' ) ); ?>
							<?php else : ?>
								<span class="babl-rp__ph"><?php babl_the_icon( 'image' ); ?></span>
							<?php endif; ?>
						</a>
					<?php endif; ?>
					<div class="babl-rp__body">
						<<?php echo esc_html( $babl_tag ); ?> class="babl-rp__title"><a href="<?php the_permalink(); ?>"><?php echo esc_html( wp_strip_all_tags( $babl_title ) ); ?></a></<?php echo esc_html( $babl_tag ); ?>>
						<?php if ( '' !== $babl_line ) : ?>
							<div class="babl-rp__meta"><?php echo wp_kses( $babl_line, $babl_tags ); ?></div>
						<?php endif; ?>
					</div>
				</li>
			<?php endwhile; ?>
		</ul>
		<?php wp_reset_postdata(); ?>
	<?php elseif ( '' !== trim( babl_recent_posts_str( $babl_a, 'emptyText', '' ) ) ) : ?>
		<p class="babl-rp__empty"><?php echo esc_html( babl_attr( $babl_a, 'emptyText', '' ) ); ?></p>
	<?php endif; ?>
</div>
