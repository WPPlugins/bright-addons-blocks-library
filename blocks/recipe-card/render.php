<?php
/**
 * Recipe Card – times, ingredients to tick off, steps, notes, a print button
 * and Recipe schema. Helpers live in includes/blocks/recipe-card.php.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_uid     = wp_unique_id( 'babl-rc-' );
$babl_preview = defined( 'REST_REQUEST' ) && REST_REQUEST;
$babl_title   = trim( babl_recipe_card_str( $babl_a, 'title', '' ) );
$babl_desc    = trim( babl_recipe_card_str( $babl_a, 'description', '' ) );
$babl_tag     = babl_tag( babl_attr( $babl_a, 'titleTag', 'h2' ), 'h2' );
$babl_pos     = babl_choice( babl_attr( $babl_a, 'imagePosition', 'top' ), array( 'top', 'side' ), 'top' );
$babl_media   = babl_attr( $babl_a, 'image', array() );
$babl_img     = babl_image( $babl_media, 'large', 'babl-rc__img', $babl_title );
$babl_img_url = '' !== $babl_img ? babl_recipe_card_image_url( $babl_media ) : '';
$babl_times   = array(
	'prep' => babl_recipe_card_minutes( babl_attr( $babl_a, 'prepTime', 0 ) ),
	'cook' => babl_recipe_card_minutes( babl_attr( $babl_a, 'cookTime', 0 ) ),
	'rest' => babl_recipe_card_minutes( babl_attr( $babl_a, 'restTime', 0 ) ),
);
$babl_times['total'] = $babl_times['prep'] + $babl_times['cook'] + $babl_times['rest'];

$babl_label = static function ( $key, $fallback ) use ( $babl_a ) {
	$value = trim( babl_recipe_card_str( $babl_a, $key, '' ) );
	return '' !== $value ? $value : $fallback;
};
$babl_meta  = array();
if ( $babl_times['prep'] ) {
	$babl_meta[] = array( 'clock', $babl_label( 'labelPrep', __( 'Prep', 'bright-addons-blocks-library' ) ), babl_recipe_card_readable( $babl_times['prep'] ) );
}
if ( $babl_times['cook'] ) {
	$babl_meta[] = array( 'flame', $babl_label( 'labelCook', __( 'Cook', 'bright-addons-blocks-library' ) ), babl_recipe_card_readable( $babl_times['cook'] ) );
}
if ( $babl_times['rest'] ) {
	$babl_meta[] = array( 'hourglass', $babl_label( 'restLabel', __( 'Extra', 'bright-addons-blocks-library' ) ), babl_recipe_card_readable( $babl_times['rest'] ) );
}
if ( $babl_times['total'] && count( $babl_meta ) > 1 ) {
	$babl_meta[] = array( 'timer', $babl_label( 'labelTotal', __( 'Total', 'bright-addons-blocks-library' ) ), babl_recipe_card_readable( $babl_times['total'] ) );
}
$babl_servings = trim( babl_recipe_card_str( $babl_a, 'servings', '' ) );
if ( '' !== $babl_servings ) {
	$babl_meta[] = array( 'users', $babl_label( 'labelServings', __( 'Servings', 'bright-addons-blocks-library' ) ), $babl_servings );
}
$babl_cal = absint( babl_attr( $babl_a, 'calories', 0 ) );
if ( $babl_cal ) {
	/* translators: %d: calories per serving. */
	$babl_meta[] = array( 'zap', $babl_label( 'labelCalories', __( 'Calories', 'bright-addons-blocks-library' ) ), sprintf( __( '%d kcal', 'bright-addons-blocks-library' ), $babl_cal ) );
}
$babl_levels = array(
	'easy'   => __( 'Easy', 'bright-addons-blocks-library' ),
	'medium' => __( 'Medium', 'bright-addons-blocks-library' ),
	'hard'   => __( 'Hard', 'bright-addons-blocks-library' ),
);
$babl_level  = babl_recipe_card_str( $babl_a, 'difficulty', '' );
if ( isset( $babl_levels[ $babl_level ] ) ) {
	$babl_meta[] = array( 'chef-hat', __( 'Difficulty', 'bright-addons-blocks-library' ), $babl_levels[ $babl_level ] );
}
$babl_tags = array_filter( array( trim( babl_recipe_card_str( $babl_a, 'course', '' ) ), trim( babl_recipe_card_str( $babl_a, 'cuisine', '' ) ) ) );

$babl_ingredients = array();
$babl_plain       = array();
foreach ( (array) babl_attr( $babl_a, 'ingredients', array() ) as $babl_row ) {
	$babl_text = is_array( $babl_row ) ? trim( babl_recipe_card_str( $babl_row, 'text', '' ) ) : '';
	if ( '' === $babl_text ) {
		continue;
	}
	$babl_group         = (bool) babl_attr( $babl_row, 'isGroup', false );
	$babl_ingredients[] = array(
		'text'  => $babl_text,
		'group' => $babl_group,
	);
	if ( ! $babl_group ) {
		$babl_plain[] = wp_strip_all_tags( $babl_text );
	}
}

$babl_steps = array();
foreach ( (array) babl_attr( $babl_a, 'steps', array() ) as $babl_row ) {
	$babl_text = is_array( $babl_row ) ? trim( babl_recipe_card_str( $babl_row, 'text', '' ) ) : '';
	if ( '' === $babl_text ) {
		continue;
	}
	$babl_photo   = babl_attr( $babl_row, 'image', array() );
	$babl_steps[] = array(
		'name'   => trim( wp_strip_all_tags( babl_recipe_card_str( $babl_row, 'name', '' ) ) ),
		'text'   => wp_strip_all_tags( $babl_text ),
		'photo'  => $babl_photo,
		'image'  => babl_recipe_card_image_url( $babl_photo ),
		'anchor' => $babl_uid . '-step-' . ( count( $babl_steps ) + 1 ),
	);
}

$babl_notes = trim( babl_recipe_card_str( $babl_a, 'notes', '' ) );
$babl_tick  = (bool) babl_attr( $babl_a, 'tick', true );
$babl_print = (bool) babl_attr( $babl_a, 'print', true );
$babl_ptext = $babl_label( 'printText', __( 'Print recipe', 'bright-addons-blocks-library' ) );
$babl_vars  = babl_color_vars(
	$babl_a,
	array(
		'--babl-accent'     => 'accent',
		'--babl-card-bg'    => 'cardBg',
		'--babl-rc-meta-bg' => 'metaBg',
	)
);
$babl_class = array( 'babl-rc', 'babl-rc--img-' . $babl_pos, '' !== $babl_img ? 'has-image' : '' );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_class, $babl_vars ) ); ?>>
	<article class="babl-rc__card" aria-labelledby="<?php echo esc_attr( $babl_uid ); ?>-title">
		<div class="babl-rc__head">
			<?php if ( '' !== $babl_img ) : ?>
				<div class="babl-rc__media"><?php echo wp_kses_post( $babl_img ); ?></div>
			<?php endif; ?>
			<div class="babl-rc__intro">
				<?php if ( $babl_tags ) : ?>
					<p class="babl-rc__tags">
						<?php foreach ( $babl_tags as $babl_t ) : ?>
							<span class="babl-rc__tag"><?php echo esc_html( $babl_t ); ?></span>
						<?php endforeach; ?>
					</p>
				<?php endif; ?>
				<?php if ( '' !== $babl_title ) : ?>
					<<?php echo esc_html( $babl_tag ); ?> class="babl-rc__title" id="<?php echo esc_attr( $babl_uid ); ?>-title"><?php echo esc_html( $babl_title ); ?></<?php echo esc_html( $babl_tag ); ?>>
				<?php endif; ?>
				<?php if ( '' !== $babl_desc ) : ?>
					<p class="babl-rc__desc"><?php echo esc_html( $babl_desc ); ?></p>
				<?php endif; ?>
				<?php if ( $babl_print ) : ?>
					<button type="button" class="babl-btn babl-btn--outline babl-rc__print" data-babl-rc-print<?php echo $babl_preview ? '' : ' hidden'; ?>><?php babl_the_icon( 'printer' ); ?><span><?php echo esc_html( $babl_ptext ); ?></span></button>
				<?php endif; ?>
			</div>
		</div>

		<?php if ( $babl_meta ) : ?>
			<dl class="babl-rc__meta">
				<?php foreach ( $babl_meta as $babl_m ) : ?>
					<div class="babl-rc__meta-item">
						<span class="babl-rc__meta-icon" aria-hidden="true"><?php babl_the_icon( $babl_m[0] ); ?></span>
						<dt><?php echo esc_html( $babl_m[1] ); ?></dt>
						<dd><?php echo esc_html( $babl_m[2] ); ?></dd>
					</div>
				<?php endforeach; ?>
			</dl>
		<?php endif; ?>

		<?php if ( $babl_ingredients || $babl_steps ) : ?>
			<div class="babl-rc__body">
				<?php if ( $babl_ingredients ) : ?>
					<section class="babl-rc__ingredients" aria-labelledby="<?php echo esc_attr( $babl_uid ); ?>-ing">
						<h3 class="babl-rc__h" id="<?php echo esc_attr( $babl_uid ); ?>-ing"><?php echo esc_html( $babl_label( 'ingredientsTitle', __( 'Ingredients', 'bright-addons-blocks-library' ) ) ); ?></h3>
						<ul class="babl-rc__list<?php echo $babl_tick ? ' is-tick' : ''; ?>">
							<?php foreach ( $babl_ingredients as $babl_i => $babl_item ) : ?>
								<?php if ( $babl_item['group'] ) : ?>
									<li class="babl-rc__group"><?php echo esc_html( $babl_item['text'] ); ?></li>
								<?php elseif ( $babl_tick ) : ?>
									<li class="babl-rc__ingredient">
										<input type="checkbox" id="<?php echo esc_attr( $babl_uid . '-i' . $babl_i ); ?>" class="babl-rc__check">
										<label for="<?php echo esc_attr( $babl_uid . '-i' . $babl_i ); ?>"><?php echo esc_html( $babl_item['text'] ); ?></label>
									</li>
								<?php else : ?>
									<li class="babl-rc__ingredient"><?php echo esc_html( $babl_item['text'] ); ?></li>
								<?php endif; ?>
							<?php endforeach; ?>
						</ul>
					</section>
				<?php endif; ?>
				<?php if ( $babl_steps ) : ?>
					<section class="babl-rc__steps" aria-labelledby="<?php echo esc_attr( $babl_uid ); ?>-steps">
						<h3 class="babl-rc__h" id="<?php echo esc_attr( $babl_uid ); ?>-steps"><?php echo esc_html( $babl_label( 'stepsTitle', __( 'Instructions', 'bright-addons-blocks-library' ) ) ); ?></h3>
						<ol class="babl-rc__step-list">
							<?php foreach ( $babl_steps as $babl_step ) : ?>
								<li class="babl-rc__step" id="<?php echo esc_attr( $babl_step['anchor'] ); ?>">
									<?php if ( '' !== $babl_step['name'] ) : ?>
										<strong class="babl-rc__step-name"><?php echo esc_html( $babl_step['name'] ); ?></strong>
									<?php endif; ?>
									<span class="babl-rc__step-text"><?php echo esc_html( $babl_step['text'] ); ?></span>
									<?php
									$babl_step_img = babl_image( $babl_step['photo'], 'medium_large', 'babl-rc__step-img', '' !== $babl_step['name'] ? $babl_step['name'] : $babl_title );
									if ( '' !== $babl_step_img ) :
										?>
										<span class="babl-rc__step-media"><?php echo wp_kses_post( $babl_step_img ); ?></span>
									<?php endif; ?>
								</li>
							<?php endforeach; ?>
						</ol>
					</section>
				<?php endif; ?>
			</div>
		<?php endif; ?>

		<?php if ( '' !== trim( wp_strip_all_tags( $babl_notes ) ) ) : ?>
			<aside class="babl-rc__notes" aria-labelledby="<?php echo esc_attr( $babl_uid ); ?>-notes">
				<h3 class="babl-rc__h" id="<?php echo esc_attr( $babl_uid ); ?>-notes"><?php babl_the_icon( 'lightbulb' ); ?><span><?php echo esc_html( $babl_label( 'notesTitle', __( 'Notes', 'bright-addons-blocks-library' ) ) ); ?></span></h3>
				<div class="babl-rc__notes-text"><?php echo wp_kses_post( wpautop( babl_kses( $babl_notes ) ) ); ?></div>
			</aside>
		<?php endif; ?>
	</article>
</div>
<?php
$babl_schema = ( babl_attr( $babl_a, 'schema', true ) && ! $babl_preview ) ? babl_recipe_card_schema( $babl_a, $babl_times, $babl_plain, $babl_steps, $babl_img_url ) : array();
if ( $babl_schema ) :
	?>
<script type="application/ld+json"><?php echo wp_json_encode( $babl_schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP ); ?></script>
<?php endif; ?>
