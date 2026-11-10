<?php

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'card' ), babl_posts_layouts(), 'card' );
$babl_query  = babl_posts_query( $babl_a );
$babl_vars   = babl_posts_vars( $babl_a );

$babl_vars['--babl-cols'] = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 3 ) ) ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-posts', 'babl-posts--' . $babl_layout ), $babl_vars ) ); ?>>
	<?php if ( $babl_query->have_posts() ) : ?>
		<?php
		while ( $babl_query->have_posts() ) :
			$babl_query->the_post();
			echo babl_posts_item( $babl_a, $babl_layout ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		endwhile;
		wp_reset_postdata();
		?>
	<?php else : ?>
		<p class="babl-posts__empty"><?php esc_html_e( 'No posts found.', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
</div>
