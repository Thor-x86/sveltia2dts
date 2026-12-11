import type { Field } from '@sveltia/cms';

import inferListType from './list';
import inferObjectType from './object';
import inferSelectType from './select';

/**
 * Obtain the applicable type for Typescript from a Sveltia's field
 * @param field from Sveltia configuration
 * @param hasTranslation enabled if i18n activated in Sveltia configuration
 * @param indent for output, if output has newline
 * @returns The inferred type, example: "float", "string[]", "{ code: string; lang: string }"
 */
export function inferType(
	field: Field,
	hasTranslation: boolean = false,
	indent: number = 0
): string {
	if (typeof field.name !== 'string')
		throw Error(`field name cannot be ${JSON.stringify(field.name)}`);

	switch (field.widget) {
		case 'color':
		case 'datetime':
		case 'file':
		case 'image':
		case 'markdown':
		case 'richtext':
		case 'text':
		case 'uuid':
		case undefined:
			break;
		case 'boolean':
		case 'number':
		case 'string':
			return field.widget;
		case 'code':
			if (field.output_code_only !== true) {
				return '{ code: string; lang: string }';
			}
			break;
		case 'compute':
			switch (field.value_type) {
				case undefined:
				case 'string':
				case 'int/string':
				case 'float/string':
					break;
				case 'int':
				case 'float':
					return 'number';
				default:
					return 'never';
			}
			break;
		case 'keyvalue':
			return 'Record<string, unknown>';
		case 'list':
			return inferListType(field, hasTranslation, indent);
		case 'map':
			switch (field.type) {
				case undefined:
				case 'Point':
					return '{ "type": "Point"; coordinates: [number, number]; }';
				case 'LineString':
					return '{ "type": "LineString"; coordinates: [number, number][]; }';
				case 'Polygon':
					return '{ "type": "Polygon"; coordinates: [number, number][][]; }';
				default:
					return 'never';
			}
		case 'object':
			return inferObjectType(field, hasTranslation, indent);
		case 'relation':
			if (field.multiple) return 'string[]';
			break;
		case 'select':
			return inferSelectType(field);
		case 'hidden':
		default:
			// Usually custom widget, library user must check first
			return 'unknown';
	}

	return 'string';
}

export default inferType;
