import type { CustomField, SelectField } from '@sveltia/cms';

/**
 * This function specializes select type inference and must go through inferType for widget checking
 * @private
 * @param field from Sveltia configuration, `widget` property won't be checked here
 * @param hasTranslation enabled if i18n activated in Sveltia configuration
 * @param indent for output, if output has newline
 * @returns The inferred type, example: '"option_1" | "option_2" | false'
 */
export default function inferSelectType(field: CustomField | SelectField): string {
	if (!Array.isArray(field.options))
		throw new Error(`"options" must be an array in "${field.name}" field`);

	const options: string[] = [];
	for (const each of field.options) {
		if (Object.keys(each).includes('value')) {
			options.push(JSON.stringify(each.value));
			continue;
		}

		options.push(JSON.stringify(each));
	}

	const serialized = options.join(' | ');

	if (field.multiple) return `(${serialized})[]`;

	return serialized;
}
