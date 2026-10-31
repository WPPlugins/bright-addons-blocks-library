<?php
/**
 * Star Rating – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_max    = max( 1, min( 10, absint( babl_attr( $babl_a, 'max', 5 ) ) ) );
$babl_rating = max( 0, min( $babl_max, (float) babl_attr( $babl_a, 'rating', 0 ) ) );
$babl_align  = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_label  = (string) babl_attr( $babl_a, 'label' );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-star'       => 'starColor',
		'--babl-star-empty' => 'emptyColor',
		'--babl-label'      => 'labelColor',
	)
);
$babl_vars['--babl-star-size'] = max( 8, min( 96, absint( babl_attr( $babl_a, 'size', 24 ) ) ) ) . 'px';
/* translators: 1: rating, 2: maximum rating. */
$babl_sr = sprintf( __( 'Rated %1$s out of %2$s', 'bright-addons-blocks-library' ), number_format_i18n( $babl_rating, 1 ), number_format_i18n( $babl_max ) );
$babl_path = 'M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z';
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-rating', 'babl-rating--' . $babl_align ), $babl_vars ) ); ?>>
	<span class="babl-rating__stars" role="img" aria-label="<?php echo esc_attr( $babl_sr ); ?>">
		<?php for ( $babl_i = 1; $babl_i <= $babl_max; $babl_i++ ) : ?>
			<?php $babl_fill = max( 0, min( 1, $babl_rating - ( $babl_i - 1 ) ) ) * 100; ?>
			<span class="babl-rating__star" style="<?php echo esc_attr( '--babl-fill:' . $babl_fill . '%' ); ?>">
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="<?php echo esc_attr( $babl_path ); ?>"/></svg>
				<svg class="babl-rating__on" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="<?php echo esc_attr( $babl_path ); ?>"/></svg>
			</span>
		<?php endfor; ?>
	</span>
	<?php if ( babl_attr( $babl_a, 'showNumber', true ) ) : ?>
		<span class="babl-rating__number" aria-hidden="true"><?php echo esc_html( number_format_i18n( $babl_rating, 1 ) ); ?></span>
	<?php endif; ?>
	<?php if ( '' !== $babl_label ) : ?>
		<span class="babl-rating__label"><?php echo esc_html( $babl_label ); ?></span>
	<?php endif; ?>
</div>
