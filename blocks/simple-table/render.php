<?php
/**
 * Simple Table – a table built from a column list and rows typed as text.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a       = $attributes;
$babl_columns = babl_attr( $babl_a, 'columns', array() );
$babl_columns = is_array( $babl_columns ) ? array_slice( $babl_columns, 0, 12 ) : array();
$babl_cols    = array();
foreach ( $babl_columns as $babl_col ) {
	$babl_col   = is_array( $babl_col ) ? $babl_col : array();
	$babl_width = strtolower( trim( (string) babl_attr( $babl_col, 'width', '' ) ) );
	$babl_cols[] = array(
		'label' => (string) babl_attr( $babl_col, 'label', '' ),
		'align' => babl_choice( babl_attr( $babl_col, 'align', 'left' ), array( 'left', 'center', 'right' ), 'left' ),
		'width' => preg_match( '/^(auto|\d{1,4}(\.\d+)?(px|%|em|rem|ch))$/', $babl_width ) ? $babl_width : '',
	);
}

// One row per line, cells separated by |.
$babl_rows = array();
$babl_most = count( $babl_cols );
foreach ( preg_split( '/\r\n|\r|\n/', (string) babl_attr( $babl_a, 'rows', '' ) ) as $babl_line ) {
	if ( '' === trim( $babl_line ) ) {
		continue;
	}
	$babl_cells  = array_slice( array_map( 'trim', explode( '|', $babl_line ) ), 0, 12 );
	$babl_most   = max( $babl_most, count( $babl_cells ) );
	$babl_rows[] = $babl_cells;
	if ( count( $babl_rows ) >= 200 ) {
		break;
	}
}

if ( empty( $babl_rows ) && empty( $babl_cols ) ) {
	if ( current_user_can( 'edit_posts' ) ) {
		echo '<div ' . wp_kses_data( babl_wrapper( array( 'babl-tbl-note' ) ) ) . '>' . esc_html__( 'Add columns and rows to build the table.', 'bright-addons-blocks-library' ) . '</div>';
	}
	return;
}

// Columns typed in rows but not in the list get plain settings.
for ( $babl_i = count( $babl_cols ); $babl_i < $babl_most; $babl_i++ ) {
	$babl_cols[] = array(
		'label' => '',
		'align' => 'left',
		'width' => '',
	);
}

$babl_classes = array(
	'babl-tbl',
	'babl-tbl--lines-' . babl_choice( babl_attr( $babl_a, 'borders', 'rows' ), array( 'rows', 'all', 'none' ), 'rows' ),
	'babl-tbl--phone-' . babl_choice( babl_attr( $babl_a, 'phones', 'stack' ), array( 'stack', 'scroll' ), 'stack' ),
);
if ( babl_attr( $babl_a, 'striped', true ) ) {
	$babl_classes[] = 'is-striped';
}
if ( babl_attr( $babl_a, 'hover', true ) ) {
	$babl_classes[] = 'has-hover';
}
$babl_vars                      = babl_color_vars(
	$babl_a,
	array(
		'--babl-tbl-head-bg'   => 'headBg',
		'--babl-tbl-head-text' => 'headText',
		'--babl-tbl-bg'        => 'cellBg',
		'--babl-tbl-text'      => 'textColor',
		'--babl-tbl-line'      => 'lineColor',
		'--babl-tbl-stripe'    => 'stripeColor',
		'--babl-tbl-hover'     => 'hoverColor',
	)
);
$babl_vars['--babl-tbl-radius'] = min( 30, absint( babl_attr( $babl_a, 'radius', 14 ) ) ) . 'px';
$babl_caption                   = trim( (string) babl_attr( $babl_a, 'caption', '' ) );
$babl_cap_id                    = wp_unique_id( 'babl-tbl-' );
$babl_has_head                  = (bool) babl_attr( $babl_a, 'header', true );
$babl_row_head                  = (bool) babl_attr( $babl_a, 'firstCol', true );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars ) ); ?>>
	<?php if ( '' !== $babl_caption ) : ?>
		<p class="babl-tbl__caption" id="<?php echo esc_attr( $babl_cap_id ); ?>"><?php echo wp_kses_post( babl_kses( $babl_caption ) ); ?></p>
	<?php endif; ?>
	<div class="babl-tbl__scroll">
		<table class="babl-tbl__table"<?php echo '' !== $babl_caption ? ' aria-describedby="' . esc_attr( $babl_cap_id ) . '"' : ''; ?>>
			<?php if ( $babl_has_head ) : ?>
				<thead>
					<tr>
						<?php foreach ( $babl_cols as $babl_col ) : ?>
							<th scope="col" class="babl-tbl__cell--<?php echo esc_attr( $babl_col['align'] ); ?>"<?php echo '' !== $babl_col['width'] ? ' style="width:' . esc_attr( $babl_col['width'] ) . '"' : ''; ?>><?php echo wp_kses_post( babl_kses( $babl_col['label'] ) ); ?></th>
						<?php endforeach; ?>
					</tr>
				</thead>
			<?php endif; ?>
			<tbody>
				<?php foreach ( $babl_rows as $babl_cells ) : ?>
					<tr>
						<?php
						foreach ( $babl_cols as $babl_i => $babl_col ) :
							$babl_value = isset( $babl_cells[ $babl_i ] ) ? $babl_cells[ $babl_i ] : '';
							$babl_cell  = ( $babl_row_head && 0 === $babl_i ) ? 'th' : 'td';
							?>
							<<?php echo esc_html( $babl_cell ); ?><?php echo 'th' === $babl_cell ? ' scope="row"' : ''; ?> class="babl-tbl__cell--<?php echo esc_attr( $babl_col['align'] ); ?>" data-label="<?php echo esc_attr( wp_strip_all_tags( $babl_col['label'] ) ); ?>"><?php echo wp_kses_post( babl_kses( $babl_value ) ); ?></<?php echo esc_html( $babl_cell ); ?>>
						<?php endforeach; ?>
					</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
	</div>
</div>
