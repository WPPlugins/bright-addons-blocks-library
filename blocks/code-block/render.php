<?php
/**
 * Code Block – front-end markup. The code is printed as escaped plain text,
 * already split into lines (so line numbers and highlighted lines work
 * without JavaScript). view.js adds the syntax colors with the bundled Prism.
 *
 * @package BrightAddonsBlocksLibrary
 * @var array $attributes Block attributes.
 */

defined( 'ABSPATH' ) || exit;

$babl_a     = $attributes;
$babl_langs = array(
	'plain'      => __( 'Plain text', 'bright-addons-blocks-library' ),
	'markup'     => 'HTML / XML',
	'css'        => 'CSS',
	'scss'       => 'SCSS',
	'javascript' => 'JavaScript',
	'typescript' => 'TypeScript',
	'jsx'        => 'JSX',
	'tsx'        => 'TSX',
	'json'       => 'JSON',
	'php'        => 'PHP',
	'python'     => 'Python',
	'bash'       => 'Bash / Shell',
	'sql'        => 'SQL',
	'yaml'       => 'YAML',
	'java'       => 'Java',
	'c'          => 'C',
	'cpp'        => 'C++',
	'csharp'     => 'C#',
	'go'         => 'Go',
	'ruby'       => 'Ruby',
	'rust'       => 'Rust',
	'diff'       => 'Diff',
	'ini'        => 'INI',
	'docker'     => 'Dockerfile',
	'nginx'      => 'Nginx',
	'apacheconf' => 'Apache (.htaccess)',
);

// Normalise line endings, drop empty lines at the end, keep indentation at the start.
$babl_code = rtrim( str_replace( array( "\r\n", "\r" ), "\n", (string) babl_attr( $babl_a, 'code' ) ) );

if ( '' === $babl_code ) {
	if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
		echo '<p class="babl-code__empty">' . esc_html__( 'Paste your code in the block settings.', 'bright-addons-blocks-library' ) . '</p>';
	}
	return;
}

$babl_lang     = (string) babl_attr( $babl_a, 'language', 'php' );
$babl_lang     = isset( $babl_langs[ $babl_lang ] ) ? $babl_lang : 'plain';
$babl_numbered = (bool) babl_attr( $babl_a, 'lineNumbers', true );
$babl_start    = max( 1, min( 100000, absint( babl_attr( $babl_a, 'startLine', 1 ) ) ) );
$babl_file     = trim( (string) babl_attr( $babl_a, 'fileName' ) );
$babl_show_l   = (bool) babl_attr( $babl_a, 'showLanguage', true ) && 'plain' !== $babl_lang;
$babl_l_label  = trim( (string) babl_attr( $babl_a, 'languageLabel' ) );
$babl_l_label  = '' !== $babl_l_label ? $babl_l_label : $babl_langs[ $babl_lang ];
$babl_copy     = (bool) babl_attr( $babl_a, 'copy', true );
$babl_copy_t   = trim( (string) babl_attr( $babl_a, 'copyText' ) );
$babl_copy_t   = '' !== $babl_copy_t ? $babl_copy_t : __( 'Copy', 'bright-addons-blocks-library' );
$babl_done_t   = trim( (string) babl_attr( $babl_a, 'copiedText' ) );
$babl_done_t   = '' !== $babl_done_t ? $babl_done_t : __( 'Copied', 'bright-addons-blocks-library' );
$babl_theme    = babl_choice( babl_attr( $babl_a, 'theme', 'dark' ), array( 'dark', 'light' ), 'dark' );
$babl_max_h    = min( 2000, absint( babl_attr( $babl_a, 'maxHeight', 0 ) ) );
$babl_size     = max( 10, min( 28, absint( babl_attr( $babl_a, 'codeSize', 14 ) ) ) );

// Lines to mark, from text like "2, 5-7" (at most 500 lines).
$babl_marked = array();
foreach ( explode( ',', (string) babl_attr( $babl_a, 'highlightLines' ) ) as $babl_part ) {
	$babl_part = trim( $babl_part );
	if ( preg_match( '/^(\d{1,6})\s*-\s*(\d{1,6})$/', $babl_part, $babl_m ) ) {
		$babl_to = min( (int) $babl_m[2], (int) $babl_m[1] + 500 );
		for ( $babl_i = (int) $babl_m[1]; $babl_i <= $babl_to; $babl_i++ ) {
			$babl_marked[ $babl_i ] = true;
		}
	} elseif ( preg_match( '/^\d{1,6}$/', $babl_part ) ) {
		$babl_marked[ (int) $babl_part ] = true;
	}
	if ( count( $babl_marked ) > 500 ) {
		break;
	}
}
unset( $babl_marked[0] );

$babl_vars = babl_color_vars(
	$babl_a,
	array(
		'--babl-code-bg'       => 'boxBg',
		'--babl-code-text'     => 'codeColor',
		'--babl-code-function' => 'accent',
	)
);
$babl_vars['--babl-code-size']  = $babl_size . 'px';
$babl_vars['--babl-code-start'] = (string) ( $babl_start - 1 );
if ( $babl_max_h >= 80 ) {
	$babl_vars['--babl-code-max'] = $babl_max_h . 'px';
}

$babl_classes = array(
	'babl-code',
	'babl-code--' . $babl_theme,
	$babl_numbered ? 'is-numbered' : '',
	babl_attr( $babl_a, 'wrap', false ) ? 'is-wrap' : '',
);
$babl_has_bar = '' !== $babl_file || $babl_show_l || $babl_copy;
/* translators: %s: file name or language name. */
$babl_aria  = sprintf( __( 'Code: %s', 'bright-addons-blocks-library' ), '' !== $babl_file ? $babl_file : $babl_langs[ $babl_lang ] );
$babl_lines = explode( "\n", $babl_code );
?>
<div <?php echo wp_kses_data( babl_wrapper( $babl_classes, $babl_vars, array( 'data-lang' => $babl_lang, 'data-start' => (string) $babl_start ) ) ); ?>>
	<?php if ( $babl_has_bar ) : ?>
		<div class="babl-code__bar">
			<span class="babl-code__dots" aria-hidden="true"><i></i><i></i><i></i></span>
			<?php if ( '' !== $babl_file ) : ?>
				<span class="babl-code__file"><?php echo esc_html( $babl_file ); ?></span>
			<?php endif; ?>
			<?php if ( $babl_show_l ) : ?>
				<span class="babl-code__lang"><?php echo esc_html( $babl_l_label ); ?></span>
			<?php endif; ?>
			<?php if ( $babl_copy ) : ?>
				<button type="button" class="babl-code__copy" data-copied="<?php echo esc_attr( $babl_done_t ); ?>">
					<?php babl_the_icon( 'copy' ); ?>
					<span class="babl-code__copy-text"><?php echo esc_html( $babl_copy_t ); ?></span>
				</button>
				<span class="babl-sr-only babl-code__status" role="status" aria-live="polite"></span>
			<?php endif; ?>
		</div>
	<?php endif; ?>
	<?php // No white space inside <pre>: it would show. Each line is a block, so selecting by hand keeps the line breaks. ?>
	<pre class="babl-code__pre" tabindex="0" aria-label="<?php echo esc_attr( $babl_aria ); ?>"><code class="babl-code__code"><?php foreach ( $babl_lines as $babl_index => $babl_line ) : ?><span class="babl-code__line<?php echo isset( $babl_marked[ $babl_start + $babl_index ] ) ? ' is-mark' : ''; ?>"><?php echo esc_html( $babl_line ); ?></span><?php endforeach; ?></code></pre>
</div>
