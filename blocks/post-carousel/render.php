<?php

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'card' ), array( 'card', 'overlay', 'side', 'minimal' ), 'card' );
$babl_query  = babl_posts_query( $babl_a );
$babl_vars   = array_merge( babl_posts_vars( $babl_a ), babl_carousel_vars( $babl_a, 3 ) );
$babl_extra  = array_merge(
	babl_carousel_attrs( $babl_a ),
	array(
		'role'                 => 'region',
		'aria-roledescription' => __( 'carousel', 'bright-addons-blocks-library' ),
		'aria-label'           => __( 'Posts', 'bright-addons-blocks-library' ),
	)
);
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-pcar', 'babl-posts--' . $babl_layout ), $babl_vars, $babl_extra ) ); ?>>
	<?php if ( $babl_query->have_posts() ) : ?>
		<div class="babl-car__track" tabindex="0">
			<?php
			while ( $babl_query->have_posts() ) :
				$babl_query->the_post();
				echo babl_posts_item( $babl_a, $babl_layout ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			endwhile;
			wp_reset_postdata();
			?>
		</div>
		<?php echo babl_carousel_nav( $babl_a, __( 'Previous posts', 'bright-addons-blocks-library' ), __( 'Next posts', 'bright-addons-blocks-library' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	<?php else : ?>
		<p class="babl-posts__empty"><?php esc_html_e( 'No posts found.', 'bright-addons-blocks-library' ); ?></p>
	<?php endif; ?>
</div>
