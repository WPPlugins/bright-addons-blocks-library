<?php
/**
 * Event Card – upcoming events as cards or a list, with optional Event schema.
 * Dates are read and shown in the site time zone (includes/blocks/event-card.php).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_events  = babl_event_card_events( $babl_a );
$babl_preview = babl_event_card_is_preview();
$babl_layout  = babl_choice( babl_attr( $babl_a, 'layout', 'grid' ), array( 'grid', 'list' ), 'grid' );
$babl_tag     = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_img     = (bool) babl_attr( $babl_a, 'showImage', true );
$babl_time    = (bool) babl_attr( $babl_a, 'showTime', true );
$babl_vars    = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent'   => 'accent',
		'--babl-card-bg'  => 'cardBg',
		'--babl-ev-title' => 'titleColor',
	)
);
$babl_vars['--babl-cols'] = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 2 ) ) ) );
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-ev', 'babl-ev--' . $babl_layout ), $babl_vars ) ); ?>>
	<?php if ( ! $babl_events ) : ?>
		<?php if ( '' !== trim( babl_event_card_str( $babl_a, 'emptyText', '' ) ) ) : ?>
			<p class="babl-ev__empty"><?php babl_the_icon( 'calendar' ); ?> <?php echo esc_html( babl_attr( $babl_a, 'emptyText', '' ) ); ?></p>
		<?php endif; ?>
	<?php else : ?>
		<?php foreach ( $babl_events as $babl_ev ) : ?>
			<?php
			$babl_row    = $babl_ev['row'];
			$babl_url    = trim( babl_event_card_str( $babl_row, 'url', '' ) );
			$babl_online = (bool) babl_attr( $babl_row, 'online', false );
			$babl_place  = trim( babl_event_card_str( $babl_row, 'location', '' ) );
			$babl_badge  = trim( babl_event_card_str( $babl_row, 'badge', '' ) );
			$babl_desc   = trim( babl_event_card_str( $babl_row, 'description', '' ) );
			$babl_btn    = trim( babl_event_card_str( $babl_row, 'buttonText', '' ) );
			$babl_pic    = $babl_img ? babl_image( babl_attr( $babl_row, 'image', array() ), 'medium_large', 'babl-ev__img', $babl_ev['title'] ) : '';
			list( $babl_date, $babl_hours ) = babl_event_card_lines( $babl_ev, $babl_time );
			$babl_cls = 'babl-ev__card' . ( '' !== $babl_pic ? ' has-image' : '' ) . ( $babl_ev['past'] ? ' is-past' : '' );
			?>
			<article class="<?php echo esc_attr( $babl_cls ); ?>">
				<?php if ( '' !== $babl_pic ) : ?>
					<div class="babl-ev__media"><?php echo wp_kses_post( $babl_pic ); ?></div>
				<?php endif; ?>
				<?php if ( $babl_ev['start'] ) : ?>
					<time class="babl-ev__date" datetime="<?php echo esc_attr( wp_date( 'c', $babl_ev['start'] ) ); ?>">
						<span class="babl-ev__month"><?php echo esc_html( wp_date( 'M', $babl_ev['start'] ) ); ?></span>
						<span class="babl-ev__day"><?php echo esc_html( wp_date( 'j', $babl_ev['start'] ) ); ?></span>
					</time>
				<?php endif; ?>
				<div class="babl-ev__body">
					<?php if ( '' !== $babl_badge || ( $babl_ev['past'] && $babl_preview ) ) : ?>
						<div class="babl-ev__badges">
							<?php if ( '' !== $babl_badge ) : ?>
								<span class="babl-ev__badge"><?php echo esc_html( $babl_badge ); ?></span>
							<?php endif; ?>
							<?php if ( $babl_ev['past'] && $babl_preview ) : ?>
								<span class="babl-ev__badge babl-ev__badge--past"><?php esc_html_e( 'Past event', 'bright-addons-blocks-library' ); ?></span>
							<?php endif; ?>
						</div>
					<?php endif; ?>
					<?php if ( '' !== $babl_ev['title'] ) : ?>
						<<?php echo esc_html( $babl_tag ); ?> class="babl-ev__title">
							<?php if ( '' !== $babl_url ) : ?>
								<a href="<?php echo esc_url( $babl_url ); ?>"><?php echo esc_html( $babl_ev['title'] ); ?></a>
							<?php else : ?>
								<?php echo esc_html( $babl_ev['title'] ); ?>
							<?php endif; ?>
						</<?php echo esc_html( $babl_tag ); ?>>
					<?php endif; ?>
					<ul class="babl-ev__meta">
						<?php if ( '' !== $babl_date ) : ?>
							<li><?php babl_the_icon( 'calendar' ); ?><span><?php echo esc_html( $babl_date ); ?></span></li>
						<?php endif; ?>
						<?php if ( '' !== $babl_hours ) : ?>
							<li><?php babl_the_icon( 'clock' ); ?><span><?php echo esc_html( $babl_hours ); ?></span></li>
						<?php endif; ?>
						<?php if ( '' !== $babl_place || $babl_online ) : ?>
							<li><?php babl_the_icon( $babl_online ? 'monitor' : 'map-pin' ); ?><span><?php echo esc_html( '' !== $babl_place ? $babl_place : __( 'Online', 'bright-addons-blocks-library' ) ); ?></span></li>
						<?php endif; ?>
					</ul>
					<?php if ( '' !== $babl_desc ) : ?>
						<p class="babl-ev__desc"><?php echo wp_kses_post( babl_text( $babl_desc ) ); ?></p>
					<?php endif; ?>
					<?php if ( '' !== $babl_url && '' !== $babl_btn ) : ?>
						<a class="babl-btn babl-ev__button" href="<?php echo esc_url( $babl_url ); ?>"><?php echo esc_html( $babl_btn ); ?><span class="babl-sr-only"><?php echo esc_html( ': ' . $babl_ev['title'] ); ?></span> <?php babl_the_icon( 'arrow-right' ); ?></a>
					<?php endif; ?>
				</div>
			</article>
		<?php endforeach; ?>
	<?php endif; ?>
</div>
<?php
$babl_schema = ( $babl_events && babl_attr( $babl_a, 'schema', false ) && ! $babl_preview ) ? babl_event_card_schema( $babl_events ) : array();
if ( $babl_schema ) :
	?>
<script type="application/ld+json"><?php echo wp_json_encode( $babl_schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG ); ?></script>
<?php endif; ?>
