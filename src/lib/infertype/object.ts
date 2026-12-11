import type { CustomField, ObjectFieldWithSubFields, ObjectFieldWithTypes } from '@sveltia/cms';

import inferType from '.';
import { escapeString, isOptional, toSingleLineComment } from '../utils';

/**
 * This function specializes object type inference and must go through inferType for widget checking
 * @private
 * @param field from Sveltia configuration, `widget` property won't be checked here
 * @param hasTranslation enabled if i18n activated in Sveltia configuration
 * @param indent for output, if output has newline
 * @returns The inferred type, example: '{ "member_1": string, "member_2": number; }'
 */
export default function inferObjectType(
	field: ObjectFieldWithSubFields | ObjectFieldWithTypes | CustomField,
	hasTranslation: boolean,
	indent: number = 0
): string {
	const hasSubfields = Boolean((field as ObjectFieldWithSubFields).fields);
	const hasTypes = Boolean((field as ObjectFieldWithTypes).types);
	if (hasSubfields == hasTypes)
		throw new Error(`Object field ${field.name} must has either "fields" or "types", not both`);

	const indentStr = '\t'.repeat(indent);
	const subIndentStr = '\t'.repeat(indent + 1);

	if (hasTypes) {
		const fieldWithTypes = field as ObjectFieldWithTypes;
		const unionKey = fieldWithTypes.typeKey ?? 'type';
		const cleanUnionKey = escapeString(unionKey);
		const types = fieldWithTypes.types;
		const union = types
			.map((eachItem) => {
				if (typeof eachItem.name !== 'string')
					throw new Error(
						`${JSON.stringify(eachItem.name)} name cannot be assigned as ${cleanUnionKey} in ${field.name} union`
					);

				const itemKey = escapeString(eachItem.name);
				const elements = [
					`${subIndentStr}${toSingleLineComment(eachItem.label)}${cleanUnionKey}: ${itemKey};\n`
				];

				eachItem.fields?.forEach((eachMember) => {
					if (eachMember.name === unionKey)
						throw new Error(
							`${field.name}.${eachItem.name}.${eachMember.name} should not be exist because "${unionKey}" already reserved as union type key`
						);

					const dataType = inferType(eachMember, hasTranslation, indent + 1);
					const memberName = escapeString(eachMember.name);
					const inconsistentI18n = hasTranslation && !eachMember.i18n;
					const optional = isOptional(eachMember);
					const qMark = inconsistentI18n || optional ? '?' : '';
					const comment = toSingleLineComment(eachMember.label);
					elements.push(`${subIndentStr}${comment}${memberName}${qMark}: ${dataType};\n`);
				});

				return `{\n${elements.join('')}${indentStr}}`;
			})
			.join(' | ');

		return `(${union})`;
	}

	const subfields = (field as ObjectFieldWithSubFields).fields;
	const elements = subfields
		.map((each) => {
			const dataType = inferType(each, hasTranslation, indent + 1);
			const name = escapeString(each.name);
			const inconsistentI18n = hasTranslation && !each.i18n;
			const optional = isOptional(each);
			const qMark = inconsistentI18n || optional ? '?' : '';
			const comment = toSingleLineComment(each.label);
			return `${subIndentStr}${comment}${name}${qMark}: ${dataType};\n`;
		})
		.filter((each) => !!each)
		.join('');

	return `{\n${elements}${indentStr}}`;
}
