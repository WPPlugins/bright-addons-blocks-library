<?php
/**
 * Form – front-end markup. Works without JavaScript (normal POST to
 * admin-post.php, then back to this page with a status); view.js adds ajax
 * submit and inline errors. Recipients and other settings are never printed:
 * the handler reads them from the saved block (includes/blocks/form.php).
 *
 * @package BrightAddonsBlocksLibrary
 * @var array    $attributes Block attributes.
 * @var WP_Block $block      Block instance.
 */

defined( 'ABSPATH' ) || exit;

$babl_a      = $attributes;
$babl_fields = babl_form_fields( $babl_a );
$babl_hash   = babl_form_hash( $babl_a );
$babl_uid    = wp_unique_id( 'babl-fm-' );
$babl_post   = ( isset( $block ) && $block instanceof WP_Block && ! empty( $block->context['postId'] ) ) ? absint( $block->context['postId'] ) : absint( get_the_ID() );
$babl_hidden = 'hidden' === babl_attr( $babl_a, 'labelPosition', 'above' );
$babl_style  = babl_choice( babl_attr( $babl_a, 'fieldStyle', 'outlined' ), array( 'outlined', 'filled', 'underline' ), 'outlined' );
$babl_btn    = babl_choice( babl_attr( $babl_a, 'buttonAlign', 'left' ), array( 'left', 'center', 'right', 'full' ), 'left' );
$babl_submit = trim( (string) babl_attr( $babl_a, 'submitText', '' ) );
$babl_submit = '' !== $babl_submit ? $babl_submit : __( 'Send', 'bright-addons-blocks-library' );
$babl_error  = trim( wp_strip_all_tags( (string) babl_attr( $babl_a, 'errorMessage', '' ) ) );
$babl_error  = '' !== $babl_error ? $babl_error : __( 'Please check the highlighted fields and try again.', 'bright-addons-blocks-library' );
$babl_vars   = array_merge(
	babl_color_vars(
		$babl_a,
		array(
			'--babl-fm-accent'   => 'accent',
			'--babl-fm-box-bg'   => 'boxBg',
			'--babl-fm-field-bg' => 'fieldBg',
			'--babl-fm-border'   => 'borderColor',
			'--babl-fm-label'    => 'labelColor',
			'--babl-fm-text'     => 'fieldText',
			'--babl-fm-btn-bg'   => 'buttonBg',
			'--babl-fm-btn-text' => 'buttonColor',
			'--babl-fm-error'    => 'errorColor',
			'--babl-fm-success'  => 'successColor',
		)
	),
	array(
		'--babl-fm-radius' => min( 30, absint( babl_attr( $babl_a, 'radius', 10 ) ) ) . 'px',
		'--babl-fm-gap'    => max( 8, min( 48, absint( babl_attr( $babl_a, 'gap', 20 ) ) ) ) . 'px',
	)
);

// Status after a submit without JavaScript (?babl_form=<hash>&babl_status=sent|error). Display only.
$babl_status = '';
// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only: only picks which message to show.
if ( isset( $_GET['babl_form'], $_GET['babl_status'] ) && sanitize_key( wp_unslash( $_GET['babl_form'] ) ) === $babl_hash ) {
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only, validated against two values.
	$babl_status = babl_choice( sanitize_key( wp_unslash( $_GET['babl_status'] ) ), array( 'sent', 'error' ), '' );
}
$babl_message = '';
if ( 'sent' === $babl_status ) {
	$babl_message = trim( wp_strip_all_tags( (string) babl_attr( $babl_a, 'successMessage', '' ) ) );
	$babl_message = '' !== $babl_message ? $babl_message : __( 'Thank you! Your message has been sent.', 'bright-addons-blocks-library' );
} elseif ( 'error' === $babl_status ) {
	$babl_message = __( 'Your message could not be sent. Please check your answers and try again in a few minutes.', 'bright-addons-blocks-library' );
}

$babl_js = array(
	'req'    => __( 'This field is required.', 'bright-addons-blocks-library' ),
	'email'  => __( 'Please enter a valid email address.', 'bright-addons-blocks-library' ),
	'check'  => __( 'Please tick this box to continue.', 'bright-addons-blocks-library' ),
	'choose' => __( 'Please choose at least one option.', 'bright-addons-blocks-library' ),
	'busy'   => __( 'Sending…', 'bright-addons-blocks-library' ),
	'error'  => $babl_error,
	'fail'   => __( 'Sorry, your message could not be sent. Please check your connection and try again.', 'bright-addons-blocks-library' ),
);

$babl_classes = array(
	'babl-fm',
	'babl-fm--' . $babl_style,
	'babl-fm--btn-' . $babl_btn,
	$babl_hidden ? 'babl-fm--labels-hidden' : '',
	babl_attr( $babl_a, 'boxed', false ) ? 'is-boxed' : '',
);
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<form id="babl-form-<?php echo esc_attr( $babl_hash ); ?>" class="babl-fm__form" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" method="post" data-babl-form="<?php echo esc_attr( wp_json_encode( $babl_js ) ); ?>">
		<div class="babl-fm__msg<?php echo $babl_message ? ' is-' . esc_attr( 'sent' === $babl_status ? 'success' : 'error' ) : ''; ?>" role="<?php echo 'error' === $babl_status ? 'alert' : 'status'; ?>" aria-live="polite" tabindex="-1"<?php echo $babl_message ? '' : ' hidden'; ?>><?php echo esc_html( $babl_message ); ?></div>
		<div class="babl-fm__grid">
			<?php
			foreach ( $babl_fields as $babl_f ) :
				$babl_id    = $babl_uid . '-' . $babl_f['name'];
				$babl_name  = 'babl_f[' . $babl_f['name'] . ']';
				$babl_type  = $babl_f['type'];
				$babl_label = '' !== $babl_f['plain'] ? $babl_f['plain'] : $babl_f['name'];
				$babl_req   = $babl_f['required'];
				$babl_help  = '' !== trim( $babl_f['help'] ) ? $babl_id . '-help' : '';
				$babl_ph    = $babl_f['placeholder'];
				if ( $babl_hidden && '' === $babl_ph ) {
					$babl_ph = $babl_label . ( $babl_req ? ' *' : '' );
				}
				$babl_attrs = ' aria-describedby="' . esc_attr( trim( $babl_help ) ) . '" data-babl-error="' . esc_attr( $babl_id . '-error' ) . '"';
				if ( '' === $babl_help ) {
					$babl_attrs = ' data-babl-error="' . esc_attr( $babl_id . '-error' ) . '"';
				}

				if ( 'hidden' === $babl_type ) :
					?>
					<input type="hidden" name="<?php echo esc_attr( $babl_name ); ?>" value="<?php echo esc_attr( $babl_f['value'] ); ?>" />
					<?php
					continue;
				endif;

				$babl_cls = 'babl-fm__field babl-fm__field--w' . $babl_f['width'] . ' babl-fm__field--' . $babl_type;

				if ( in_array( $babl_type, array( 'radio', 'checkboxes' ), true ) ) :
					$babl_defaults = array_map( 'trim', explode( ',', $babl_f['value'] ) );
					?>
					<fieldset class="<?php echo esc_attr( $babl_cls ); ?> babl-fm__group" data-babl-field="<?php echo esc_attr( $babl_type ); ?>"<?php echo $babl_req ? ' data-babl-required="1"' : ''; ?><?php echo $babl_attrs; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from esc_attr() above. ?>>
						<legend class="babl-fm__label"><?php echo esc_html( $babl_label ); ?><?php if ( $babl_req ) : ?><span class="babl-fm__req" aria-hidden="true">*</span><span class="babl-sr-only"> <?php esc_html_e( '(required)', 'bright-addons-blocks-library' ); ?></span><?php endif; ?></legend>
						<div class="babl-fm__choices">
							<?php foreach ( $babl_f['options'] as $babl_oi => $babl_opt ) : ?>
								<label class="babl-fm__choice" for="<?php echo esc_attr( $babl_id . '-' . $babl_oi ); ?>">
									<input class="babl-fm__box" type="<?php echo 'radio' === $babl_type ? 'radio' : 'checkbox'; ?>" id="<?php echo esc_attr( $babl_id . '-' . $babl_oi ); ?>" name="<?php echo esc_attr( $babl_name . ( 'checkboxes' === $babl_type ? '[]' : '' ) ); ?>" value="<?php echo esc_attr( $babl_opt ); ?>"<?php checked( in_array( $babl_opt, $babl_defaults, true ) ); ?><?php echo ( $babl_req && 'radio' === $babl_type ) ? ' required' : ''; ?> />
									<span><?php echo esc_html( $babl_opt ); ?></span>
								</label>
							<?php endforeach; ?>
						</div>
						<?php if ( $babl_help ) : ?>
							<p class="babl-fm__help" id="<?php echo esc_attr( $babl_help ); ?>"><?php echo esc_html( $babl_f['help'] ); ?></p>
						<?php endif; ?>
						<p class="babl-fm__error" id="<?php echo esc_attr( $babl_id . '-error' ); ?>" hidden></p>
					</fieldset>
					<?php
					continue;
				endif;
				?>
				<div class="<?php echo esc_attr( $babl_cls ); ?>" data-babl-field="<?php echo esc_attr( $babl_type ); ?>"<?php echo $babl_req ? ' data-babl-required="1"' : ''; ?>>
					<?php if ( in_array( $babl_type, array( 'checkbox', 'consent' ), true ) ) : ?>
						<?php $babl_on = in_array( strtolower( trim( $babl_f['value'] ) ), array( 'checked', 'yes', '1', 'on', 'true' ), true ); ?>
						<div class="babl-fm__choice babl-fm__choice--single">
							<input class="babl-fm__box" type="checkbox" id="<?php echo esc_attr( $babl_id ); ?>" name="<?php echo esc_attr( $babl_name ); ?>" value="1"<?php checked( $babl_on ); ?><?php echo $babl_req ? ' required' : ''; ?><?php echo $babl_attrs; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from esc_attr() above. ?> />
							<label for="<?php echo esc_attr( $babl_id ); ?>"><?php echo wp_kses_post( babl_kses( $babl_f['label'] ) ); ?><?php if ( $babl_req ) : ?><span class="babl-fm__req" aria-hidden="true">*</span><span class="babl-sr-only"> <?php esc_html_e( '(required)', 'bright-addons-blocks-library' ); ?></span><?php endif; ?></label>
						</div>
					<?php else : ?>
						<label class="babl-fm__label<?php echo $babl_hidden ? ' babl-sr-only' : ''; ?>" for="<?php echo esc_attr( $babl_id ); ?>"><?php echo esc_html( $babl_label ); ?><?php if ( $babl_req ) : ?><span class="babl-fm__req" aria-hidden="true">*</span><span class="babl-sr-only"> <?php esc_html_e( '(required)', 'bright-addons-blocks-library' ); ?></span><?php endif; ?></label>
						<?php if ( 'textarea' === $babl_type ) : ?>
							<textarea class="babl-fm__input" id="<?php echo esc_attr( $babl_id ); ?>" name="<?php echo esc_attr( $babl_name ); ?>" rows="5" maxlength="<?php echo esc_attr( babl_form_max_length( $babl_type ) ); ?>" placeholder="<?php echo esc_attr( $babl_ph ); ?>"<?php echo $babl_req ? ' required' : ''; ?><?php echo $babl_attrs; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from esc_attr() above. ?>><?php echo esc_textarea( $babl_f['value'] ); ?></textarea>
						<?php elseif ( 'select' === $babl_type ) : ?>
							<select class="babl-fm__input" id="<?php echo esc_attr( $babl_id ); ?>" name="<?php echo esc_attr( $babl_name ); ?>"<?php echo $babl_req ? ' required' : ''; ?><?php echo $babl_attrs; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from esc_attr() above. ?>>
								<option value=""><?php echo esc_html( '' !== $babl_ph ? $babl_ph : __( 'Choose an option', 'bright-addons-blocks-library' ) ); ?></option>
								<?php foreach ( $babl_f['options'] as $babl_opt ) : ?>
									<option value="<?php echo esc_attr( $babl_opt ); ?>"<?php selected( $babl_opt, trim( $babl_f['value'] ) ); ?>><?php echo esc_html( $babl_opt ); ?></option>
								<?php endforeach; ?>
							</select>
						<?php else : ?>
							<?php
							$babl_input = array(
								'text'   => 'text',
								'email'  => 'email',
								'phone'  => 'tel',
								'number' => 'number',
								'url'    => 'url',
								'date'   => 'date',
							);
							$babl_auto  = array(
								'email' => 'email',
								'phone' => 'tel',
								'url'   => 'url',
							);
							$babl_ac    = isset( $babl_auto[ $babl_type ] ) ? $babl_auto[ $babl_type ] : '';
							if ( 'text' === $babl_type && preg_match( '/\bname\b/i', $babl_label ) ) {
								$babl_ac = 'name';
							}
							?>
							<input class="babl-fm__input" type="<?php echo esc_attr( $babl_input[ $babl_type ] ); ?>" id="<?php echo esc_attr( $babl_id ); ?>" name="<?php echo esc_attr( $babl_name ); ?>" value="<?php echo esc_attr( $babl_f['value'] ); ?>" maxlength="<?php echo esc_attr( babl_form_max_length( $babl_type ) ); ?>"<?php echo '' !== $babl_ph && 'date' !== $babl_type ? ' placeholder="' . esc_attr( $babl_ph ) . '"' : ''; ?><?php echo $babl_ac ? ' autocomplete="' . esc_attr( $babl_ac ) . '"' : ''; ?><?php echo 'number' === $babl_type ? ' step="any"' : ''; ?><?php echo $babl_req ? ' required' : ''; ?><?php echo $babl_attrs; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from esc_attr() above. ?> />
						<?php endif; ?>
					<?php endif; ?>
					<?php if ( $babl_help ) : ?>
						<p class="babl-fm__help" id="<?php echo esc_attr( $babl_help ); ?>"><?php echo esc_html( $babl_f['help'] ); ?></p>
					<?php endif; ?>
					<p class="babl-fm__error" id="<?php echo esc_attr( $babl_id . '-error' ); ?>" hidden></p>
				</div>
			<?php endforeach; ?>
		</div>
		<div class="babl-fm__hp" aria-hidden="true">
			<label for="<?php echo esc_attr( $babl_uid ); ?>-website"><?php esc_html_e( 'Leave this field empty', 'bright-addons-blocks-library' ); ?></label>
			<input type="text" id="<?php echo esc_attr( $babl_uid ); ?>-website" name="babl_website" value="" tabindex="-1" autocomplete="off" />
		</div>
		<input type="hidden" name="action" value="babl_form" />
		<input type="hidden" name="babl_form_id" value="<?php echo esc_attr( $babl_hash ); ?>" />
		<input type="hidden" name="babl_post" value="<?php echo esc_attr( (string) $babl_post ); ?>" />
		<input type="hidden" name="babl_t" value="" />
		<div class="babl-fm__actions">
			<button type="submit" class="babl-fm__submit">
				<span class="babl-fm__spinner" aria-hidden="true"></span>
				<span class="babl-fm__submit-text"><?php echo esc_html( $babl_submit ); ?></span>
			</button>
		</div>
	</form>
</div>
