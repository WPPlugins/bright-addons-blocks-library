<?php
/**
 * Testimonial Carousel – front-end markup. A scroll-snap track that works
 * with touch and keyboard; view.js adds arrows, dots and autoplay.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_items = is_array( babl_attr( $babl_a, 'items', array() ) ) ? babl_attr( $babl_a, 'items', array() ) : array();
$babl_per   = max( 1, min( 3, absint( babl_attr( $babl_a, 'perView', 2 ) ) ) );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-card-bg' => 'cardBg',
		'--babl-quote'   => 'quoteColor',
		'--babl-accent'  => 'accent',
	)
);
$babl_vars['--babl-per-view'] = $babl_per;
$babl_extra                   = array(
	'data-autoplay' => babl_attr( $babl_a, 'autoplay', true ) ? 'true' : 'false',
	'data-interval' => (string) max( 2000, absint( babl_attr( $babl_a, 'interval', 5000 ) ) ),
	'role'          => 'region',
	'aria-label'    => __( 'Testimonials', 'bright-addons-blocks-library' ),
);
$babl_limit = min( 2000, absint( babl_attr( $babl_a, 'wordLimit', 0 ) ) );
$babl_more  = trim( (string) babl_attr( $babl_a, 'moreText', '' ) );
$babl_less  = trim( (string) babl_attr( $babl_a, 'lessText', '' ) );
$babl_more  = '' !== $babl_more ? $babl_more : __( 'See more', 'bright-addons-blocks-library' );
$babl_less  = '' !== $babl_less ? $babl_less : __( 'See less', 'bright-addons-blocks-library' );
$babl_star = 'M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z';
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-testi' ), $babl_vars, $babl_extra ) ); ?>>
	<div class="babl-testi__track" tabindex="0">
		<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
			<?php
			$babl_name   = (string) babl_attr( $babl_item, 'name' );
			$babl_rating = max( 0, min( 5, absint( babl_attr( $babl_item, 'rating', 5 ) ) ) );
			$babl_img    = babl_image( babl_attr( $babl_item, 'image', array() ), 'thumbnail', 'babl-testi__avatar', $babl_name );
			?>
			<figure class="babl-testi__card" aria-roledescription="<?php esc_attr_e( 'slide', 'bright-addons-blocks-library' ); ?>">
				<?php if ( babl_attr( $babl_a, 'showRating', true ) && $babl_rating ) : ?>
					<span class="babl-testi__stars" role="img" aria-label="<?php /* translators: %d: number of stars. */ echo esc_attr( sprintf( __( '%d out of 5 stars', 'bright-addons-blocks-library' ), $babl_rating ) ); ?>">
						<?php for ( $babl_s = 0; $babl_s < 5; $babl_s++ ) : ?>
							<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" class="<?php echo $babl_s < $babl_rating ? 'is-on' : ''; ?>"><path d="<?php echo esc_attr( $babl_star ); ?>"/></svg>
						<?php endfor; ?>
					</span>
				<?php endif; ?>
				<?php
				$babl_full  = babl_text( babl_attr( $babl_item, 'quote' ) );
				$babl_plain = trim( wp_strip_all_tags( $babl_full ) );
				$babl_words = '' !== $babl_plain ? preg_split( '/\s+/u', $babl_plain ) : array();
				$babl_cut   = $babl_limit > 0 && count( $babl_words ) > $babl_limit;
				?>
				<blockquote class="babl-testi__quote<?php echo $babl_cut ? ' is-clamped' : ''; ?>">
					<?php if ( $babl_cut ) : ?>
						<p class="babl-testi__short"><?php echo esc_html( implode( ' ', array_slice( $babl_words, 0, $babl_limit ) ) ); ?>&hellip;</p>
						<p class="babl-testi__full" hidden><?php echo wp_kses_post( $babl_full ); ?></p>
						<button type="button" class="babl-testi__more" aria-expanded="false" data-more="<?php echo esc_attr( $babl_more ); ?>" data-less="<?php echo esc_attr( $babl_less ); ?>"><?php echo esc_html( $babl_more ); ?></button>
					<?php else : ?>
						<p><?php echo wp_kses_post( $babl_full ); ?></p>
					<?php endif; ?>
				</blockquote>
				<figcaption class="babl-testi__author">
					<?php if ( $babl_img ) : ?>
						<?php echo wp_kses_post( $babl_img ); ?>
					<?php else : ?>
						<span class="babl-testi__initial" aria-hidden="true"><?php echo esc_html( function_exists( 'mb_substr' ) ? mb_substr( $babl_name, 0, 1 ) : substr( $babl_name, 0, 1 ) ); ?></span>
					<?php endif; ?>
					<span>
						<strong class="babl-testi__name"><?php echo esc_html( $babl_name ); ?></strong>
						<span class="babl-testi__role"><?php echo esc_html( babl_attr( $babl_item, 'role' ) ); ?></span>
					</span>
				</figcaption>
			</figure>
		<?php endforeach; ?>
	</div>
	<?php if ( count( $babl_items ) > $babl_per && ( babl_attr( $babl_a, 'showArrows', true ) || babl_attr( $babl_a, 'showDots', true ) ) ) : ?>
		<div class="babl-testi__nav">
			<?php if ( babl_attr( $babl_a, 'showArrows', true ) ) : ?>
				<button type="button" class="babl-testi__arrow babl-testi__prev" aria-label="<?php esc_attr_e( 'Previous', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-left' ); ?></button>
			<?php endif; ?>
			<?php if ( babl_attr( $babl_a, 'showDots', true ) ) : ?>
				<div class="babl-testi__dots"></div>
			<?php endif; ?>
			<?php if ( babl_attr( $babl_a, 'showArrows', true ) ) : ?>
				<button type="button" class="babl-testi__arrow babl-testi__next" aria-label="<?php esc_attr_e( 'Next', 'bright-addons-blocks-library' ); ?>"><?php babl_the_icon( 'chevron-right' ); ?></button>
			<?php endif; ?>
		</div>
	<?php endif; ?>
</div>
