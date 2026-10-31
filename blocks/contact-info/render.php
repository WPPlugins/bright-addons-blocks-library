<?php
/**
 * Contact Info – front-end markup.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_items  = babl_attr( $babl_a, 'items', array() );
$babl_items  = is_array( $babl_items ) ? $babl_items : array();
$babl_cols   = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 1 ) ) ) );
$babl_ipos   = babl_choice( babl_attr( $babl_a, 'iconPosition', 'left' ), array( 'left', 'top' ), 'left' );
$babl_lpos   = babl_choice( babl_attr( $babl_a, 'labelPosition', 'above' ), array( 'above', 'inline', 'hidden' ), 'above' );
$babl_align  = 'top' === $babl_ipos ? babl_choice( babl_attr( $babl_a, 'contentAlign', 'left' ), array( 'left', 'center', 'right' ), 'left' ) : 'left';
$babl_types  = array(
	'address'  => 'map-pin',
	'phone'    => 'phone',
	'email'    => 'mail',
	'hours'    => 'clock',
	'website'  => 'globe',
	'whatsapp' => 'brand-whatsapp',
	'custom'   => 'info',
);
$babl_classes = array( 'babl-ci', 'babl-ci--cols-' . $babl_cols, 'babl-ci--icon-' . $babl_ipos, 'babl-ci--label-' . $babl_lpos, 'babl-ci--' . $babl_align );
if ( babl_attr( $babl_a, 'dividers', false ) ) {
	$babl_classes[] = 'has-lines';
}
if ( babl_attr( $babl_a, 'boxed', false ) ) {
	$babl_classes[] = 'is-boxed';
}
$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-icon'     => 'iconColor',
		'--babl-icon-bg'  => 'iconBg',
		'--babl-ci-label' => 'labelColor',
		'--babl-ci-value' => 'valueColor',
		'--babl-ci-line'  => 'lineColor',
		'--babl-box-bg'   => 'boxBg',
	)
);

?>
<ul <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php foreach ( $babl_items as $babl_item ) : ?>
		<?php
		if ( ! is_array( $babl_item ) ) {
			continue;
		}
		$babl_type  = (string) babl_attr( $babl_item, 'type', 'custom' );
		$babl_type  = isset( $babl_types[ $babl_type ] ) ? $babl_type : 'custom';
		$babl_value = trim( (string) babl_attr( $babl_item, 'value' ) );
		$babl_label = trim( (string) babl_attr( $babl_item, 'label' ) );
		if ( '' === $babl_value && '' === $babl_label ) {
			continue;
		}
		$babl_mode = babl_choice( babl_attr( $babl_item, 'linkMode', 'auto' ), array( 'auto', 'custom', 'none' ), 'auto' );
		$babl_url  = '';
		if ( 'auto' === $babl_mode ) {
			$babl_url = babl_contact_info_link( $babl_type, $babl_value );
		} elseif ( 'custom' === $babl_mode ) {
			$babl_url = trim( (string) babl_attr( $babl_item, 'url' ) );
		}
		$babl_external = 'auto' === $babl_mode && in_array( $babl_type, array( 'website', 'whatsapp', 'address' ), true );
		$babl_icon     = (string) babl_attr( $babl_item, 'icon' );
		$babl_icon     = '' !== babl_icon( $babl_icon ) ? $babl_icon : $babl_types[ $babl_type ];
		?>
		<li class="<?php echo esc_attr( 'babl-ci__item babl-ci__item--' . $babl_type ); ?>">
			<span class="babl-ci__icon" aria-hidden="true"><?php babl_the_icon( $babl_icon ); ?></span>
			<span class="babl-ci__body">
				<?php if ( '' !== $babl_label ) : ?>
					<span class="<?php echo esc_attr( 'hidden' === $babl_lpos ? 'babl-ci__label babl-sr-only' : 'babl-ci__label' ); ?>"><?php echo esc_html( $babl_label ); ?></span>
				<?php endif; ?>
				<?php if ( '' !== $babl_value ) : ?>
					<span class="babl-ci__value">
						<?php if ( '' !== $babl_url ) : ?>
							<a href="<?php echo esc_url( $babl_url, array( 'http', 'https', 'tel', 'mailto', 'sms' ) ); ?>"<?php echo $babl_external ? ' target="_blank" rel="noopener noreferrer"' : ''; ?>><?php echo wp_kses_post( nl2br( esc_html( $babl_value ) ) ); ?></a>
						<?php else : ?>
							<?php echo wp_kses_post( nl2br( esc_html( $babl_value ) ) ); ?>
						<?php endif; ?>
					</span>
				<?php endif; ?>
			</span>
		</li>
	<?php endforeach; ?>
</ul>
