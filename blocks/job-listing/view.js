/**
 * Job Listing: shows the team buttons and drop-downs (they need JavaScript)
 * and filters the jobs. Without JavaScript every job stays visible.
 */
( function () {
	'use strict';

	function setup( box ) {
		var chips = Array.prototype.slice.call( box.querySelectorAll( '.babl-jl__chip' ) );
		var selects = Array.prototype.slice.call( box.querySelectorAll( '.babl-jl__select' ) );
		var jobs = Array.prototype.slice.call( box.querySelectorAll( '.babl-jl__job' ) );
		var count = box.querySelector( '.babl-jl__count' );
		var none = box.querySelector( '.babl-jl__none[hidden], .babl-jl__items + .babl-jl__none' );
		var one = box.getAttribute( 'data-one' ) || '';
		var many = box.getAttribute( 'data-many' ) || '%d';
		var zero = box.getAttribute( 'data-zero' ) || many.replace( '%d', '0' );
		var state = { department: '', location: '', type: '' };

		box.querySelectorAll( '.babl-jl__chips, .babl-jl__selects' ).forEach( function ( el ) {
			el.hidden = false;
		} );

		function apply() {
			var shown = 0;
			jobs.forEach( function ( job ) {
				var ok = ( ! state.department || job.getAttribute( 'data-department' ) === state.department ) &&
					( ! state.location || job.getAttribute( 'data-location' ) === state.location ) &&
					( ! state.type || job.getAttribute( 'data-type' ) === state.type );
				job.hidden = ! ok;
				shown += ok ? 1 : 0;
			} );
			if ( count ) {
				count.textContent = 0 === shown ? zero : ( 1 === shown ? one : many.replace( '%d', String( shown ) ) );
			}
			if ( none ) {
				none.hidden = shown > 0;
			}
		}

		chips.forEach( function ( chip ) {
			chip.addEventListener( 'click', function () {
				state.department = chip.getAttribute( 'data-filter' ) || '';
				chips.forEach( function ( other ) {
					other.setAttribute( 'aria-pressed', other === chip ? 'true' : 'false' );
				} );
				apply();
			} );
		} );

		selects.forEach( function ( select ) {
			select.addEventListener( 'change', function () {
				state[ select.getAttribute( 'data-select' ) ] = select.value;
				apply();
			} );
		} );
	}

	function init() {
		document.querySelectorAll( '.babl-jl:not([data-babl-ready])' ).forEach( function ( box ) {
			box.setAttribute( 'data-babl-ready', '1' );
			setup( box );
		} );
	}

	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
