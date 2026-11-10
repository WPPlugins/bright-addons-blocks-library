<?php

defined( 'ABSPATH' ) || exit;

add_filter( 'babl_editor_sources', 'babl_posts_editor_sources', 20 );
add_action( 'init', 'babl_posts_register_style', 5 );

function babl_posts_register_style() {
	wp_register_style( 'babl-posts', BABL_URL . 'assets/css/posts.css', array( 'babl-common' ), BABL_VERSION );
}

function babl_posts_editor_sources( $sources ) {
	$types = array();
	foreach ( babl_posts_types() as $value => $label ) {
		$types[] = array(
			'value' => $value,
			'label' => $label,
		);
	}
	$sources['postTypes'] = $types;

	$terms = array();
	foreach ( babl_posts_types() as $type => $type_label ) {
		foreach ( get_object_taxonomies( $type, 'objects' ) as $tax ) {
			if ( ! $tax->public || 'post_format' === $tax->name ) {
				continue;
			}
			$list = get_terms(
				array(
					'taxonomy'   => $tax->name,
					'hide_empty' => false,
					'number'     => 100,
				)
			);
			if ( is_wp_error( $list ) ) {
				continue;
			}
			foreach ( $list as $term ) {
				$key           = $tax->name . ':' . $term->term_id;
				$terms[ $key ] = array(
					'value' => $key,
					'label' => $type_label . ' › ' . $tax->labels->singular_name . ': ' . $term->name,
					'type'  => $type,
				);
			}
		}
	}
	$sources['postTerms'] = array_values( $terms );
	return $sources;
}

function babl_posts_types() {
	$out = array();
	foreach ( get_post_types( array( 'public' => true ), 'objects' ) as $slug => $type ) {
		if ( 'attachment' === $slug || ! is_post_type_viewable( $type ) ) {
			continue;
		}
		$out[ $slug ] = $type->labels->name;
	}
	return $out;
}

function babl_posts_query( $a, $max = 24 ) {
	$types = babl_posts_types();
	$type  = (string) babl_attr( $a, 'postType', 'post' );
	$type  = isset( $types[ $type ] ) ? $type : 'post';
	$order = babl_choice( babl_attr( $a, 'orderBy', 'date' ), array( 'date', 'modified', 'title', 'comment_count', 'rand', 'menu_order' ), 'date' );
	$args  = array(
		'post_type'           => $type,
		'post_status'         => 'publish',
		'posts_per_page'      => max( 1, min( $max, absint( babl_attr( $a, 'count', 3 ) ) ) ),
		'offset'              => min( 50, absint( babl_attr( $a, 'offset', 0 ) ) ),
		'orderby'             => $order,
		'order'               => in_array( $order, array( 'title', 'menu_order' ), true ) ? 'ASC' : 'DESC',
		'ignore_sticky_posts' => true,
		'no_found_rows'       => true,
	);

	$tax_query = array();
	$terms     = babl_attr( $a, 'terms', array() );
	foreach ( is_array( $terms ) ? $terms : array() as $key ) {
		$parts = explode( ':', (string) $key );
		if ( 2 !== count( $parts ) || ! taxonomy_exists( $parts[0] ) || ! is_object_in_taxonomy( $type, $parts[0] ) ) {
			continue;
		}
		$tax_query[ $parts[0] ][] = absint( $parts[1] );
	}
	if ( 'post' === $type && absint( babl_attr( $a, 'category', 0 ) ) ) {
		$tax_query['category'][] = absint( babl_attr( $a, 'category', 0 ) );
	}
	if ( $tax_query ) {
		$args['tax_query'] = array( 'relation' => 'AND' ); // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
		foreach ( $tax_query as $tax => $ids ) {
			$args['tax_query'][] = array(
				'taxonomy' => $tax,
				'field'    => 'term_id',
				'terms'    => array_unique( $ids ),
			);
		}
	}
	$skip = babl_attr( $a, 'excludeCurrent', true ) && is_singular() ? (int) get_queried_object_id() : 0;
	if ( $skip ) {
		++$args['posts_per_page'];
	}
	$query = new WP_Query( $args );
	if ( $skip ) {
		$posts = array();
		foreach ( $query->posts as $post ) {
			if ( (int) $post->ID !== $skip ) {
				$posts[] = $post;
			}
		}
		$query->posts      = array_slice( $posts, 0, $args['posts_per_page'] - 1 );
		$query->post_count = count( $query->posts );
	}
	return $query;
}

function babl_posts_label() {
	$type = get_post_type();
	foreach ( get_object_taxonomies( $type, 'objects' ) as $tax ) {
		if ( ! $tax->public || 'post_format' === $tax->name || ( 'post' === $type && 'category' !== $tax->name ) ) {
			continue;
		}
		$terms = get_the_terms( get_the_ID(), $tax->name );
		if ( $terms && ! is_wp_error( $terms ) ) {
			return $terms[0];
		}
	}
	return null;
}

function babl_posts_layouts() {
	return array( 'card', 'overlay', 'side', 'minimal', 'featured' );
}

function babl_posts_item( $a, $layout ) {
	$tag     = babl_tag( babl_attr( $a, 'titleTag', 'h3' ), 'h3' );
	$words   = max( 5, min( 100, absint( babl_attr( $a, 'excerptLength', 18 ) ) ) );
	$image   = 'minimal' !== $layout && babl_attr( $a, 'showImage', true );
	$label   = babl_attr( $a, 'showCategory', true ) ? babl_posts_label() : null;
	$minutes = max( 1, (int) ceil( str_word_count( wp_strip_all_tags( get_the_content() ) ) / 200 ) );
	$size    = 'overlay' === $layout ? 'large' : 'medium_large';
	ob_start();
	?>
	<article class="babl-posts__card">
		<?php if ( $image ) : ?>
			<a class="babl-posts__media" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
				<?php if ( has_post_thumbnail() ) : ?>
					<?php the_post_thumbnail( $size, array( 'class' => 'babl-posts__img', 'loading' => 'lazy' ) ); ?>
				<?php else : ?>
					<span class="babl-posts__ph"><?php babl_the_icon( 'image' ); ?></span>
				<?php endif; ?>
			</a>
		<?php endif; ?>
		<div class="babl-posts__body">
			<?php if ( $label ) : ?>
				<a class="babl-posts__cat" href="<?php echo esc_url( (string) get_term_link( $label ) ); ?>"><?php echo esc_html( $label->name ); ?></a>
			<?php endif; ?>
			<<?php echo esc_html( $tag ); ?> class="babl-posts__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></<?php echo esc_html( $tag ); ?>>
			<?php if ( babl_attr( $a, 'showMeta', true ) ) : ?>
				<p class="babl-posts__meta">
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
					<?php if ( babl_attr( $a, 'showAuthor', false ) ) : ?>
						<span aria-hidden="true">·</span>
						<span><?php the_author(); ?></span>
					<?php endif; ?>
					<span aria-hidden="true">·</span>
					<span>
						<?php
						/* translators: %d: minutes needed to read the post. */
						echo esc_html( sprintf( _n( '%d min read', '%d min read', $minutes, 'bright-addons-blocks-library' ), $minutes ) );
						?>
					</span>
				</p>
			<?php endif; ?>
			<?php if ( babl_attr( $a, 'showExcerpt', true ) && 'overlay' !== $layout ) : ?>
				<p class="babl-posts__excerpt"><?php echo esc_html( wp_trim_words( get_the_excerpt(), $words ) ); ?></p>
			<?php endif; ?>
			<?php if ( babl_attr( $a, 'showReadMore', true ) ) : ?>
				<a class="babl-posts__more" href="<?php the_permalink(); ?>"><?php echo esc_html( babl_attr( $a, 'readMoreText', __( 'Read more', 'bright-addons-blocks-library' ) ) ); ?><span class="babl-sr-only"><?php echo esc_html( ': ' . get_the_title() ); ?></span> <?php babl_the_icon( 'arrow-right' ); ?></a>
			<?php endif; ?>
		</div>
		<?php if ( 'overlay' === $layout ) : ?>
			<a class="babl-posts__cover" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true"></a>
		<?php endif; ?>
	</article>
	<?php
	return ob_get_clean();
}

function babl_posts_vars( $a ) {
	$vars = babl_color_vars(
		$a,
		array(
			'--babl-card-bg'    => 'cardBg',
			'--babl-accent'     => 'accent',
			'--babl-post-title' => 'titleColor',
		)
	);
	$vars['--babl-ratio'] = babl_choice( babl_attr( $a, 'ratio', '16/10' ), array( '16/10', '4/3', '1/1', '3/4', '16/9' ), '16/10' );
	$vars['--babl-gap']   = min( 60, absint( babl_attr( $a, 'gap', 24 ) ) ) . 'px';
	return $vars;
}
