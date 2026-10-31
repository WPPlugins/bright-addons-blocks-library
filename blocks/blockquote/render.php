<?php
/**
 * Blockquote – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_variant = babl_choice( babl_attr( $babl_a, 'variant', 'border' ), array( 'border', 'mark', 'card', 'centered', 'pull' ), 'border' );
$babl_align   = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
if ( 'centered' === $babl_variant ) {
	$babl_align = 'center';
}
$babl_quote    = trim( (string) babl_attr( $babl_a, 'quote' ) );
$babl_author   = trim( (string) babl_attr( $babl_a, 'author' ) );
$babl_role     = trim( (string) babl_attr( $babl_a, 'role' ) );
$babl_url      = trim( (string) babl_attr( $babl_a, 'sourceUrl' ) );
$babl_new_tab  = (bool) babl_attr( $babl_a, 'newTab', false );
$babl_icon     = (string) babl_attr( $babl_a, 'icon' );
$babl_has_icon = in_array( $babl_variant, array( 'mark', 'card', 'centered' ), true ) && babl_attr( $babl_a, 'showIcon', true );
$babl_photo    = babl_image( babl_attr( $babl_a, 'photo', array() ), 'thumbnail', 'babl-quote__img', $babl_author );
$babl_has_foot = '' !== $babl_author || '' !== $babl_role || '' !== $babl_photo;

$babl_classes = array( 'babl-quote', 'babl-quote--' . $babl_variant, 'babl-quote--' . $babl_align );
if ( babl_attr( $babl_a, 'dropCap', false ) ) {
	$babl_classes[] = 'has-dropcap';
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-quote-accent' => 'accent',
		'--babl-quote-color'  => 'quoteColor',
		'--babl-quote-author' => 'authorColor',
		'--babl-quote-role'   => 'roleColor',
		'--babl-box-bg'       => 'boxBg',
	)
);
$babl_mark = '<svg class="babl-svg babl-quote__mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 24" width="34" height="24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M0 24V14.4C0 6.2 4.2 1.4 12.6 0l1.6 3.1C9.6 4.6 7.4 7.4 7.2 11.5H13V24H0Zm18.8 0V14.4C18.8 6.2 23 1.4 31.4 0L33 3.1c-4.6 1.5-6.8 4.3-7 8.4h5.8V24H18.8Z"/></svg>';
?>
<figure <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( $babl_has_icon ) : ?>
		<span class="babl-quote__icon" aria-hidden="true">
			<?php
			$babl_icon_svg = '' !== $babl_icon ? babl_icon( $babl_icon ) : '';
			echo wp_kses( '' !== $babl_icon_svg ? $babl_icon_svg : $babl_mark, babl_svg_kses() );
			?>
		</span>
	<?php endif; ?>
	<?php if ( '' !== $babl_quote ) : ?>
		<blockquote class="babl-quote__text"<?php echo $babl_url ? ' cite="' . esc_url( $babl_url ) . '"' : ''; ?>>
			<?php echo wp_kses_post( wpautop( babl_kses( $babl_quote ) ) ); ?>
		</blockquote>
	<?php endif; ?>
	<?php if ( $babl_has_foot ) : ?>
		<figcaption class="babl-quote__footer">
			<?php if ( '' !== $babl_photo ) : ?>
				<span class="babl-quote__photo"><?php echo wp_kses_post( $babl_photo ); ?></span>
			<?php endif; ?>
			<span class="babl-quote__meta">
				<?php if ( '' !== $babl_author ) : ?>
					<cite class="babl-quote__author"><?php echo esc_html( $babl_author ); ?></cite>
				<?php endif; ?>
				<?php if ( '' !== $babl_role ) : ?>
					<span class="babl-quote__role">
						<?php if ( $babl_url ) : ?>
							<a <?php babl_the_href( $babl_url, $babl_new_tab ); ?>><?php echo esc_html( $babl_role ); ?></a>
						<?php else : ?>
							<?php echo esc_html( $babl_role ); ?>
						<?php endif; ?>
					</span>
				<?php endif; ?>
			</span>
		</figcaption>
	<?php endif; ?>
</figure>
