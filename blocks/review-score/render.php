<?php
/**
 * Review Score Box – front-end markup. The overall score is the average of the criteria.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a        = $attributes;
$babl_criteria = is_array( babl_attr( $babl_a, 'criteria', array() ) ) ? babl_attr( $babl_a, 'criteria', array() ) : array();
$babl_max      = (float) babl_choice( (int) babl_attr( $babl_a, 'maxScore', 10 ), array( 5, 10, 100 ), 10 );
$babl_scores   = array();
foreach ( $babl_criteria as $babl_c ) {
	$babl_scores[] = max( 0, min( $babl_max, (float) babl_attr( $babl_c, 'score', 0 ) ) );
}
$babl_overall = $babl_scores ? array_sum( $babl_scores ) / count( $babl_scores ) : 0;
$babl_dec     = 100 === (int) $babl_max ? 0 : 1;
$babl_vars    = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent' => 'accent',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_vars['--babl-score'] = round( $babl_overall / $babl_max * 100, 2 ) . '%';
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-review' ), $babl_vars ) ); ?>>
	<div class="babl-review__head">
		<div class="babl-review__ring" role="img" aria-label="<?php /* translators: 1: score, 2: maximum score. */ echo esc_attr( sprintf( __( 'Score %1$s out of %2$s', 'bright-addons-blocks-library' ), number_format_i18n( $babl_overall, $babl_dec ), number_format_i18n( $babl_max ) ) ); ?>">
			<span class="babl-review__score"><?php echo esc_html( number_format_i18n( $babl_overall, $babl_dec ) ); ?></span>
		</div>
		<div>
			<p class="babl-review__title"><?php echo esc_html( babl_attr( $babl_a, 'title' ) ); ?></p>
			<p class="babl-review__verdict"><?php echo esc_html( babl_attr( $babl_a, 'verdict' ) ); ?></p>
		</div>
	</div>
	<ul class="babl-review__list">
		<?php foreach ( $babl_criteria as $babl_i => $babl_c ) : ?>
			<li>
				<span class="babl-review__row">
					<span><?php echo esc_html( babl_attr( $babl_c, 'label' ) ); ?></span>
					<strong><?php echo esc_html( number_format_i18n( $babl_scores[ $babl_i ], $babl_dec ) ); ?></strong>
				</span>
				<span class="babl-review__bar"><span style="<?php echo esc_attr( 'width:' . round( $babl_scores[ $babl_i ] / $babl_max * 100, 2 ) . '%' ); ?>"></span></span>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php if ( '' !== (string) babl_attr( $babl_a, 'summary' ) ) : ?>
		<p class="babl-review__summary"><?php echo wp_kses_post( babl_text( babl_attr( $babl_a, 'summary' ) ) ); ?></p>
	<?php endif; ?>
</div>
