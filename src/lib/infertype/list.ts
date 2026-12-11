import type {
	CustomField,
	ListFieldWithSubField,
	ListFieldWithSubFields,
	ListFieldWithTypes,
	SimpleListField
} from '@sveltia/cms';

import inferType from '.';
import { isOptional } from '../utils';
import inferObjectType from './object';

/**
 * This function specializes list type inference and must go through inferType for widget checking
 * @private
 * @param field from Sveltia configuration, `widget` property won't be checked here
 * @param hasTranslation enabled if i18n activated in Sveltia configuration
 * @param indent for output, if output has newline
 * @returns The inferred type, example: "string[]", '({ type: "a"; value: string; } | { type: "b"; value: number; })[]'
 */
export default function inferListType(
	field:
		| CustomField
		| SimpleListField
		| ListFieldWithSubField
		| ListFieldWithSubFields
		| ListFieldWithTypes,
	hasTranslation: boolean,
	indent: number = 0
): string {
	const hasSubfield: boolean = !!(field as ListFieldWithSubField).field;
	const hasSubfields: boolean = !!(field as ListFieldWithSubFields).fields;
	const hasTypes: boolean = !!(field as ListFieldWithTypes).types;

	if (Number(hasSubfield) + Number(hasSubfields) + Number(hasTypes) > 1)
		throw Error('"field", "fields", and "types" are mutually exclusive in "list" widget');

	if (
		!hasSubfield &&
		!hasSubfields &&
		!hasTypes &&
		(field as ListFieldWithSubFields).map_key_field
	)
		throw Error('`map_key_field` in "list" widget requires `fields` or `types` property');

	let staged = 'string';

	if (hasSubfield) {
		if ((field as ListFieldWithSubFields).map_key_field)
			throw Error('`map_key_field` is not allowed in "list" widget with `field`');

		const subfield = (field as ListFieldWithSubField).field;
		staged = inferType(subfield, hasTranslation, indent);

		const inconsistentI18n = hasTranslation && !subfield.i18n;
		const optional = isOptional(subfield);
		if (inconsistentI18n || optional) staged = `(${staged} | undefined)`;
	}

	// List is basically object with modification: {…} to {…}[] or Record<string, {…}>
	if (hasSubfields) {
		let fieldWithSubfields = field as ListFieldWithSubFields;

		// Field with `name == map_key_field` is no longer visible
		if (fieldWithSubfields.map_key_field) {
			// Copy + filter instead of direct delete
			fieldWithSubfields = {
				...fieldWithSubfields,
				fields: fieldWithSubfields.fields.filter(
					(each) => each.name !== fieldWithSubfields.map_key_field
				)
			};
		}

		staged = inferObjectType(fieldWithSubfields, hasTranslation, indent);
	}

	// Same with union variant:
	// ({…} | {…} | …) to ({…} | {…} | …)[] or Record<string, ({…} | {…} | …)>
	if (hasTypes) {
		let fieldWithTypes = field as ListFieldWithTypes;

		// Field with `name == map_key_field` is no longer visible
		if (fieldWithTypes.map_key_field) {
			// Copy + filter instead of direct delete
			fieldWithTypes = {
				...fieldWithTypes,
				types: fieldWithTypes.types.map((eachType) => ({
					...eachType,
					fields: eachType.fields?.filter(
						(eachMember) => eachMember.name !== fieldWithTypes.map_key_field
					)
				}))
			};
		}

		staged = inferObjectType(fieldWithTypes, hasTranslation, indent);
	}

	if ((field as ListFieldWithSubFields).map_key_field) return `Record<string, ${staged}>`;

	return staged + '[]';
}
