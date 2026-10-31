<?php
/**
 * Pros and Cons – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_layout = babl_choice( babl_attr( $babl_a, 'layout', 'side' ), array( 'side', 'stacked' ), 'side' );
$babl_vars   = babl_color_vars(
	$babl_a,
	array(
		'--babl-pros' => 'prosColor',
		'--babl-cons' => 'consColor',
	)
);
$babl_lists = array(
	'pros' => array( babl_attr( $babl_a, 'prosTitle' ), babl_attr( $babl_a, 'pros' ), 'check', 'thumbs-up' ),
	'cons' => array( babl_attr( $babl_a, 'consTitle' ), babl_attr( $babl_a, 'cons' ), 'x', 'alert-circle' ),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-proscons', 'babl-proscons--' . $babl_layout ), $babl_vars ) ); ?>>
	<?php foreach ( $babl_lists as $babl_key => $babl_list ) : ?>
		<?php $babl_points = array_filter( array_map( 'trim', explode( "\n", (string) $babl_list[1] ) ) ); ?>
		<div class="babl-proscons__col babl-proscons__col--<?php echo esc_attr( $babl_key ); ?>">
			<h3 class="babl-proscons__title"><?php babl_the_icon( $babl_list[3] ); ?> <?php echo esc_html( $babl_list[0] ); ?></h3>
			<ul class="babl-proscons__list">
				<?php foreach ( $babl_points as $babl_point ) : ?>
					<li><?php babl_the_icon( $babl_list[2] ); ?><span><?php echo esc_html( $babl_point ); ?></span></li>
				<?php endforeach; ?>
			</ul>
		</div>
	<?php endforeach; ?>
</div>
