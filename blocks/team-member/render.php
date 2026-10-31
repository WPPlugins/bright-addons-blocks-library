<?php
/**
 * Team Member – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_align   = babl_choice( babl_attr( $babl_a, 'contentAlign', 'center' ), array( 'left', 'center', 'right' ), 'center' );
$babl_shape   = babl_choice( babl_attr( $babl_a, 'imageShape', 'rounded' ), array( 'rounded', 'circle', 'square' ), 'rounded' );
$babl_name    = (string) babl_attr( $babl_a, 'name' );
$babl_role    = (string) babl_attr( $babl_a, 'role' );
$babl_bio     = (string) babl_attr( $babl_a, 'bio' );
$babl_socials = is_array( babl_attr( $babl_a, 'socials', array() ) ) ? babl_attr( $babl_a, 'socials', array() ) : array();
$babl_img     = babl_image( babl_attr( $babl_a, 'image', array() ), 'medium_large', 'babl-team__img', $babl_name );
$babl_vars    = babl_color_vars(
	$babl_a,
	array(
		'--babl-name'   => 'nameColor',
		'--babl-role'   => 'roleColor',
		'--babl-box-bg' => 'boxBg',
	)
);
$babl_classes = array( 'babl-team', 'babl-team--' . $babl_align, 'babl-team--' . $babl_shape );
if ( babl_attr( $babl_a, 'boxed', true ) ) {
	$babl_classes[] = 'is-boxed';
}
$babl_networks = array(
	'website'   => array( 'globe', __( 'Website', 'bright-addons-blocks-library' ) ),
	'x'         => array( 'brand-x', 'X' ),
	'linkedin'  => array( 'brand-linkedin', 'LinkedIn' ),
	'facebook'  => array( 'brand-facebook', 'Facebook' ),
	'instagram' => array( 'brand-instagram', 'Instagram' ),
	'github'    => array( 'brand-github', 'GitHub' ),
	'youtube'   => array( 'brand-youtube', 'YouTube' ),
	'dribbble'  => array( 'brand-dribbble', 'Dribbble' ),
	'email'     => array( 'mail', __( 'Email', 'bright-addons-blocks-library' ) ),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<div class="babl-team__media">
		<?php if ( $babl_img ) : ?>
			<?php echo wp_kses_post( $babl_img ); ?>
		<?php else : ?>
			<span class="babl-team__placeholder" aria-hidden="true"><?php babl_the_icon( 'user' ); ?></span>
		<?php endif; ?>
	</div>
	<div class="babl-team__body">
		<?php if ( '' !== $babl_name ) : ?>
			<h3 class="babl-team__name"><?php echo esc_html( $babl_name ); ?></h3>
		<?php endif; ?>
		<?php if ( '' !== $babl_role ) : ?>
			<p class="babl-team__role"><?php echo esc_html( $babl_role ); ?></p>
		<?php endif; ?>
		<?php if ( '' !== $babl_bio ) : ?>
			<p class="babl-team__bio"><?php echo wp_kses_post( babl_text( $babl_bio ) ); ?></p>
		<?php endif; ?>
		<?php if ( $babl_socials ) : ?>
			<ul class="babl-team__social">
				<?php foreach ( $babl_socials as $babl_social ) : ?>
					<?php
					$babl_net = babl_attr( $babl_social, 'network', 'website' );
					$babl_url = trim( (string) babl_attr( $babl_social, 'url' ) );
					if ( ! isset( $babl_networks[ $babl_net ] ) || '' === $babl_url ) {
						continue;
					}
					if ( 'email' === $babl_net && is_email( $babl_url ) ) {
						$babl_url = 'mailto:' . $babl_url;
					}
					?>
					<li>
						<a href="<?php echo esc_url( $babl_url ); ?>" target="_blank" rel="noopener noreferrer">
							<?php babl_the_icon( $babl_networks[ $babl_net ][0] ); ?>
							<span class="babl-sr-only"><?php echo esc_html( $babl_networks[ $babl_net ][1] ); ?></span>
						</a>
					</li>
				<?php endforeach; ?>
			</ul>
		<?php endif; ?>
	</div>
</div>
