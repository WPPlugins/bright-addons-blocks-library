/**
 * Form: submit without leaving the page.
 *
 * Checks required fields and email addresses first (the server checks
 * everything again), sends the form with fetch, shows field errors and the
 * success or error message, then resets the form or follows the redirect.
 * Also records how long the visitor took to fill the form in (bots are fast).
 * Without JavaScript the form posts normally and the page shows the result.
 */
( function () {
	'use strict';

	var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	function setup( form ) {
		if ( form.getAttribute( 'data-babl-ready' ) ) {
			return;
		}
		form.setAttribute( 'data-babl-ready', '1' );

		var text = {};
		try {
			text = JSON.parse( form.getAttribute( 'data-babl-form' ) || '{}' );
		} catch ( e ) {
			text = {};
		}
		var started = Date.now();
		var timeInput = form.querySelector( 'input[name="babl_t"]' );
		var msg = form.querySelector( '.babl-fm__msg' );
		var button = form.querySelector( '.babl-fm__submit' );
		var label = button ? button.querySelector( '.babl-fm__submit-text' ) : null;
		var busy = false;

		// A message from a submit without JavaScript: bring it into view.
		if ( msg && ! msg.hidden && msg.textContent ) {
			msg.focus( { preventScroll: true } );
		}

		if ( ! window.fetch || ! window.FormData ) {
			// Plain post still works; only record the fill time.
			form.addEventListener( 'submit', function () {
				if ( timeInput ) {
					timeInput.value = String( Date.now() - started );
				}
			} );
			return;
		}

		form.noValidate = true;

		function fields() {
			return Array.prototype.slice.call( form.querySelectorAll( '[data-babl-field]' ) );
		}

		function controlsOf( field ) {
			return Array.prototype.slice.call( field.querySelectorAll( 'input, select, textarea' ) );
		}

		function errorNode( field ) {
			return field.querySelector( '.babl-fm__error' );
		}

		function setError( field, message ) {
			var node = errorNode( field );
			var controls = controlsOf( field );
			controls.forEach( function ( control ) {
				var ids = ( control.getAttribute( 'aria-describedby' ) || '' ).split( ' ' ).filter( function ( id ) {
					return id && ( ! node || id !== node.id );
				} );
				if ( message ) {
					control.setAttribute( 'aria-invalid', 'true' );
					if ( node ) {
						ids.push( node.id );
					}
				} else {
					control.removeAttribute( 'aria-invalid' );
				}
				if ( ids.length ) {
					control.setAttribute( 'aria-describedby', ids.join( ' ' ) );
				} else {
					control.removeAttribute( 'aria-describedby' );
				}
			} );
			if ( node ) {
				node.textContent = message || '';
				node.hidden = ! message;
			}
		}

		function clearErrors() {
			fields().forEach( function ( field ) {
				setError( field, '' );
			} );
		}

		function showMessage( message, ok ) {
			if ( ! msg ) {
				return;
			}
			msg.className = 'babl-fm__msg ' + ( ok ? 'is-success' : 'is-error' );
			msg.setAttribute( 'role', ok ? 'status' : 'alert' );
			msg.textContent = message || '';
			msg.hidden = ! message;
			if ( message ) {
				msg.focus( { preventScroll: true } );
				var box = msg.getBoundingClientRect();
				if ( box.top < 0 || box.bottom > window.innerHeight ) {
					var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
					msg.scrollIntoView( { behavior: reduce ? 'auto' : 'smooth', block: 'center' } );
				}
			}
		}

		// Client-side check of required fields and email format. Returns the first invalid field.
		function check() {
			var first = null;
			fields().forEach( function ( field ) {
				var type = field.getAttribute( 'data-babl-field' );
				var required = field.hasAttribute( 'data-babl-required' );
				var controls = controlsOf( field );
				var message = '';
				if ( 'radio' === type || 'checkboxes' === type ) {
					var picked = controls.some( function ( c ) {
						return c.checked;
					} );
					if ( required && ! picked ) {
						message = 'radio' === type ? ( text.req || '' ) : ( text.choose || '' );
					}
				} else if ( 'checkbox' === type || 'consent' === type ) {
					if ( required && controls[ 0 ] && ! controls[ 0 ].checked ) {
						message = 'consent' === type ? ( text.check || '' ) : ( text.req || '' );
					}
				} else if ( controls[ 0 ] ) {
					var value = String( controls[ 0 ].value || '' ).trim();
					if ( required && '' === value ) {
						message = text.req || '';
					} else if ( 'email' === type && '' !== value && ! EMAIL.test( value ) ) {
						message = text.email || '';
					}
				}
				setError( field, message );
				if ( message && ! first ) {
					first = field;
				}
			} );
			return first;
		}

		function focusField( field ) {
			var control = field && controlsOf( field )[ 0 ];
			if ( control ) {
				control.focus();
			}
		}

		function setBusy( on ) {
			busy = on;
			if ( ! button ) {
				return;
			}
			button.disabled = on;
			if ( on ) {
				button.setAttribute( 'aria-busy', 'true' );
			} else {
				button.removeAttribute( 'aria-busy' );
			}
			if ( label ) {
				if ( on ) {
					label.setAttribute( 'data-babl-text', label.textContent );
					label.textContent = text.busy || label.textContent;
				} else if ( label.getAttribute( 'data-babl-text' ) ) {
					label.textContent = label.getAttribute( 'data-babl-text' );
				}
			}
		}

		function showServerErrors( errors ) {
			var first = null;
			Object.keys( errors || {} ).forEach( function ( name ) {
				var control = form.querySelector( '[name="babl_f[' + name + ']"], [name="babl_f[' + name + '][]"]' );
				var field = control ? control.closest( '[data-babl-field]' ) : null;
				if ( field ) {
					setError( field, String( errors[ name ] ) );
					if ( ! first ) {
						first = field;
					}
				}
			} );
			return first;
		}

		form.addEventListener( 'submit', function ( event ) {
			event.preventDefault();
			if ( busy ) {
				return;
			}
			if ( timeInput ) {
				timeInput.value = String( Date.now() - started );
			}
			var invalid = check();
			if ( invalid ) {
				showMessage( text.error || '', false );
				focusField( invalid );
				return;
			}
			if ( msg ) {
				msg.hidden = true;
			}

			var data = new window.FormData( form );
			data.append( 'ajax', '1' );
			setBusy( true );

			window.fetch( form.getAttribute( 'action' ), {
				method: 'POST',
				body: data,
				credentials: 'same-origin',
				headers: { Accept: 'application/json' },
			} )
				.then( function ( response ) {
					return response.json().catch( function () {
						return { success: false, message: text.fail || '' };
					} );
				} )
				.then( function ( result ) {
					setBusy( false );
					result = result || {};
					if ( result.success ) {
						clearErrors();
						form.reset();
						started = Date.now();
						if ( result.redirect ) {
							window.location.assign( result.redirect );
							return;
						}
						showMessage( result.message || '', true );
						return;
					}
					var first = showServerErrors( result.errors );
					showMessage( result.message || text.fail || '', false );
					if ( first ) {
						focusField( first );
					}
				} )
				.catch( function () {
					setBusy( false );
					showMessage( text.fail || '', false );
				} );
		} );

		// Clear a field's error as soon as it is fixed. Uses "input" (while typing) rather than
		// "change" (on blur), so the layout never shifts under a click on the next field.
		function fixed( event ) {
			var field = event.target && event.target.closest ? event.target.closest( '[data-babl-field]' ) : null;
			var node = field ? errorNode( field ) : null;
			if ( ! node || node.hidden ) {
				return;
			}
			var ok = controlsOf( field ).some( function ( c ) {
				return ( 'checkbox' === c.type || 'radio' === c.type ) ? c.checked : '' !== String( c.value ).trim();
			} );
			if ( ok ) {
				setError( field, '' );
			}
		}
		form.addEventListener( 'input', fixed );
		form.addEventListener( 'change', fixed );
	}

	function init() {
		Array.prototype.forEach.call( document.querySelectorAll( 'form[data-babl-form]' ), setup );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
