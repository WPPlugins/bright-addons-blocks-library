<?php
/**
 * Form block: field helpers, the submit handler and the "Form entries" list.
 *
 * Nothing secret is printed in the page. The form only carries a short hash of
 * its fields plus the ID of the post it sits in. On submit the handler loads
 * that post, finds the Form block with the same hash in the saved content and
 * uses the block's SAVED settings (fields, recipients, messages). Posted
 * settings are never trusted. Spam protection: a honeypot field, a minimum
 * fill time (measured by view.js) and a rate limit per visitor.
 *
 * @package BrightAddonsBlocksLibrary
 */

defined( 'ABSPATH' ) || exit;

/**
 * Post type of saved entries.
 */
const BABL_FORM_ENTRY_TYPE = 'babl_entry';

/**
 * Submissions allowed per visitor in BABL_FORM_RATE_WINDOW seconds.
 */
const BABL_FORM_RATE_MAX = 5;

/**
 * Rate limit window in seconds.
 */
const BABL_FORM_RATE_WINDOW = 600;

/**
 * Faster than this (milliseconds from page load to submit) counts as a bot.
 */
const BABL_FORM_MIN_TIME = 3000;

/**
 * Most fields a form may have.
 */
const BABL_FORM_MAX_FIELDS = 40;

add_action( 'init', 'babl_form_register_entry_type' );
add_action( 'admin_post_babl_form', 'babl_form_handle' );
add_action( 'admin_post_nopriv_babl_form', 'babl_form_handle' );
add_action( 'add_meta_boxes_' . BABL_FORM_ENTRY_TYPE, 'babl_form_entry_meta_boxes' );
add_filter( 'manage_' . BABL_FORM_ENTRY_TYPE . '_posts_columns', 'babl_form_entry_columns' );
add_action( 'manage_' . BABL_FORM_ENTRY_TYPE . '_posts_custom_column', 'babl_form_entry_column', 10, 2 );
add_filter( 'post_row_actions', 'babl_form_entry_row_actions', 10, 2 );

/* ------------------------------------------------------------------ fields */

/**
 * Field types the block supports.
 *
 * @return string[]
 */
function babl_form_types() {
	return array( 'text', 'email', 'phone', 'number', 'url', 'date', 'textarea', 'select', 'radio', 'checkboxes', 'checkbox', 'consent', 'hidden' );
}

/**
 * A text value of a field setting.
 *
 * @param mixed  $item    Field.
 * @param string $key     Key.
 * @param string $default Default.
 * @return string
 */
function babl_form_str( $item, $key, $default = '' ) {
	$value = is_array( $item ) && isset( $item[ $key ] ) ? $item[ $key ] : $default;
	return is_scalar( $value ) ? (string) $value : (string) $default;
}

/**
 * The block's fields, cleaned: type, label, name, placeholder, required, width, options, help, value.
 *
 * @param array $attrs Block attributes.
 * @return array[]
 */
function babl_form_fields( $attrs ) {
	$raw = isset( $attrs['fields'] ) && is_array( $attrs['fields'] ) ? $attrs['fields'] : array();
	$out = array();
	foreach ( array_values( array_slice( $raw, 0, BABL_FORM_MAX_FIELDS ) ) as $index => $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}
		$type  = babl_choice( babl_form_str( $item, 'type', 'text' ), babl_form_types(), 'text' );
		$label = trim( babl_form_str( $item, 'label' ) );
		$opts  = array();
		if ( in_array( $type, array( 'select', 'radio', 'checkboxes' ), true ) ) {
			foreach ( preg_split( '/\r\n|\r|\n/', babl_form_str( $item, 'options' ) ) as $line ) {
				$line = trim( wp_strip_all_tags( $line ) );
				if ( '' !== $line && ! in_array( $line, $opts, true ) ) {
					$opts[] = $line;
				}
			}
			$opts = array_slice( $opts, 0, 50 );
		}
		$out[] = array(
			'type'        => $type,
			'label'       => $label,
			'plain'       => trim( wp_strip_all_tags( $label ) ),
			'name'        => babl_form_field_name( $label, $type, $index ),
			'placeholder' => babl_form_str( $item, 'placeholder' ),
			'required'    => ! empty( $item['required'] ) && 'hidden' !== $type,
			'width'       => babl_choice( babl_form_str( $item, 'width', '100' ), array( '100', '50', '33' ), '100' ),
			'options'     => $opts,
			'help'        => babl_form_str( $item, 'help' ),
			'value'       => babl_form_str( $item, 'value' ),
		);
	}
	return $out;
}

/**
 * Stable machine name of a field: label slug + position, e.g. "email_2".
 *
 * @param string $label Label.
 * @param string $type  Type.
 * @param int    $index Position (0-based).
 * @return string
 */
function babl_form_field_name( $label, $type, $index ) {
	$base = str_replace( '-', '_', sanitize_title( wp_strip_all_tags( $label ) ) );
	$base = preg_replace( '/[^a-z0-9_]/', '', $base );
	$base = substr( trim( (string) $base, '_' ), 0, 30 );
	return ( '' !== $base ? $base : $type ) . '_' . ( (int) $index + 1 );
}

/**
 * Hash that identifies a Form block inside its post.
 *
 * @param array $attrs Block attributes (with defaults applied).
 * @return string 12 hex characters.
 */
function babl_form_hash( $attrs ) {
	$fields = isset( $attrs['fields'] ) && is_array( $attrs['fields'] ) ? $attrs['fields'] : array();
	return substr( md5( wp_json_encode( $fields ) . babl_form_str( $attrs, 'submitText' ) . babl_form_str( $attrs, 'formName' ) ), 0, 12 );
}

/**
 * Character limit of a field type.
 *
 * @param string $type Type.
 * @return int
 */
function babl_form_max_length( $type ) {
	if ( 'textarea' === $type ) {
		return 5000;
	}
	return in_array( $type, array( 'email', 'url', 'hidden' ), true ) ? 500 : 250;
}

/* ------------------------------------------------------------------ finding the block */

/**
 * Attributes of the Form block with this hash in a post, with defaults applied.
 *
 * @param int    $post_id Post the visitor submitted from.
 * @param string $hash    Form hash.
 * @return array|null
 */
function babl_form_find( $post_id, $hash ) {
	$post = $post_id ? get_post( $post_id ) : null;
	if ( $post && babl_form_post_ok( $post ) ) {
		$seen  = array();
		$found = babl_form_search( parse_blocks( $post->post_content ), $hash, $seen, 0 );
		if ( $found ) {
			return $found;
		}
	}
	// The form may sit in a header or footer template or a block theme template part
	// (the page ID is then the page being viewed). Search those, newest first.
	$templates = get_posts(
		array(
			'post_type'        => array( 'babl_template', 'wp_template_part', 'wp_template' ),
			'post_status'      => 'publish',
			'posts_per_page'   => 50,
			'no_found_rows'    => true,
			'suppress_filters' => false,
		)
	);
	foreach ( $templates as $template ) {
		$seen  = array();
		$found = babl_form_search( parse_blocks( $template->post_content ), $hash, $seen, 0 );
		if ( $found ) {
			return $found;
		}
	}
	return null;
}

/**
 * Whether visitors can see a post: published and of a viewable type.
 *
 * @param WP_Post $post Post.
 * @return bool
 */
function babl_form_post_ok( $post ) {
	return 'publish' === $post->post_status && is_post_type_viewable( $post->post_type );
}

/**
 * Search parsed blocks (inner blocks and synced patterns too) for the form.
 *
 * @param array  $blocks Parsed blocks.
 * @param string $hash   Form hash.
 * @param array  $seen   Synced pattern IDs already followed.
 * @param int    $depth  Nesting depth.
 * @return array|null
 */
function babl_form_search( $blocks, $hash, &$seen, $depth ) {
	if ( $depth > 12 || ! is_array( $blocks ) ) {
		return null;
	}
	foreach ( $blocks as $block ) {
		$name  = isset( $block['blockName'] ) ? $block['blockName'] : '';
		$attrs = isset( $block['attrs'] ) && is_array( $block['attrs'] ) ? $block['attrs'] : array();
		if ( 'bright-addons/form' === $name ) {
			$attrs = babl_form_prepare( $attrs );
			if ( hash_equals( babl_form_hash( $attrs ), $hash ) ) {
				return $attrs;
			}
		} elseif ( 'core/block' === $name && ! empty( $attrs['ref'] ) ) {
			$ref = absint( $attrs['ref'] );
			if ( $ref && ! isset( $seen[ $ref ] ) ) {
				$seen[ $ref ] = true;
				$pattern      = get_post( $ref );
				if ( $pattern && 'wp_block' === $pattern->post_type && 'publish' === $pattern->post_status ) {
					$found = babl_form_search( parse_blocks( $pattern->post_content ), $hash, $seen, $depth + 1 );
					if ( $found ) {
						return $found;
					}
				}
			}
		}
		if ( ! empty( $block['innerBlocks'] ) ) {
			$found = babl_form_search( $block['innerBlocks'], $hash, $seen, $depth + 1 );
			if ( $found ) {
				return $found;
			}
		}
	}
	return null;
}

/**
 * Saved attributes with the block's defaults, exactly as render.php receives them.
 *
 * @param array $attrs Saved attributes.
 * @return array
 */
function babl_form_prepare( $attrs ) {
	$type = WP_Block_Type_Registry::get_instance()->get_registered( 'bright-addons/form' );
	return $type ? $type->prepare_attributes_for_render( $attrs ) : $attrs;
}

/* ------------------------------------------------------------------ submit handler */

/**
 * Handle a submission (admin-post.php?action=babl_form).
 *
 * Public on purpose: visitors who are not logged in send forms, and pages are
 * often cached, so there is no nonce. Every setting comes from the saved block.
 *
 * @return void
 */
function babl_form_handle() {
	// phpcs:disable WordPress.Security.NonceVerification.Missing -- Public form for logged-out visitors on cached pages; protected by the saved-block lookup, honeypot, fill time and rate limit.
	$ajax    = ! empty( $_POST['ajax'] );
	$hash    = isset( $_POST['babl_form_id'] ) ? sanitize_key( wp_unslash( $_POST['babl_form_id'] ) ) : '';
	$post_id = isset( $_POST['babl_post'] ) ? absint( $_POST['babl_post'] ) : 0;
	$honey   = isset( $_POST['babl_website'] ) ? sanitize_text_field( wp_unslash( $_POST['babl_website'] ) ) : '';
	$elapsed = isset( $_POST['babl_t'] ) && '' !== $_POST['babl_t'] ? absint( $_POST['babl_t'] ) : -1;
	$posted  = isset( $_POST['babl_f'] ) && is_array( $_POST['babl_f'] ) ? wp_unslash( $_POST['babl_f'] ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Each value is sanitized by its saved field type in babl_form_validate().
	// phpcs:enable WordPress.Security.NonceVerification.Missing

	$attrs = null;
	if ( 12 === strlen( $hash ) && ! in_array( 'form', BABL_Plugin::disabled_blocks(), true ) ) {
		$attrs = babl_form_find( $post_id, $hash );
	}
	if ( ! $attrs ) {
		babl_form_respond(
			$ajax,
			array(
				'success' => false,
				'message' => __( 'This form is out of date. Please reload the page and try again.', 'bright-addons-blocks-library' ),
				'errors'  => new stdClass(),
			),
			400,
			$hash,
			$post_id
		);
	}

	$success = babl_form_str( $attrs, 'successMessage' );
	$success = '' !== trim( $success ) ? $success : __( 'Thank you! Your message has been sent.', 'bright-addons-blocks-library' );
	$error   = babl_form_str( $attrs, 'errorMessage' );
	$error   = '' !== trim( $error ) ? $error : __( 'Please check the highlighted fields and try again.', 'bright-addons-blocks-library' );
	$done    = array(
		'success' => true,
		'message' => wp_strip_all_tags( $success ),
		'errors'  => new stdClass(),
	);
	$redirect = '';
	if ( 'redirect' === babl_form_str( $attrs, 'afterSubmit' ) ) {
		$redirect = esc_url_raw( babl_form_str( $attrs, 'redirectUrl' ), array( 'http', 'https' ) );
		if ( $redirect ) {
			$done['redirect'] = $redirect;
		}
	}

	// Rate limit per visitor (IP hash, never stored in clear).
	$rate_key = 'babl_form_rl_' . substr( hash_hmac( 'sha256', babl_form_ip(), wp_salt( 'nonce' ) ), 0, 32 );
	$count    = (int) get_transient( $rate_key );
	if ( $count >= BABL_FORM_RATE_MAX ) {
		babl_form_respond(
			$ajax,
			array(
				'success' => false,
				'message' => __( 'Too many messages in a short time. Please wait a few minutes and try again.', 'bright-addons-blocks-library' ),
				'errors'  => new stdClass(),
			),
			429,
			$hash,
			$post_id
		);
	}

	// Bots: pretend it worked, but do not save or send anything.
	if ( '' !== $honey || ( $elapsed >= 0 && $elapsed < BABL_FORM_MIN_TIME ) ) {
		set_transient( $rate_key, $count + 1, BABL_FORM_RATE_WINDOW );
		babl_form_respond( $ajax, $done, 200, $hash, $post_id, $redirect );
	}

	$fields = babl_form_fields( $attrs );
	$result = babl_form_validate( $fields, is_array( $posted ) ? $posted : array() );
	if ( $result['errors'] ) {
		babl_form_respond(
			$ajax,
			array(
				'success' => false,
				'message' => wp_strip_all_tags( $error ),
				'errors'  => $result['errors'],
			),
			422,
			$hash,
			$post_id
		);
	}

	set_transient( $rate_key, $count + 1, BABL_FORM_RATE_WINDOW );

	$post      = get_post( $post_id );
	$page_url  = $post && babl_form_post_ok( $post ) ? (string) get_permalink( $post ) : '';
	$referer   = babl_form_referer( $page_url );
	$form_name = trim( wp_strip_all_tags( babl_form_str( $attrs, 'formName' ) ) );
	$form_name = '' !== $form_name ? $form_name : __( 'Form', 'bright-addons-blocks-library' );
	$context   = array(
		'form'       => $form_name,
		'hash'       => $hash,
		'post_id'    => $post && babl_form_post_ok( $post ) ? $post->ID : 0,
		'page_title' => $post && babl_form_post_ok( $post ) ? wp_strip_all_tags( get_the_title( $post ) ) : '',
		'url'        => $referer ? $referer : $page_url,
	);

	$saved = false;
	if ( babl_attr( $attrs, 'saveEntries', true ) ) {
		$saved = babl_form_save_entry( $result['values'], $context );
	}
	$mailed = false;
	if ( babl_attr( $attrs, 'sendEmail', true ) ) {
		$mailed = babl_form_send_mail( $attrs, $result['values'], $result['reply_to'], $context );
	}
	$wanted = babl_attr( $attrs, 'saveEntries', true ) || babl_attr( $attrs, 'sendEmail', true );
	if ( $wanted && ! $saved && ! $mailed ) {
		babl_form_respond(
			$ajax,
			array(
				'success' => false,
				'message' => __( 'Sorry, your message could not be sent. Please try again later.', 'bright-addons-blocks-library' ),
				'errors'  => new stdClass(),
			),
			500,
			$hash,
			$post_id
		);
	}

	/**
	 * Fires after a Form block submission was accepted.
	 *
	 * @param array $values  Submitted values: name => array( label, type, value ).
	 * @param array $context Form name, hash, post ID, page title and URL.
	 */
	do_action( 'babl_form_submitted', $result['values'], $context );

	babl_form_respond( $ajax, $done, 200, $hash, $post_id, $redirect );
}

/**
 * Validate and sanitize the posted values against the saved fields.
 *
 * @param array[] $fields Saved fields (babl_form_fields()).
 * @param array   $posted Posted values (unslashed, not yet sanitized).
 * @return array values (name => label, type, value), errors (name => message), reply_to.
 */
function babl_form_validate( $fields, $posted ) {
	$values   = array();
	$errors   = array();
	$reply_to = '';
	$req_msg  = __( 'This field is required.', 'bright-addons-blocks-library' );

	foreach ( $fields as $field ) {
		$name  = $field['name'];
		$type  = $field['type'];
		$raw   = isset( $posted[ $name ] ) ? $posted[ $name ] : '';
		$value = '';
		$error = '';

		if ( 'checkboxes' === $type ) {
			$picked = array();
			foreach ( is_array( $raw ) ? $raw : array( $raw ) as $one ) {
				$one = is_scalar( $one ) ? sanitize_text_field( (string) $one ) : '';
				if ( '' === $one ) {
					continue;
				}
				if ( ! in_array( $one, $field['options'], true ) ) {
					$error = __( 'Please choose from the options shown.', 'bright-addons-blocks-library' );
					break;
				}
				$picked[] = $one;
			}
			$value = implode( ', ', array_unique( $picked ) );
			if ( ! $error && $field['required'] && ! $picked ) {
				$error = __( 'Please choose at least one option.', 'bright-addons-blocks-library' );
			}
		} else {
			$raw = is_scalar( $raw ) ? (string) $raw : '';
			$value = 'textarea' === $type ? sanitize_textarea_field( $raw ) : sanitize_text_field( $raw );
			$length = function_exists( 'mb_strlen' ) ? mb_strlen( $value ) : strlen( $value );

			if ( in_array( $type, array( 'checkbox', 'consent' ), true ) ) {
				$value = '' !== $value ? __( 'Yes', 'bright-addons-blocks-library' ) : __( 'No', 'bright-addons-blocks-library' );
				if ( $field['required'] && '' === trim( $raw ) ) {
					$error = 'consent' === $type ? __( 'Please tick this box to continue.', 'bright-addons-blocks-library' ) : $req_msg;
				}
			} elseif ( '' === $value ) {
				if ( $field['required'] ) {
					$error = $req_msg;
				}
				if ( 'hidden' === $type ) {
					$value = sanitize_text_field( $field['value'] );
				}
			} elseif ( $length > babl_form_max_length( $type ) ) {
				/* translators: %d: maximum number of characters. */
				$error = sprintf( __( 'Please keep this under %d characters.', 'bright-addons-blocks-library' ), babl_form_max_length( $type ) );
			} else {
				switch ( $type ) {
					case 'email':
						$value = sanitize_email( $value );
						if ( ! is_email( $value ) ) {
							$error = __( 'Please enter a valid email address.', 'bright-addons-blocks-library' );
						} elseif ( '' === $reply_to ) {
							$reply_to = $value;
						}
						break;
					case 'url':
						$clean = esc_url_raw( $value, array( 'http', 'https' ) );
						if ( '' === $clean || ! filter_var( $clean, FILTER_VALIDATE_URL ) ) {
							$error = __( 'Please enter a valid web address, starting with https://', 'bright-addons-blocks-library' );
						}
						$value = $clean;
						break;
					case 'number':
						if ( ! is_numeric( $value ) ) {
							$error = __( 'Please enter a number.', 'bright-addons-blocks-library' );
						}
						break;
					case 'phone':
						if ( ! preg_match( '/^[0-9+()\-.\s\/#x]{3,30}$/i', $value ) || ! preg_match( '/[0-9]/', $value ) ) {
							$error = __( 'Please enter a valid phone number.', 'bright-addons-blocks-library' );
						}
						break;
					case 'date':
						$date = DateTime::createFromFormat( '!Y-m-d', $value );
						if ( ! $date || $date->format( 'Y-m-d' ) !== $value ) {
							$error = __( 'Please enter a valid date.', 'bright-addons-blocks-library' );
						}
						break;
					case 'select':
					case 'radio':
						if ( ! in_array( $value, $field['options'], true ) ) {
							$error = __( 'Please choose from the options shown.', 'bright-addons-blocks-library' );
						}
						break;
				}
			}
		}

		if ( $error ) {
			$errors[ $name ] = $error;
		}
		$label = '' !== $field['plain'] ? $field['plain'] : $name;
		if ( in_array( $type, array( 'checkbox', 'consent' ), true ) ) {
			$label = rtrim( $label, ' .:' );
		}
		$values[ $name ] = array(
			'label' => $label,
			'type'  => $type,
			'value' => $value,
		);
	}

	return array(
		'values'   => $errors ? array() : $values,
		'errors'   => $errors,
		'reply_to' => $reply_to,
	);
}

/**
 * Visitor IP (only used, hashed, for the rate limit).
 *
 * @return string
 */
function babl_form_ip() {
	$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	return filter_var( $ip, FILTER_VALIDATE_IP ) ? $ip : 'unknown';
}

/**
 * The page the visitor came from (same site only), or the fallback.
 *
 * @param string $fallback Fallback URL.
 * @return string
 */
function babl_form_referer( $fallback ) {
	$referer = wp_get_referer();
	if ( ! $referer ) {
		return $fallback;
	}
	$referer = wp_validate_redirect( $referer, $fallback );
	return $referer ? remove_query_arg( array( 'babl_form', 'babl_status' ), $referer ) : $fallback;
}

/**
 * Send the JSON answer (ajax) or redirect back to the page, then stop.
 *
 * @param bool   $ajax     Ajax request.
 * @param array  $data     success, message, errors (and redirect).
 * @param int    $status   HTTP status for ajax.
 * @param string $hash     Form hash.
 * @param int    $post_id  Post ID.
 * @param string $redirect Redirect URL after success.
 * @return void
 */
function babl_form_respond( $ajax, $data, $status, $hash, $post_id, $redirect = '' ) {
	if ( $ajax ) {
		nocache_headers();
		wp_send_json( $data, $status );
	}
	if ( $redirect && ! empty( $data['success'] ) ) {
		$host = wp_parse_url( $redirect, PHP_URL_HOST );
		if ( $host ) {
			add_filter(
				'allowed_redirect_hosts',
				static function ( $hosts ) use ( $host ) {
					$hosts[] = $host;
					return $hosts;
				}
			);
		}
		wp_safe_redirect( $redirect );
		exit;
	}
	$post     = $post_id ? get_post( $post_id ) : null;
	$fallback = $post && babl_form_post_ok( $post ) ? (string) get_permalink( $post ) : home_url( '/' );
	$back     = babl_form_referer( $fallback );
	$back     = preg_replace( '/#.*$/', '', $back );
	if ( preg_match( '/^[a-f0-9]{12}$/', $hash ) ) {
		$back = add_query_arg(
			array(
				'babl_form'   => $hash,
				'babl_status' => ! empty( $data['success'] ) ? 'sent' : 'error',
			),
			$back
		) . '#babl-form-' . $hash;
	}
	wp_safe_redirect( $back, 303 );
	exit;
}

/**
 * Plain-text summary: "Label: value" lines.
 *
 * @param array $values Values.
 * @return string
 */
function babl_form_text( $values ) {
	$lines = array();
	foreach ( $values as $item ) {
		if ( false !== strpos( $item['value'], "\n" ) ) {
			$lines[] = $item['label'] . ":\n" . $item['value'];
		} else {
			$lines[] = $item['label'] . ': ' . $item['value'];
		}
	}
	return implode( "\n", $lines );
}

/**
 * Email the submission.
 *
 * @param array  $attrs    Saved block attributes.
 * @param array  $values   Values.
 * @param string $reply_to First valid email field ('' if none).
 * @param array  $context  Form context.
 * @return bool
 */
function babl_form_send_mail( $attrs, $values, $reply_to, $context ) {
	$to = array();
	foreach ( explode( ',', babl_form_str( $attrs, 'emailTo' ) ) as $address ) {
		$address = sanitize_email( trim( $address ) );
		if ( $address && is_email( $address ) ) {
			$to[] = $address;
		}
	}
	if ( ! $to ) {
		$to[] = get_option( 'admin_email' );
	}
	$site    = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
	$subject = babl_form_str( $attrs, 'emailSubject' );
	$subject = '' !== trim( $subject ) ? $subject : 'New {form_name} message from {site_name}';
	$subject = str_replace( array( '{form_name}', '{site_name}' ), array( $context['form'], $site ), $subject );
	$subject = trim( preg_replace( '/[\r\n\t]+/', ' ', wp_strip_all_tags( $subject ) ) );

	$body = babl_form_text( $values ) . "\n\n-- \n";
	if ( $context['page_title'] ) {
		/* translators: %s: page title. */
		$body .= sprintf( __( 'Page: %s', 'bright-addons-blocks-library' ), $context['page_title'] ) . "\n";
	}
	if ( $context['url'] ) {
		/* translators: %s: page address. */
		$body .= sprintf( __( 'URL: %s', 'bright-addons-blocks-library' ), $context['url'] ) . "\n";
	}
	/* translators: %s: form name. */
	$body .= sprintf( __( 'Form: %s', 'bright-addons-blocks-library' ), $context['form'] ) . "\n";

	$headers = array( 'Content-Type: text/plain; charset=UTF-8' );
	$reply   = sanitize_email( $reply_to );
	if ( $reply && is_email( $reply ) && ! preg_match( '/[\r\n,;<>]/', $reply ) ) {
		$headers[] = 'Reply-To: ' . $reply;
	}
	return (bool) wp_mail( $to, $subject, $body, $headers );
}

/* ------------------------------------------------------------------ entries */

/**
 * Private post type for saved entries, under the Bright Blocks menu.
 *
 * @return void
 */
function babl_form_register_entry_type() {
	register_post_type(
		BABL_FORM_ENTRY_TYPE,
		array(
			'labels'              => array(
				'name'               => __( 'Form Submissions', 'bright-addons-blocks-library' ),
				'singular_name'      => __( 'Form Submission', 'bright-addons-blocks-library' ),
				'menu_name'          => __( 'Form Submissions', 'bright-addons-blocks-library' ),
				'all_items'          => __( 'Form Submissions', 'bright-addons-blocks-library' ),
				'edit_item'          => __( 'Form Submission', 'bright-addons-blocks-library' ),
				'view_item'          => __( 'View submission', 'bright-addons-blocks-library' ),
				'search_items'       => __( 'Search submissions', 'bright-addons-blocks-library' ),
				'not_found'          => __( 'No form submissions yet. Every Form block saves its submissions here automatically.', 'bright-addons-blocks-library' ),
				'not_found_in_trash' => __( 'No form submissions in the trash.', 'bright-addons-blocks-library' ),
			),
			'public'              => false,
			'publicly_queryable'  => false,
			'exclude_from_search' => true,
			'show_ui'             => true,
			'show_in_menu'        => 'bright-addons-blocks',
			'show_in_nav_menus'   => false,
			'show_in_admin_bar'   => false,
			'show_in_rest'        => false,
			'rewrite'             => false,
			'query_var'           => false,
			'has_archive'         => false,
			'hierarchical'        => false,
			'supports'            => false,
			'map_meta_cap'        => true,
			'capability_type'     => 'post',
			'capabilities'        => array(
				'create_posts'           => 'do_not_allow',
				'edit_posts'             => 'manage_options',
				'edit_others_posts'      => 'manage_options',
				'edit_published_posts'   => 'manage_options',
				'edit_private_posts'     => 'manage_options',
				'publish_posts'          => 'manage_options',
				'read_private_posts'     => 'manage_options',
				'delete_posts'           => 'manage_options',
				'delete_others_posts'    => 'manage_options',
				'delete_published_posts' => 'manage_options',
				'delete_private_posts'   => 'manage_options',
				'read'                   => 'manage_options',
			),
		)
	);
}

/**
 * Save an entry.
 *
 * @param array $values  Values.
 * @param array $context Form context.
 * @return bool
 */
function babl_form_save_entry( $values, $context ) {
	$id = wp_insert_post(
		wp_slash(
			array(
				'post_type'    => BABL_FORM_ENTRY_TYPE,
				'post_status'  => 'publish',
				'post_title'   => $context['form'],
				'post_content' => babl_form_text( $values ),
				'post_author'  => 0,
				'meta_input'   => array(
					'_babl_entry_values' => $values,
					'_babl_entry_page'   => (int) $context['post_id'],
					'_babl_entry_url'    => esc_url_raw( $context['url'] ),
					'_babl_entry_form'   => $context['hash'],
				),
			)
		),
		true
	);
	return $id && ! is_wp_error( $id );
}

/**
 * List table columns: form, page, date.
 *
 * @param array $columns Columns.
 * @return array
 */
function babl_form_entry_columns( $columns ) {
	return array(
		'cb'        => isset( $columns['cb'] ) ? $columns['cb'] : '<input type="checkbox" />',
		'title'     => __( 'Form', 'bright-addons-blocks-library' ),
		'babl_page' => __( 'Page', 'bright-addons-blocks-library' ),
		'date'      => __( 'Date', 'bright-addons-blocks-library' ),
	);
}

/**
 * The page column.
 *
 * @param string $column  Column.
 * @param int    $post_id Entry ID.
 * @return void
 */
function babl_form_entry_column( $column, $post_id ) {
	if ( 'babl_page' !== $column ) {
		return;
	}
	$page = (int) get_post_meta( $post_id, '_babl_entry_page', true );
	$url  = (string) get_post_meta( $post_id, '_babl_entry_url', true );
	if ( $page && get_post( $page ) ) {
		echo '<a href="' . esc_url( $url ? $url : get_permalink( $page ) ) . '">' . esc_html( get_the_title( $page ) ) . '</a>';
	} elseif ( $url ) {
		echo '<a href="' . esc_url( $url ) . '">' . esc_html( $url ) . '</a>';
	} else {
		echo '&mdash;';
	}
}

/**
 * Entries only get "View" (opens the entry) and "Trash".
 *
 * @param array   $actions Actions.
 * @param WP_Post $post    Post.
 * @return array
 */
function babl_form_entry_row_actions( $actions, $post ) {
	if ( BABL_FORM_ENTRY_TYPE !== $post->post_type ) {
		return $actions;
	}
	unset( $actions['inline hide-if-no-js'], $actions['view'] );
	if ( isset( $actions['edit'] ) ) {
		$actions['edit'] = '<a href="' . esc_url( get_edit_post_link( $post->ID ) ) . '">' . esc_html__( 'Open', 'bright-addons-blocks-library' ) . '</a>';
	}
	return $actions;
}

/**
 * Read-only meta box with the submitted values.
 *
 * @return void
 */
function babl_form_entry_meta_boxes() {
	add_meta_box( 'babl-entry-values', __( 'Submitted values', 'bright-addons-blocks-library' ), 'babl_form_entry_box', BABL_FORM_ENTRY_TYPE, 'normal', 'high' );
}

/**
 * Print the values.
 *
 * @param WP_Post $post Entry.
 * @return void
 */
function babl_form_entry_box( $post ) {
	$values = get_post_meta( $post->ID, '_babl_entry_values', true );
	$page   = (int) get_post_meta( $post->ID, '_babl_entry_page', true );
	$url    = (string) get_post_meta( $post->ID, '_babl_entry_url', true );
	echo '<table class="widefat striped" style="border:0;box-shadow:none"><tbody>';
	echo '<tr><th scope="row" style="width:180px">' . esc_html__( 'Form', 'bright-addons-blocks-library' ) . '</th><td>' . esc_html( get_the_title( $post ) ) . '</td></tr>';
	foreach ( is_array( $values ) ? $values : array() as $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}
		$label = isset( $item['label'] ) && is_scalar( $item['label'] ) ? (string) $item['label'] : '';
		$value = isset( $item['value'] ) && is_scalar( $item['value'] ) ? (string) $item['value'] : '';
		echo '<tr><th scope="row">' . esc_html( $label ) . '</th><td>' . ( '' !== $value ? nl2br( esc_html( $value ) ) : '&mdash;' ) . '</td></tr>';
	}
	if ( $page && get_post( $page ) ) {
		echo '<tr><th scope="row">' . esc_html__( 'Page', 'bright-addons-blocks-library' ) . '</th><td><a href="' . esc_url( $url ? $url : get_permalink( $page ) ) . '">' . esc_html( get_the_title( $page ) ) . '</a></td></tr>';
	} elseif ( $url ) {
		echo '<tr><th scope="row">' . esc_html__( 'Page', 'bright-addons-blocks-library' ) . '</th><td><a href="' . esc_url( $url ) . '">' . esc_html( $url ) . '</a></td></tr>';
	}
	echo '<tr><th scope="row">' . esc_html__( 'Date', 'bright-addons-blocks-library' ) . '</th><td>' . esc_html( get_the_date( '', $post ) . ' ' . get_the_time( '', $post ) ) . '</td></tr>';
	echo '</tbody></table>';
}
