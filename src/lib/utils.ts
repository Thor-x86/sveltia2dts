import type { Field, VisibleField } from '@sveltia/cms';

/**
 * Convert "Line 1\nLine 2" to "\"Line 1\\nLine 2\""
 * @private
 * @param input to be escaped as string literal
 * @returns escaped string for being embedded to DTS file
 */
export function escapeString(input: string): string {
	const unquotedOutput = input
		.replaceAll('\\', '\\\\')
		.replaceAll('\r', '')
		.replaceAll('\n', '\\n')
		.replaceAll('"', '\\"');

	return `"${unquotedOutput}"`;
}

/**
 * Convert label to /** single line JSDoc comment *\/
 * @private
 * @param input to be converted to single line comment
 * @returns Single line JSDoc comment
 */
export function toSingleLineComment(input?: string): string {
	if (input) {
		const cleanedLabel = input
			.replaceAll('*/', '*\\/')
			.replaceAll('\n', ' ')
			.replaceAll('\r', '');
		return `/** ${cleanedLabel} */ `;
	}

	return '';
}

/**
 * Check if the field marked as optional
 * @private
 * @param field can be any field variants
 * @returns true if field marked as optional or language-specific
 */
export function isOptional(field: Field): boolean {
	if ((field as VisibleField).required === false) return true;

	if (Array.isArray((field as VisibleField).required)) return true;

	return false;
}
