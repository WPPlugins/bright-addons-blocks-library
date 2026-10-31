<?php
/**
 * Job Listing – open positions with department buttons and location / job type
 * drop-downs. Filtering happens in view.js; without JavaScript every job shows
 * and the filters stay hidden (the editor preview shows them). Helpers live in
 * includes/blocks/job-listing.php.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a    = $attributes;
$babl_rows = babl_attr( $babl_a, 'jobs', array() );
$babl_jobs = array();
foreach ( is_array( $babl_rows ) ? $babl_rows : array() as $babl_row ) {
	if ( ! is_array( $babl_row ) || '' === trim( babl_job_listing_str( $babl_row, 'title', '' ) ) ) {
		continue;
	}
	$babl_job = array();
	foreach ( array( 'title', 'department', 'location', 'type', 'salary', 'summary', 'url' ) as $babl_key ) {
		$babl_job[ $babl_key ] = trim( babl_job_listing_str( $babl_row, $babl_key, '' ) );
	}
	$babl_job['isNew'] = (bool) babl_attr( $babl_row, 'isNew', false );
	$babl_jobs[]       = $babl_job;
}

$babl_preview = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_depts   = array();
$babl_places  = array();
$babl_types   = array();
foreach ( $babl_jobs as $babl_job ) {
	if ( '' !== $babl_job['department'] ) {
		$babl_depts[ babl_job_listing_key( $babl_job['department'] ) ] = $babl_job['department'];
	}
	if ( '' !== $babl_job['location'] ) {
		$babl_places[ babl_job_listing_key( $babl_job['location'] ) ] = $babl_job['location'];
	}
	if ( '' !== $babl_job['type'] ) {
		$babl_types[ babl_job_listing_key( $babl_job['type'] ) ] = $babl_job['type'];
	}
}
$babl_layout   = babl_choice( babl_attr( $babl_a, 'layout', 'list' ), array( 'list', 'cards' ), 'list' );
$babl_tag      = babl_tag( babl_attr( $babl_a, 'titleTag', 'h3' ), 'h3' );
$babl_by_dept  = babl_attr( $babl_a, 'filter', true ) && count( $babl_depts ) > 1;
$babl_by_place = babl_attr( $babl_a, 'locationFilter', true ) && count( $babl_places ) > 1;
$babl_by_type  = babl_attr( $babl_a, 'typeFilter', false ) && count( $babl_types ) > 1;
$babl_count    = babl_attr( $babl_a, 'showCount', true );
$babl_button   = trim( babl_job_listing_str( $babl_a, 'buttonText', '' ) );
$babl_button   = '' !== $babl_button ? $babl_button : __( 'Apply now', 'bright-addons-blocks-library' );
$babl_new      = trim( babl_job_listing_str( $babl_a, 'newLabel', '' ) );
$babl_all      = trim( babl_job_listing_str( $babl_a, 'allLabel', '' ) );
$babl_empty    = trim( babl_job_listing_str( $babl_a, 'emptyText', '' ) );
$babl_hidden   = $babl_preview ? '' : ' hidden';
$babl_total    = count( $babl_jobs );
$babl_vars     = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent'   => 'accent',
		'--babl-card-bg'  => 'cardBg',
		'--babl-jl-title' => 'titleColor',
	)
);
$babl_vars['--babl-cols'] = max( 1, min( 4, absint( babl_attr( $babl_a, 'columns', 3 ) ) ) );
$babl_extra               = array(
	/* translators: %d: number of open jobs. */
	'data-one'  => sprintf( _n( '%d open position', '%d open positions', 1, 'bright-addons-blocks-library' ), 1 ),
	/* translators: %d: number of open jobs. */
	'data-many' => _n( '%d open position', '%d open positions', 2, 'bright-addons-blocks-library' ),
	/* translators: %d: number of open jobs. */
	'data-zero' => sprintf( _n( '%d open position', '%d open positions', 0, 'bright-addons-blocks-library' ), 0 ),
);
?>
<div <?php echo wp_kses_data( babl_wrapper( array( 'babl-jl', 'babl-jl--' . $babl_layout ), $babl_vars, $babl_extra ) ); ?>>
	<?php if ( ! $babl_jobs ) : ?>
		<p class="babl-jl__none"><?php echo esc_html( '' !== $babl_empty ? $babl_empty : __( 'No open positions right now.', 'bright-addons-blocks-library' ) ); ?></p>
	<?php else : ?>
		<?php if ( $babl_by_dept || $babl_by_place || $babl_by_type || $babl_count ) : ?>
			<div class="babl-jl__filters">
				<?php if ( $babl_by_dept ) : ?>
					<div class="babl-jl__chips" role="group" aria-label="<?php esc_attr_e( 'Filter by team', 'bright-addons-blocks-library' ); ?>"<?php echo esc_attr( $babl_hidden ); ?>>
						<button type="button" class="babl-jl__chip" data-filter="" aria-pressed="true"><?php echo esc_html( '' !== $babl_all ? $babl_all : __( 'All teams', 'bright-addons-blocks-library' ) ); ?></button>
						<?php foreach ( $babl_depts as $babl_key => $babl_label ) : ?>
							<button type="button" class="babl-jl__chip" data-filter="<?php echo esc_attr( $babl_key ); ?>" aria-pressed="false"><?php echo esc_html( $babl_label ); ?></button>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>
				<?php if ( $babl_by_place || $babl_by_type ) : ?>
					<div class="babl-jl__selects"<?php echo esc_attr( $babl_hidden ); ?>>
						<?php if ( $babl_by_place ) : ?>
							<label class="babl-jl__field">
								<span class="babl-sr-only"><?php esc_html_e( 'Location', 'bright-addons-blocks-library' ); ?></span>
								<select class="babl-jl__select" data-select="location">
									<option value=""><?php esc_html_e( 'All locations', 'bright-addons-blocks-library' ); ?></option>
									<?php foreach ( $babl_places as $babl_key => $babl_label ) : ?>
										<option value="<?php echo esc_attr( $babl_key ); ?>"><?php echo esc_html( $babl_label ); ?></option>
									<?php endforeach; ?>
								</select>
							</label>
						<?php endif; ?>
						<?php if ( $babl_by_type ) : ?>
							<label class="babl-jl__field">
								<span class="babl-sr-only"><?php esc_html_e( 'Job type', 'bright-addons-blocks-library' ); ?></span>
								<select class="babl-jl__select" data-select="type">
									<option value=""><?php esc_html_e( 'All job types', 'bright-addons-blocks-library' ); ?></option>
									<?php foreach ( $babl_types as $babl_key => $babl_label ) : ?>
										<option value="<?php echo esc_attr( $babl_key ); ?>"><?php echo esc_html( $babl_label ); ?></option>
									<?php endforeach; ?>
								</select>
							</label>
						<?php endif; ?>
					</div>
				<?php endif; ?>
				<?php if ( $babl_count ) : ?>
					<p class="babl-jl__count" aria-live="polite">
						<?php
						/* translators: %d: number of open jobs. */
						echo esc_html( sprintf( _n( '%d open position', '%d open positions', $babl_total, 'bright-addons-blocks-library' ), $babl_total ) );
						?>
					</p>
				<?php endif; ?>
			</div>
		<?php endif; ?>
		<ul class="babl-jl__items">
			<?php foreach ( $babl_jobs as $babl_job ) : ?>
				<li class="babl-jl__job" data-department="<?php echo esc_attr( babl_job_listing_key( $babl_job['department'] ) ); ?>" data-location="<?php echo esc_attr( babl_job_listing_key( $babl_job['location'] ) ); ?>" data-type="<?php echo esc_attr( babl_job_listing_key( $babl_job['type'] ) ); ?>">
					<div class="babl-jl__info">
						<div class="babl-jl__head">
							<<?php echo esc_html( $babl_tag ); ?> class="babl-jl__title"><?php echo esc_html( $babl_job['title'] ); ?></<?php echo esc_html( $babl_tag ); ?>>
							<?php if ( $babl_job['isNew'] && '' !== $babl_new ) : ?>
								<span class="babl-tag babl-tag--new"><?php echo esc_html( $babl_new ); ?></span>
							<?php endif; ?>
						</div>
						<ul class="babl-jl__meta">
							<?php if ( '' !== $babl_job['department'] ) : ?>
								<li><?php babl_the_icon( 'users' ); ?><span><?php echo esc_html( $babl_job['department'] ); ?></span></li>
							<?php endif; ?>
							<?php if ( '' !== $babl_job['location'] ) : ?>
								<li><?php babl_the_icon( 'map-pin' ); ?><span><?php echo esc_html( $babl_job['location'] ); ?></span></li>
							<?php endif; ?>
							<?php if ( '' !== $babl_job['type'] ) : ?>
								<li><?php babl_the_icon( 'clock' ); ?><span><?php echo esc_html( $babl_job['type'] ); ?></span></li>
							<?php endif; ?>
							<?php if ( '' !== $babl_job['salary'] ) : ?>
								<li><?php babl_the_icon( 'wallet' ); ?><span><?php echo esc_html( $babl_job['salary'] ); ?></span></li>
							<?php endif; ?>
						</ul>
						<?php if ( '' !== $babl_job['summary'] ) : ?>
							<p class="babl-jl__summary"><?php echo esc_html( $babl_job['summary'] ); ?></p>
						<?php endif; ?>
					</div>
					<?php if ( '' !== $babl_job['url'] ) : ?>
						<a class="babl-btn babl-jl__apply" <?php babl_the_href( $babl_job['url'], (bool) babl_attr( $babl_a, 'newTab', false ) ); ?>><?php echo esc_html( $babl_button ); ?><span class="babl-sr-only"><?php echo esc_html( ': ' . $babl_job['title'] ); ?></span> <?php babl_the_icon( 'arrow-right' ); ?></a>
					<?php endif; ?>
				</li>
			<?php endforeach; ?>
		</ul>
		<p class="babl-jl__none" hidden><?php echo esc_html( '' !== $babl_empty ? $babl_empty : __( 'No open positions match.', 'bright-addons-blocks-library' ) ); ?></p>
	<?php endif; ?>
</div>
