<?php
/**
 * Tag Icon Box – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a        = $attributes;
$babl_position = babl_choice( babl_attr( $babl_a, 'iconPosition', 'left' ), array( 'left', 'top', 'right' ), 'left' );
$babl_align    = babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' );
$babl_tag      = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_title    = trim( (string) babl_attr( $babl_a, 'title' ) );
$babl_desc     = trim( (string) babl_attr( $babl_a, 'description' ) );
$babl_icon     = (string) babl_attr( $babl_a, 'icon' );
$babl_url      = trim( (string) babl_attr( $babl_a, 'linkUrl' ) );
$babl_new_tab  = (bool) babl_attr( $babl_a, 'newTab', false );
$babl_linked   = '' !== $babl_url && '' !== $babl_title;
$babl_lines    = min( 8, absint( babl_attr( $babl_a, 'maxLines', 0 ) ) );
$babl_tag_text = trim( (string) babl_attr( $babl_a, 'tagText' ) );
$babl_has_tag  = babl_attr( $babl_a, 'showTag', true ) && '' !== $babl_tag_text;
$babl_tag_pos  = babl_choice( babl_attr( $babl_a, 'tagPosition', 'after' ), array( 'after', 'before', 'above' ), 'after' );
$babl_tag_sty  = babl_choice( babl_attr( $babl_a, 'tagStyle', 'free' ), array( 'free', 'pro', 'new', 'hot', 'custom' ), 'free' );
$babl_tag_url  = trim( (string) babl_attr( $babl_a, 'tagUrl' ) );

$babl_classes = array( 'babl-tib', 'babl-tib--icon-' . $babl_position, 'babl-tib--' . $babl_align, 'babl-tib--tag-' . $babl_tag_pos );
if ( babl_attr( $babl_a, 'boxed', true ) ) {
	$babl_classes[] = 'is-boxed';
}
if ( babl_attr( $babl_a, 'hoverLift', true ) ) {
	$babl_classes[] = 'has-lift';
}
if ( $babl_linked ) {
	$babl_classes[] = 'is-linked';
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-icon'       => 'iconColor',
		'--babl-icon-bg'    => 'iconBg',
		'--babl-box-bg'     => 'boxBg',
		'--babl-title'      => 'titleColor',
		'--babl-body'       => 'bodyColor',
		'--babl-tag-color'  => 'tagColor',
		'--babl-tag-bg'     => 'tagBg',
		'--babl-tag-border' => 'tagBorder',
	)
);
if ( $babl_lines ) {
	$babl_vars['--babl-lines'] = (string) $babl_lines;
	$babl_classes[]            = 'has-clamp';
}

$babl_badge = '';
if ( $babl_has_tag ) {
	if ( 'custom' === $babl_tag_sty ) {
		$babl_badge_class = 'babl-tag babl-tib__tag babl-tib__tag--custom';
		$babl_badge       = $babl_tag_url
			? '<a class="' . esc_attr( $babl_badge_class ) . '" href="' . esc_url( $babl_tag_url ) . '">' . esc_html( $babl_tag_text ) . '</a>'
			: '<span class="' . esc_attr( $babl_badge_class ) . '">' . esc_html( $babl_tag_text ) . '</span>';
	} else {
		$babl_badge = babl_tag_badge( $babl_tag_text, $babl_tag_sty, $babl_tag_url, 'babl-tib__tag' );
	}
}
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( '' !== babl_icon( $babl_icon ) ) : ?>
		<span class="babl-tib__icon"><?php babl_the_icon( $babl_icon ); ?></span>
	<?php endif; ?>
	<div class="babl-tib__body">
		<?php if ( $babl_has_tag && 'above' === $babl_tag_pos ) : ?>
			<div class="babl-tib__eyebrow"><?php echo wp_kses_post( $babl_badge ); ?></div>
		<?php endif; ?>
		<?php if ( '' !== $babl_title || ( $babl_has_tag && 'above' !== $babl_tag_pos ) ) : ?>
			<div class="babl-tib__head">
				<?php if ( $babl_has_tag && 'before' === $babl_tag_pos ) : ?>
					<?php echo wp_kses_post( $babl_badge ); ?>
				<?php endif; ?>
				<?php if ( '' !== $babl_title ) : ?>
					<<?php echo esc_html( $babl_tag ); ?> class="babl-tib__title">
						<?php if ( $babl_linked ) : ?>
							<a class="babl-tib__cover" <?php babl_the_href( $babl_url, $babl_new_tab ); ?>><?php echo esc_html( $babl_title ); ?></a>
						<?php else : ?>
							<?php echo esc_html( $babl_title ); ?>
						<?php endif; ?>
					</<?php echo esc_html( $babl_tag ); ?>>
				<?php endif; ?>
				<?php if ( $babl_has_tag && 'after' === $babl_tag_pos ) : ?>
					<?php echo wp_kses_post( $babl_badge ); ?>
				<?php endif; ?>
			</div>
		<?php endif; ?>
		<?php if ( '' !== $babl_desc ) : ?>
			<p class="babl-tib__text"><?php echo wp_kses_post( babl_text( $babl_desc ) ); ?></p>
		<?php endif; ?>
	</div>
</div>
