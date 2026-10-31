<?php
/**
 * Info Box – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_layout  = babl_choice( babl_attr( $babl_a, 'layout', 'top' ), array( 'top', 'left' ), 'top' );
$babl_align   = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_tag     = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_url     = (string) babl_attr( $babl_a, 'linkUrl' );
$babl_new_tab = (bool) babl_attr( $babl_a, 'newTab', false );
$babl_boxlink = $babl_url && babl_attr( $babl_a, 'boxLink', false );
$babl_classes = array( 'babl-infobox', 'babl-infobox--' . $babl_layout, 'babl-infobox--' . $babl_align );
if ( babl_attr( $babl_a, 'boxed', true ) ) {
	$babl_classes[] = 'is-boxed';
}
if ( babl_attr( $babl_a, 'hoverLift', true ) ) {
	$babl_classes[] = 'has-lift';
}
if ( $babl_boxlink ) {
	$babl_classes[] = 'is-linked';
}
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-icon'    => 'iconColor',
		'--babl-icon-bg' => 'iconBg',
		'--babl-box-bg'  => 'boxBg',
		'--babl-title'   => 'titleColor',
		'--babl-body'    => 'bodyColor',
	)
);
$babl_title = (string) babl_attr( $babl_a, 'title' );
$babl_text  = (string) babl_attr( $babl_a, 'text' );
$babl_badge = babl_tag_badge( babl_attr( $babl_a, 'tagText' ), babl_attr( $babl_a, 'tagStyle', 'none' ), babl_attr( $babl_a, 'tagUrl' ) );
$babl_lt    = (string) babl_attr( $babl_a, 'linkText' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( babl_attr( $babl_a, 'icon' ) ) : ?>
		<span class="babl-infobox__icon"><?php babl_the_icon( babl_attr( $babl_a, 'icon' ) ); ?></span>
	<?php endif; ?>
	<div class="babl-infobox__body">
		<div class="babl-infobox__head">
			<<?php echo esc_html( $babl_tag ); ?> class="babl-infobox__title">
				<?php if ( $babl_boxlink ) : ?>
					<a class="babl-infobox__cover" <?php babl_the_href( $babl_url, $babl_new_tab ); ?>><?php echo esc_html( $babl_title ); ?></a>
				<?php else : ?>
					<?php echo esc_html( $babl_title ); ?>
				<?php endif; ?>
			</<?php echo esc_html( $babl_tag ); ?>>
			<?php echo wp_kses_post( $babl_badge ); ?>
		</div>
		<?php if ( '' !== $babl_text ) : ?>
			<p class="babl-infobox__text"><?php echo wp_kses_post( babl_text( $babl_text ) ); ?></p>
		<?php endif; ?>
		<?php if ( $babl_url && '' !== $babl_lt && ! $babl_boxlink ) : ?>
			<a class="babl-infobox__link" <?php babl_the_href( $babl_url, $babl_new_tab ); ?>><?php echo esc_html( $babl_lt ); ?> <?php babl_the_icon( 'arrow-right' ); ?></a>
		<?php elseif ( $babl_boxlink && '' !== $babl_lt ) : ?>
			<span class="babl-infobox__link" aria-hidden="true"><?php echo esc_html( $babl_lt ); ?> <?php babl_the_icon( 'arrow-right' ); ?></span>
		<?php endif; ?>
	</div>
</div>
