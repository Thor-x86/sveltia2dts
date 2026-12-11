import { assert, expect, test } from 'vitest';
import inferListType from './list';

const name = 'example';

test('Simple List', () => {
	expect(inferListType({ name, widget: 'list' }, false)).toBe('string[]');
});

const subfields = [
	{ name: 'implicit_string_member' },
	{ name: 'boolean_member', widget: 'boolean' },
	{ name: 'number_member', widget: 'number' },
	{ name: 'string_member', widget: 'string' },
	{ name: 'code_member', widget: 'code' },
	{ name: 'code_member_with_lang', widget: 'code', output_code_only: false },
	{ name: 'code_member_without_lang', widget: 'code', output_code_only: true },
	{ name: 'compute_member_undefined', widget: 'compute' },
	{ name: 'compute_member_string', widget: 'compute', value_type: 'string' },
	{ name: 'compute_member_int_string', widget: 'compute', value_type: 'int/string' },
	{ name: 'compute_member_float_string', widget: 'compute', value_type: 'float/string' },
	{ name: 'compute_member_int', widget: 'compute', value_type: 'int' },
	{ name: 'compute_member_float', widget: 'compute', value_type: 'float' },
	{ name: 'compute_member_invalid', widget: 'compute', value_type: 'meow' },
	{ name: 'keyvalue_member', widget: 'keyvalue' },
	{ name: 'map_member_undefined', widget: 'map' },
	{ name: 'map_member_point', widget: 'map', type: 'Point' },
	{ name: 'map_member_linestring', widget: 'map', type: 'LineString' },
	{ name: 'map_member_polygon', widget: 'map', type: 'Polygon' },
	{ name: 'relation_member', widget: 'relation' },
	{ name: 'relation_member_single', widget: 'relation', multiple: false },
	{ name: 'relation_member_multiple', widget: 'relation', multiple: true },
	{ name: 'hidden_member', widget: 'hidden' },
	{ name: 'custom_member', widget: 'meow' }
];

test('List with a Single Subfield', () => {
	const expectedOutputs = [
		'string[]',
		'boolean[]',
		'number[]',
		'string[]',
		'{ code: string; lang: string }[]',
		'{ code: string; lang: string }[]',
		'string[]',
		'string[]',
		'string[]',
		'string[]',
		'string[]',
		'number[]',
		'number[]',
		'never[]',
		'Record<string, unknown>[]',
		'{ "type": "Point"; coordinates: [number, number]; }[]',
		'{ "type": "Point"; coordinates: [number, number]; }[]',
		'{ "type": "LineString"; coordinates: [number, number][]; }[]',
		'{ "type": "Polygon"; coordinates: [number, number][][]; }[]',
		'string[]',
		'string[]',
		'string[][]',
		'unknown[]',
		'unknown[]'
	];

	assert(subfields.length === expectedOutputs.length, 'Please update `expectedOutputs`');

	for (let i = 0; i < subfields.length; i++) {
		expect(
			inferListType({ name, widget: 'list', field: subfields[i] }, false),
			`When widget is ${JSON.stringify(subfields[i].widget)}`
		).toBe(expectedOutputs[i]);
	}
});

test('List with a Single Optional Subfield', () => {
	const optionalSubfields = subfields.map((each) => ({ ...each, required: false }));

	const expectedOutputs = [
		'(string | undefined)[]',
		'(boolean | undefined)[]',
		'(number | undefined)[]',
		'(string | undefined)[]',
		'({ code: string; lang: string } | undefined)[]',
		'({ code: string; lang: string } | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(number | undefined)[]',
		'(number | undefined)[]',
		'(never | undefined)[]',
		'(Record<string, unknown> | undefined)[]',
		'({ "type": "Point"; coordinates: [number, number]; } | undefined)[]',
		'({ "type": "Point"; coordinates: [number, number]; } | undefined)[]',
		'({ "type": "LineString"; coordinates: [number, number][]; } | undefined)[]',
		'({ "type": "Polygon"; coordinates: [number, number][][]; } | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string[] | undefined)[]',
		'(unknown | undefined)[]',
		'(unknown | undefined)[]'
	];

	assert(optionalSubfields.length === expectedOutputs.length, 'Please update `expectedOutputs`');

	for (let i = 0; i < optionalSubfields.length; i++) {
		expect(
			inferListType({ name, widget: 'list', field: optionalSubfields[i] }, false),
			`When widget is ${JSON.stringify(optionalSubfields[i].widget)}`
		).toBe(expectedOutputs[i]);
	}
});

test('List with a Single Subfield and Inconsistent I18n', () => {
	const expectedOutputs = [
		'(string | undefined)[]',
		'(boolean | undefined)[]',
		'(number | undefined)[]',
		'(string | undefined)[]',
		'({ code: string; lang: string } | undefined)[]',
		'({ code: string; lang: string } | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(number | undefined)[]',
		'(number | undefined)[]',
		'(never | undefined)[]',
		'(Record<string, unknown> | undefined)[]',
		'({ "type": "Point"; coordinates: [number, number]; } | undefined)[]',
		'({ "type": "Point"; coordinates: [number, number]; } | undefined)[]',
		'({ "type": "LineString"; coordinates: [number, number][]; } | undefined)[]',
		'({ "type": "Polygon"; coordinates: [number, number][][]; } | undefined)[]',
		'(string | undefined)[]',
		'(string | undefined)[]',
		'(string[] | undefined)[]',
		'(unknown | undefined)[]',
		'(unknown | undefined)[]'
	];

	assert(subfields.length === expectedOutputs.length, 'Please update `expectedOutputs`');

	for (let i = 0; i < subfields.length; i++) {
		expect(
			inferListType({ name, widget: 'list', field: subfields[i] }, true),
			`When widget is ${JSON.stringify(subfields[i].widget)}`
		).toBe(expectedOutputs[i]);
	}
});

const labeledSubfields = [
	{ name: 'implicit_string_member', label: 'Implicitly String Member' },
	{ name: 'stray_label', widget: 'string', label: 'The /** Annoying\nStray */ Label' },
	{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
	{ name: 'number_member', widget: 'number', label: 'Number Member' },
	{ name: 'string_member', widget: 'string', label: 'String Member' },
	{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
	{ name: 'custom_member', widget: 'meow', label: 'Custom Member' }
];

test('Indented List with Labeled Subfields', () => {
	const expectedOutput = `{
		/** Implicitly String Member */ "implicit_string_member": string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
		/** Boolean Member */ "boolean_member": boolean;
		/** Number Member */ "number_member": number;
		/** String Member */ "string_member": string;
		/** Hidden Member */ "hidden_member": unknown;
		/** Custom Member */ "custom_member": unknown;
	}[]`;

	expect(inferListType({ name, widget: 'list', fields: labeledSubfields }, false, 1)).toBe(
		expectedOutput
	);
});

test('Indented Categorized List with Labeled Subfields', () => {
	const expectedOutput = `Record<string, {
		/** Implicitly String Member */ "implicit_string_member": string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
		/** Boolean Member */ "boolean_member": boolean;
		/** Number Member */ "number_member": number;
		/** Hidden Member */ "hidden_member": unknown;
		/** Custom Member */ "custom_member": unknown;
	}>`;

	expect(
		inferListType(
			{ name, widget: 'list', fields: labeledSubfields, map_key_field: 'string_member' },
			false,
			1
		)
	).toBe(expectedOutput);
});

const labeledTypes = [
	{
		name: 'variant_1',
		label: 'Variant #1',
		fields: [
			{ name: 'category', widget: 'string', label: 'For testing map_key_field' },
			{ name: 'implicit_string_member', label: 'Implicitly String Member' },
			{ name: 'stray_label', widget: 'string', label: 'The /** Annoying\nStray */ Label' }
		]
	},
	{
		name: 'variant_2',
		label: 'Variant #2',
		fields: [
			{ name: 'category', widget: 'string', label: 'For testing map_key_field' },
			{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
			{ name: 'number_member', widget: 'number', label: 'Number Member' },
			{ name: 'string_member', widget: 'string', label: 'String Member' }
		]
	},
	{
		name: 'variant_3',
		label: 'Variant #3',
		fields: [
			{ name: 'category', widget: 'string', label: 'For testing map_key_field' },
			{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
			{ name: 'custom_member', widget: 'meow', label: 'Custom Member' }
		]
	}
];

test('Indented List with Types', () => {
	const expectedOutput = `({
		/** Variant #1 */ "type": "variant_1";
		/** For testing map_key_field */ "category": string;
		/** Implicitly String Member */ "implicit_string_member": string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
	} | {
		/** Variant #2 */ "type": "variant_2";
		/** For testing map_key_field */ "category": string;
		/** Boolean Member */ "boolean_member": boolean;
		/** Number Member */ "number_member": number;
		/** String Member */ "string_member": string;
	} | {
		/** Variant #3 */ "type": "variant_3";
		/** For testing map_key_field */ "category": string;
		/** Hidden Member */ "hidden_member": unknown;
		/** Custom Member */ "custom_member": unknown;
	})[]`;

	expect(
		inferListType({ name, widget: 'list', types: labeledTypes }, false, 1),
		'First Attempt'
	).toBe(expectedOutput);

	expect(
		inferListType({ name, widget: 'list', types: labeledTypes }, false, 1),
		'Second Attempt'
	).toBe(expectedOutput);
});

test('Indented Categorized List with Types', () => {
	const expectedOutput = `Record<string, ({
		/** Variant #1 */ "type": "variant_1";
		/** Implicitly String Member */ "implicit_string_member": string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
	} | {
		/** Variant #2 */ "type": "variant_2";
		/** Boolean Member */ "boolean_member": boolean;
		/** Number Member */ "number_member": number;
		/** String Member */ "string_member": string;
	} | {
		/** Variant #3 */ "type": "variant_3";
		/** Hidden Member */ "hidden_member": unknown;
		/** Custom Member */ "custom_member": unknown;
	})>`;

	expect(
		inferListType(
			{ name, widget: 'list', types: labeledTypes, map_key_field: 'category' },
			false,
			1
		),
		'First Attempt'
	).toBe(expectedOutput);

	expect(
		inferListType(
			{ name, widget: 'list', types: labeledTypes, map_key_field: 'category' },
			false,
			1
		),
		'Second Attempt'
	).toBe(expectedOutput);
});

test('Error on field/fields/types combo', () => {
	const comboError = '"field", "fields", and "types" are mutually exclusive in "list" widget';

	expect(
		() =>
			inferListType(
				{ name, widget: 'list', field: subfields[0], fields: labeledSubfields },
				false
			),
		'field + fields'
	).toThrow(comboError);

	expect(
		() =>
			inferListType(
				{ name, widget: 'list', field: subfields[0], types: labeledTypes },
				false
			),
		'field + types'
	).toThrow(comboError);

	expect(
		() =>
			inferListType(
				{ name, widget: 'list', fields: labeledSubfields, types: labeledTypes },
				false
			),
		'fields + types'
	).toThrow(comboError);
});

test('Error on Simple List with `map_key_field` property', () => {
	expect(() =>
		inferListType({ name, widget: 'list', map_key_field: 'string_member' }, false)
	).toThrow('`map_key_field` in "list" widget requires `fields` or `types` property');
});

test('Error on `map_key_field` + `field` properties', () => {
	expect(() =>
		inferListType(
			{ name, widget: 'list', field: subfields[0], map_key_field: 'string_member' },
			false
		)
	).toThrow('`map_key_field` is not allowed in "list" widget with `field`');
});
