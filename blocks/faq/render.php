<?php
/**
 * FAQ Accordion – front-end markup. Uses native <details> elements, so it
 * works without JavaScript. Optional FAQPage schema (JSON-LD).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_items = is_array( babl_attr( $babl_a, 'items', array() ) ) ? babl_attr( $babl_a, 'items', array() ) : array();
$babl_tag   = babl_tag( babl_attr( $babl_a, 'questionTag', 'h3' ), 'h3' );
$babl_icon  = babl_choice( babl_attr( $babl_a, 'iconStyle', 'plus' ), array( 'plus', 'chevron' ), 'plus' );
$babl_style = babl_choice( babl_attr( $babl_a, 'variant', 'cards' ), array( 'cards', 'lines' ), 'cards' );
$babl_group = babl_attr( $babl_a, 'oneAtATime', true ) ? wp_unique_id( 'babl-faq-' ) : '';
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-q'       => 'questionColor',
		'--babl-answer'  => 'answerColor',
		'--babl-icon'    => 'iconColor',
		'--babl-item-bg' => 'itemBg',
	)
);
$babl_schema = array();
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-faq', 'babl-faq--' . $babl_style, 'babl-faq--' . $babl_icon ), $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_i => $babl_item ) : ?>
		<?php
		$babl_q   = (string) babl_attr( $babl_item, 'question' );
		$babl_ans = (string) babl_attr( $babl_item, 'answer' );
		if ( '' === $babl_q ) {
			continue;
		}
		$babl_schema[] = array(
			'@type'          => 'Question',
			'name'           => wp_strip_all_tags( $babl_q ),
			'acceptedAnswer' => array(
				'@type' => 'Answer',
				'text'  => wp_strip_all_tags( $babl_ans ),
			),
		);
		?>
		<details class="babl-faq__item"<?php echo $babl_group ? ' name="' . esc_attr( $babl_group ) . '"' : ''; ?><?php echo ( 0 === $babl_i && babl_attr( $babl_a, 'openFirst', true ) ) ? ' open' : ''; ?>>
			<summary class="babl-faq__q">
				<<?php echo esc_html( $babl_tag ); ?> class="babl-faq__title"><?php echo esc_html( $babl_q ); ?></<?php echo esc_html( $babl_tag ); ?>>
				<span class="babl-faq__icon" aria-hidden="true"></span>
			</summary>
			<div class="babl-faq__a"><?php echo wp_kses_post( wpautop( babl_kses( $babl_ans ) ) ); ?></div>
		</details>
	<?php endforeach; ?>
</div>
<?php if ( $babl_schema && babl_attr( $babl_a, 'schema', true ) ) : ?>
<script type="application/ld+json"><?php echo wp_json_encode( array( '@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => $babl_schema ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG ); ?></script>
<?php endif; ?>
