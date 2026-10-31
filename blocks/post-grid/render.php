<?php
/**
 * Post Grid – latest posts as cards.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_order = babl_choice( babl_attr( $babl_a, 'orderBy', 'date' ), array( 'date', 'modified', 'title', 'comment_count', 'rand' ), 'date' );
$babl_args  = array(
	'post_type'           => 'post',
	'post_status'         => 'publish',
	'posts_per_page'      => max( 1, min( 24, absint( babl_attr( $babl_a, 'count', 3 ) ) ) ),
	'offset'              => absint( babl_attr( $babl_a, 'offset', 0 ) ),
	'orderby'             => $babl_order,
	'order'               => 'title' === $babl_order ? 'ASC' : 'DESC',
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
);
if ( absint( babl_attr( $babl_a, 'category', 0 ) ) ) {
	$babl_args['cat'] = absint( babl_attr( $babl_a, 'category', 0 ) );
}
$babl_query = new WP_Query( $babl_args );
$babl_ratio = babl_choice( babl_attr( $babl_a, 'ratio', '16/10' ), array( '16/10', '4/3', '1/1' ), '16/10' );
$babl_tag   = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-card-bg' => 'cardBg',
		'--babl-accent'  => 'accent',
	)
);
$babl_vars['--babl-cols']  = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 3 ) ) ) );
$babl_vars['--babl-ratio'] = $babl_ratio;
$babl_words                = max( 5, min( 100, absint( babl_attr( $babl_a, 'excerptLength', 18 ) ) ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-posts' ), $babl_vars ) ); ?>>
	<?php if ( $babl_query->have_posts() ) : ?>
		<?php
		while ( $babl_query->have_posts() ) :
			$babl_query->the_post();
			$babl_cats    = get_the_category();
			$babl_minutes = max( 1, (int) ceil( str_word_count( wp_strip_all_tags( get_the_content() ) ) / 200 ) );
			?>
			<article class="babl-posts__card">
				<?php if ( babl_attr( $babl_a, 'showImage', true ) ) : ?>
					<a class="babl-posts__media" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
						<?php if ( has_post_thumbnail() ) : ?>
							<?php the_post_thumbnail( 'medium_large', array( 'class' => 'babl-posts__img', 'loading' => 'lazy' ) ); ?>
						<?php else : ?>
							<span class="babl-posts__ph"><?php babl_the_icon( 'image' ); ?></span>
						<?php endif; ?>
					</a>
				<?php endif; ?>
				<div class="babl-posts__body">
					<?php if ( babl_attr( $babl_a, 'showCategory', true ) && ! empty( $babl_cats ) ) : ?>
						<a class="babl-posts__cat" href="<?php echo esc_url( get_category_link( $babl_cats[0]->term_id ) ); ?>"><?php echo esc_html( $babl_cats[0]->name ); ?></a>
					<?php endif; ?>
					<<?php echo esc_html( $babl_tag ); ?> class="babl-posts__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></<?php echo esc_html( $babl_tag ); ?>>
					<?php if ( babl_attr( $babl_a, 'showMeta', true ) ) : ?>
						<p class="babl-posts__meta">
							<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
							<span aria-hidden="true">·</span>
							<span>
								<?php
								/* translators: %d: minutes needed to read the post. */
								echo esc_html( sprintf( _n( '%d min read', '%d min read', $babl_minutes, 'bright-addons-blocks-library' ), $babl_minutes ) );
								?>
							</span>
						</p>
					<?php endif; ?>
					<?php if ( babl_attr( $babl_a, 'showExcerpt', true ) ) : ?>
						<p class="babl-posts__excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), $babl_words ) ); ?></p>
					<?php endif; ?>
					<?php if ( babl_attr( $babl_a, 'showReadMore', true ) ) : ?>
						<a class="babl-posts__more" href="<?php the_permalink(); ?>"><?php echo esc_html( babl_attr( $babl_a, 'readMoreText' ) ); ?><span class="babl-sr-only"><?php echo esc_html( ': ' . get_the_title() ); ?></span> <?php babl_the_icon( 'arrow-right' ); ?></a>
					<?php endif; ?>
				</div>
			</article>
		<?php endwhile; ?>
		<?php wp_reset_postdata(); ?>
	<?php else : ?>
		<p class="babl-posts__empty"><?php esc_html_e( 'No posts found.', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
</div>
