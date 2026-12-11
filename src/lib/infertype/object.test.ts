import { expect, test } from 'vitest';
import inferObjectType from './object';

const name = 'example';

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

test('Object with Subfields', () => {
	const expectedOutput = `{
	"implicit_string_member": string;
	"boolean_member": boolean;
	"number_member": number;
	"string_member": string;
	"code_member": { code: string; lang: string };
	"code_member_with_lang": { code: string; lang: string };
	"code_member_without_lang": string;
	"compute_member_undefined": string;
	"compute_member_string": string;
	"compute_member_int_string": string;
	"compute_member_float_string": string;
	"compute_member_int": number;
	"compute_member_float": number;
	"compute_member_invalid": never;
	"keyvalue_member": Record<string, unknown>;
	"map_member_undefined": { "type": "Point"; coordinates: [number, number]; };
	"map_member_point": { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring": { "type": "LineString"; coordinates: [number, number][]; };
	"map_member_polygon": { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member": string;
	"relation_member_single": string;
	"relation_member_multiple": string[];
	"hidden_member": unknown;
	"custom_member": unknown;
}`;

	expect(inferObjectType({ name, widget: 'object', fields: subfields }, false)).toBe(
		expectedOutput
	);
});

test('Indented Object with Subfields', () => {
	const expectedOutput = `{
		"implicit_string_member": string;
		"boolean_member": boolean;
		"number_member": number;
		"string_member": string;
		"code_member": { code: string; lang: string };
		"code_member_with_lang": { code: string; lang: string };
		"code_member_without_lang": string;
		"compute_member_undefined": string;
		"compute_member_string": string;
		"compute_member_int_string": string;
		"compute_member_float_string": string;
		"compute_member_int": number;
		"compute_member_float": number;
		"compute_member_invalid": never;
		"keyvalue_member": Record<string, unknown>;
		"map_member_undefined": { "type": "Point"; coordinates: [number, number]; };
		"map_member_point": { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring": { "type": "LineString"; coordinates: [number, number][]; };
		"map_member_polygon": { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member": string;
		"relation_member_single": string;
		"relation_member_multiple": string[];
		"hidden_member": unknown;
		"custom_member": unknown;
	}`;

	expect(inferObjectType({ name, widget: 'object', fields: subfields }, false, 1)).toBe(
		expectedOutput
	);
});

test('Object with Optional Subfields', () => {
	const fields = subfields.map((each) => ({ ...each, required: false }));

	const expectedOutput = `{
	"implicit_string_member"?: string;
	"boolean_member"?: boolean;
	"number_member"?: number;
	"string_member"?: string;
	"code_member"?: { code: string; lang: string };
	"code_member_with_lang"?: { code: string; lang: string };
	"code_member_without_lang"?: string;
	"compute_member_undefined"?: string;
	"compute_member_string"?: string;
	"compute_member_int_string"?: string;
	"compute_member_float_string"?: string;
	"compute_member_int"?: number;
	"compute_member_float"?: number;
	"compute_member_invalid"?: never;
	"keyvalue_member"?: Record<string, unknown>;
	"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
	"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member"?: string;
	"relation_member_single"?: string;
	"relation_member_multiple"?: string[];
	"hidden_member"?: unknown;
	"custom_member"?: unknown;
}`;

	expect(inferObjectType({ name, widget: 'object', fields }, false)).toBe(expectedOutput);
});

test('Indented Object with Optional Subfields', () => {
	const fields = subfields.map((each) => ({ ...each, required: false }));

	const expectedOutput = `{
		"implicit_string_member"?: string;
		"boolean_member"?: boolean;
		"number_member"?: number;
		"string_member"?: string;
		"code_member"?: { code: string; lang: string };
		"code_member_with_lang"?: { code: string; lang: string };
		"code_member_without_lang"?: string;
		"compute_member_undefined"?: string;
		"compute_member_string"?: string;
		"compute_member_int_string"?: string;
		"compute_member_float_string"?: string;
		"compute_member_int"?: number;
		"compute_member_float"?: number;
		"compute_member_invalid"?: never;
		"keyvalue_member"?: Record<string, unknown>;
		"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
		"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member"?: string;
		"relation_member_single"?: string;
		"relation_member_multiple"?: string[];
		"hidden_member"?: unknown;
		"custom_member"?: unknown;
	}`;

	expect(inferObjectType({ name, widget: 'object', fields }, false, 1)).toBe(expectedOutput);
});

test('Object with Subfields and Inconsistent i18n', () => {
	const expectedOutput = `{
	"implicit_string_member"?: string;
	"boolean_member"?: boolean;
	"number_member"?: number;
	"string_member"?: string;
	"code_member"?: { code: string; lang: string };
	"code_member_with_lang"?: { code: string; lang: string };
	"code_member_without_lang"?: string;
	"compute_member_undefined"?: string;
	"compute_member_string"?: string;
	"compute_member_int_string"?: string;
	"compute_member_float_string"?: string;
	"compute_member_int"?: number;
	"compute_member_float"?: number;
	"compute_member_invalid"?: never;
	"keyvalue_member"?: Record<string, unknown>;
	"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
	"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member"?: string;
	"relation_member_single"?: string;
	"relation_member_multiple"?: string[];
	"hidden_member"?: unknown;
	"custom_member"?: unknown;
}`;

	expect(inferObjectType({ name, widget: 'object', fields: subfields }, true)).toBe(
		expectedOutput
	);
});

test('Indented Object with Subfields and Inconsistent i18n', () => {
	const expectedOutput = `{
		"implicit_string_member"?: string;
		"boolean_member"?: boolean;
		"number_member"?: number;
		"string_member"?: string;
		"code_member"?: { code: string; lang: string };
		"code_member_with_lang"?: { code: string; lang: string };
		"code_member_without_lang"?: string;
		"compute_member_undefined"?: string;
		"compute_member_string"?: string;
		"compute_member_int_string"?: string;
		"compute_member_float_string"?: string;
		"compute_member_int"?: number;
		"compute_member_float"?: number;
		"compute_member_invalid"?: never;
		"keyvalue_member"?: Record<string, unknown>;
		"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
		"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member"?: string;
		"relation_member_single"?: string;
		"relation_member_multiple"?: string[];
		"hidden_member"?: unknown;
		"custom_member"?: unknown;
	}`;

	expect(inferObjectType({ name, widget: 'object', fields: subfields }, true, 1)).toBe(
		expectedOutput
	);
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

test('Object with Labeled Subfields', () => {
	const expectedOutput = `{
	/** Implicitly String Member */ "implicit_string_member": string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
	/** Boolean Member */ "boolean_member": boolean;
	/** Number Member */ "number_member": number;
	/** String Member */ "string_member": string;
	/** Hidden Member */ "hidden_member": unknown;
	/** Custom Member */ "custom_member": unknown;
}`;

	expect(inferObjectType({ name, widget: 'object', fields: labeledSubfields }, false)).toBe(
		expectedOutput
	);
});

test('Indented Object with Labeled Subfields', () => {
	const expectedOutput = `{
		/** Implicitly String Member */ "implicit_string_member": string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
		/** Boolean Member */ "boolean_member": boolean;
		/** Number Member */ "number_member": number;
		/** String Member */ "string_member": string;
		/** Hidden Member */ "hidden_member": unknown;
		/** Custom Member */ "custom_member": unknown;
	}`;

	expect(inferObjectType({ name, widget: 'object', fields: labeledSubfields }, false, 1)).toBe(
		expectedOutput
	);
});

test('Object with Labeled Optional Subfields', () => {
	const fields = labeledSubfields.map((each) => ({ ...each, required: false }));

	const expectedOutput = `{
	/** Implicitly String Member */ "implicit_string_member"?: string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
	/** Boolean Member */ "boolean_member"?: boolean;
	/** Number Member */ "number_member"?: number;
	/** String Member */ "string_member"?: string;
	/** Hidden Member */ "hidden_member"?: unknown;
	/** Custom Member */ "custom_member"?: unknown;
}`;

	expect(inferObjectType({ name, widget: 'object', fields }, false)).toBe(expectedOutput);
});

test('Indented Object with Labeled Optional Subfields', () => {
	const fields = labeledSubfields.map((each) => ({ ...each, required: false }));

	const expectedOutput = `{
		/** Implicitly String Member */ "implicit_string_member"?: string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
		/** Boolean Member */ "boolean_member"?: boolean;
		/** Number Member */ "number_member"?: number;
		/** String Member */ "string_member"?: string;
		/** Hidden Member */ "hidden_member"?: unknown;
		/** Custom Member */ "custom_member"?: unknown;
	}`;

	expect(inferObjectType({ name, widget: 'object', fields }, false, 1)).toBe(expectedOutput);
});

const types = [
	{
		name: 'variant_1',
		fields: [
			{ name: 'implicit_string_member' },
			{ name: 'boolean_member', widget: 'boolean' },
			{ name: 'number_member', widget: 'number' },
			{ name: 'string_member', widget: 'string' },
			{ name: 'code_member', widget: 'code' },
			{ name: 'code_member_with_lang', widget: 'code', output_code_only: false }
		]
	},
	{
		name: 'variant_2',
		fields: [
			{ name: 'code_member_without_lang', widget: 'code', output_code_only: true },
			{ name: 'compute_member_undefined', widget: 'compute' },
			{ name: 'compute_member_string', widget: 'compute', value_type: 'string' },
			{ name: 'compute_member_int_string', widget: 'compute', value_type: 'int/string' },
			{ name: 'compute_member_float_string', widget: 'compute', value_type: 'float/string' },
			{ name: 'compute_member_int', widget: 'compute', value_type: 'int' }
		]
	},
	{
		name: 'variant_3',
		fields: [
			{ name: 'compute_member_float', widget: 'compute', value_type: 'float' },
			{ name: 'compute_member_invalid', widget: 'compute', value_type: 'meow' },
			{ name: 'keyvalue_member', widget: 'keyvalue' },
			{ name: 'map_member_undefined', widget: 'map' },
			{ name: 'map_member_point', widget: 'map', type: 'Point' },
			{ name: 'map_member_linestring', widget: 'map', type: 'LineString' }
		]
	},
	{
		name: 'variant_4',
		fields: [
			{ name: 'map_member_polygon', widget: 'map', type: 'Polygon' },
			{ name: 'relation_member', widget: 'relation' },
			{ name: 'relation_member_single', widget: 'relation', multiple: false },
			{ name: 'relation_member_multiple', widget: 'relation', multiple: true },
			{ name: 'hidden_member', widget: 'hidden' },
			{ name: 'custom_member', widget: 'meow' }
		]
	}
];

test('Object with Types', () => {
	const expectedOutput = `({
	"type": "variant_1";
	"implicit_string_member": string;
	"boolean_member": boolean;
	"number_member": number;
	"string_member": string;
	"code_member": { code: string; lang: string };
	"code_member_with_lang": { code: string; lang: string };
} | {
	"type": "variant_2";
	"code_member_without_lang": string;
	"compute_member_undefined": string;
	"compute_member_string": string;
	"compute_member_int_string": string;
	"compute_member_float_string": string;
	"compute_member_int": number;
} | {
	"type": "variant_3";
	"compute_member_float": number;
	"compute_member_invalid": never;
	"keyvalue_member": Record<string, unknown>;
	"map_member_undefined": { "type": "Point"; coordinates: [number, number]; };
	"map_member_point": { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring": { "type": "LineString"; coordinates: [number, number][]; };
} | {
	"type": "variant_4";
	"map_member_polygon": { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member": string;
	"relation_member_single": string;
	"relation_member_multiple": string[];
	"hidden_member": unknown;
	"custom_member": unknown;
})`;

	expect(inferObjectType({ name, widget: 'object', types }, false)).toBe(expectedOutput);
});

test('Indented Object with Types', () => {
	const expectedOutput = `({
		"type": "variant_1";
		"implicit_string_member": string;
		"boolean_member": boolean;
		"number_member": number;
		"string_member": string;
		"code_member": { code: string; lang: string };
		"code_member_with_lang": { code: string; lang: string };
	} | {
		"type": "variant_2";
		"code_member_without_lang": string;
		"compute_member_undefined": string;
		"compute_member_string": string;
		"compute_member_int_string": string;
		"compute_member_float_string": string;
		"compute_member_int": number;
	} | {
		"type": "variant_3";
		"compute_member_float": number;
		"compute_member_invalid": never;
		"keyvalue_member": Record<string, unknown>;
		"map_member_undefined": { "type": "Point"; coordinates: [number, number]; };
		"map_member_point": { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring": { "type": "LineString"; coordinates: [number, number][]; };
	} | {
		"type": "variant_4";
		"map_member_polygon": { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member": string;
		"relation_member_single": string;
		"relation_member_multiple": string[];
		"hidden_member": unknown;
		"custom_member": unknown;
	})`;

	expect(inferObjectType({ name, widget: 'object', types }, false, 1)).toBe(expectedOutput);
});

test('Object with Types and Optional Subfields', () => {
	const modifiedTypes = types.map((eachOption) => ({
		...eachOption,
		fields: eachOption.fields.map((eachMember) => ({ ...eachMember, required: false }))
	}));

	const expectedOutput = `({
	"type": "variant_1";
	"implicit_string_member"?: string;
	"boolean_member"?: boolean;
	"number_member"?: number;
	"string_member"?: string;
	"code_member"?: { code: string; lang: string };
	"code_member_with_lang"?: { code: string; lang: string };
} | {
	"type": "variant_2";
	"code_member_without_lang"?: string;
	"compute_member_undefined"?: string;
	"compute_member_string"?: string;
	"compute_member_int_string"?: string;
	"compute_member_float_string"?: string;
	"compute_member_int"?: number;
} | {
	"type": "variant_3";
	"compute_member_float"?: number;
	"compute_member_invalid"?: never;
	"keyvalue_member"?: Record<string, unknown>;
	"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
} | {
	"type": "variant_4";
	"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member"?: string;
	"relation_member_single"?: string;
	"relation_member_multiple"?: string[];
	"hidden_member"?: unknown;
	"custom_member"?: unknown;
})`;

	expect(inferObjectType({ name, widget: 'object', types: modifiedTypes }, false)).toBe(
		expectedOutput
	);
});

test('Indented Object with Types and Optional Subfields', () => {
	const modifiedTypes = types.map((eachOption) => ({
		...eachOption,
		fields: eachOption.fields.map((eachMember) => ({ ...eachMember, required: false }))
	}));

	const expectedOutput = `({
		"type": "variant_1";
		"implicit_string_member"?: string;
		"boolean_member"?: boolean;
		"number_member"?: number;
		"string_member"?: string;
		"code_member"?: { code: string; lang: string };
		"code_member_with_lang"?: { code: string; lang: string };
	} | {
		"type": "variant_2";
		"code_member_without_lang"?: string;
		"compute_member_undefined"?: string;
		"compute_member_string"?: string;
		"compute_member_int_string"?: string;
		"compute_member_float_string"?: string;
		"compute_member_int"?: number;
	} | {
		"type": "variant_3";
		"compute_member_float"?: number;
		"compute_member_invalid"?: never;
		"keyvalue_member"?: Record<string, unknown>;
		"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
	} | {
		"type": "variant_4";
		"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member"?: string;
		"relation_member_single"?: string;
		"relation_member_multiple"?: string[];
		"hidden_member"?: unknown;
		"custom_member"?: unknown;
	})`;

	expect(inferObjectType({ name, widget: 'object', types: modifiedTypes }, false, 1)).toBe(
		expectedOutput
	);
});

test('Object with Types and Inconsistent I18n', () => {
	const expectedOutput = `({
	"type": "variant_1";
	"implicit_string_member"?: string;
	"boolean_member"?: boolean;
	"number_member"?: number;
	"string_member"?: string;
	"code_member"?: { code: string; lang: string };
	"code_member_with_lang"?: { code: string; lang: string };
} | {
	"type": "variant_2";
	"code_member_without_lang"?: string;
	"compute_member_undefined"?: string;
	"compute_member_string"?: string;
	"compute_member_int_string"?: string;
	"compute_member_float_string"?: string;
	"compute_member_int"?: number;
} | {
	"type": "variant_3";
	"compute_member_float"?: number;
	"compute_member_invalid"?: never;
	"keyvalue_member"?: Record<string, unknown>;
	"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
	"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
} | {
	"type": "variant_4";
	"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
	"relation_member"?: string;
	"relation_member_single"?: string;
	"relation_member_multiple"?: string[];
	"hidden_member"?: unknown;
	"custom_member"?: unknown;
})`;

	expect(inferObjectType({ name, widget: 'object', types }, true)).toBe(expectedOutput);
});

test('Indented Object with Types and Inconsistent I18n', () => {
	const expectedOutput = `({
		"type": "variant_1";
		"implicit_string_member"?: string;
		"boolean_member"?: boolean;
		"number_member"?: number;
		"string_member"?: string;
		"code_member"?: { code: string; lang: string };
		"code_member_with_lang"?: { code: string; lang: string };
	} | {
		"type": "variant_2";
		"code_member_without_lang"?: string;
		"compute_member_undefined"?: string;
		"compute_member_string"?: string;
		"compute_member_int_string"?: string;
		"compute_member_float_string"?: string;
		"compute_member_int"?: number;
	} | {
		"type": "variant_3";
		"compute_member_float"?: number;
		"compute_member_invalid"?: never;
		"keyvalue_member"?: Record<string, unknown>;
		"map_member_undefined"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_point"?: { "type": "Point"; coordinates: [number, number]; };
		"map_member_linestring"?: { "type": "LineString"; coordinates: [number, number][]; };
	} | {
		"type": "variant_4";
		"map_member_polygon"?: { "type": "Polygon"; coordinates: [number, number][][]; };
		"relation_member"?: string;
		"relation_member_single"?: string;
		"relation_member_multiple"?: string[];
		"hidden_member"?: unknown;
		"custom_member"?: unknown;
	})`;

	expect(inferObjectType({ name, widget: 'object', types }, true, 1)).toBe(expectedOutput);
});

const labeledTypes = [
	{
		name: 'variant_1',
		label: 'Variant #1',
		fields: [
			{ name: 'implicit_string_member', label: 'Implicitly String Member' },
			{ name: 'stray_label', widget: 'string', label: 'The /** Annoying\nStray */ Label' }
		]
	},
	{
		name: 'variant_2',
		label: 'Variant #2',
		fields: [
			{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
			{ name: 'number_member', widget: 'number', label: 'Number Member' },
			{ name: 'string_member', widget: 'string', label: 'String Member' }
		]
	},
	{
		name: 'variant_3',
		label: 'Variant #3',
		fields: [
			{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
			{ name: 'custom_member', widget: 'meow', label: 'Custom Member' }
		]
	}
];

test('Object with Types', () => {
	const expectedOutput = `({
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
})`;

	expect(inferObjectType({ name, widget: 'object', types: labeledTypes }, false)).toBe(
		expectedOutput
	);
});

test('Indented Object with Types', () => {
	const expectedOutput = `({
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
	})`;

	expect(inferObjectType({ name, widget: 'object', types: labeledTypes }, false, 1)).toBe(
		expectedOutput
	);
});

test('Object with Types and Optional Subfields', () => {
	const modifiedTypes = labeledTypes.map((eachOption) => ({
		...eachOption,
		fields: eachOption.fields.map((eachMember) => ({ ...eachMember, required: false }))
	}));

	const expectedOutput = `({
	/** Variant #1 */ "type": "variant_1";
	/** Implicitly String Member */ "implicit_string_member"?: string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
} | {
	/** Variant #2 */ "type": "variant_2";
	/** Boolean Member */ "boolean_member"?: boolean;
	/** Number Member */ "number_member"?: number;
	/** String Member */ "string_member"?: string;
} | {
	/** Variant #3 */ "type": "variant_3";
	/** Hidden Member */ "hidden_member"?: unknown;
	/** Custom Member */ "custom_member"?: unknown;
})`;

	expect(inferObjectType({ name, widget: 'object', types: modifiedTypes }, false)).toBe(
		expectedOutput
	);
});

test('Indented Object with Types and Optional Subfields', () => {
	const modifiedTypes = labeledTypes.map((eachOption) => ({
		...eachOption,
		fields: eachOption.fields.map((eachMember) => ({ ...eachMember, required: false }))
	}));

	const expectedOutput = `({
		/** Variant #1 */ "type": "variant_1";
		/** Implicitly String Member */ "implicit_string_member"?: string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
	} | {
		/** Variant #2 */ "type": "variant_2";
		/** Boolean Member */ "boolean_member"?: boolean;
		/** Number Member */ "number_member"?: number;
		/** String Member */ "string_member"?: string;
	} | {
		/** Variant #3 */ "type": "variant_3";
		/** Hidden Member */ "hidden_member"?: unknown;
		/** Custom Member */ "custom_member"?: unknown;
	})`;

	expect(inferObjectType({ name, widget: 'object', types: modifiedTypes }, false, 1)).toBe(
		expectedOutput
	);
});

test('Object with Types and Inconsistent I18n', () => {
	const expectedOutput = `({
	/** Variant #1 */ "type": "variant_1";
	/** Implicitly String Member */ "implicit_string_member"?: string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
} | {
	/** Variant #2 */ "type": "variant_2";
	/** Boolean Member */ "boolean_member"?: boolean;
	/** Number Member */ "number_member"?: number;
	/** String Member */ "string_member"?: string;
} | {
	/** Variant #3 */ "type": "variant_3";
	/** Hidden Member */ "hidden_member"?: unknown;
	/** Custom Member */ "custom_member"?: unknown;
})`;

	expect(inferObjectType({ name, widget: 'object', types: labeledTypes }, true)).toBe(
		expectedOutput
	);
});

test('Indented Object with Types and Inconsistent I18n', () => {
	const expectedOutput = `({
		/** Variant #1 */ "type": "variant_1";
		/** Implicitly String Member */ "implicit_string_member"?: string;
		/** The /** Annoying Stray *\\/ Label */ "stray_label"?: string;
	} | {
		/** Variant #2 */ "type": "variant_2";
		/** Boolean Member */ "boolean_member"?: boolean;
		/** Number Member */ "number_member"?: number;
		/** String Member */ "string_member"?: string;
	} | {
		/** Variant #3 */ "type": "variant_3";
		/** Hidden Member */ "hidden_member"?: unknown;
		/** Custom Member */ "custom_member"?: unknown;
	})`;

	expect(inferObjectType({ name, widget: 'object', types: labeledTypes }, true, 1)).toBe(
		expectedOutput
	);
});

test('Error when both "fields" and "types" are defined', () => {
	expect(() =>
		inferObjectType(
			//@ts-expect-error for testing
			{ name, types: [], fields: [] },
			false
		)
	).toThrow(`Object field ${name} must has either "fields" or "types", not both`);
});

test('Error on unnamed subfield', () => {
	expect(() =>
		inferObjectType({ name, widget: 'object', fields: [{ widget: 'string' }] }, false)
	).toThrow('field name cannot be undefined');
});

test('Error on unnamed subfield of a type option', () => {
	expect(() =>
		inferObjectType(
			{
				name,
				widget: 'object',
				types: [{ name: 'variant_1', fields: [{ widget: 'string' }] }]
			},
			false
		)
	).toThrow('field name cannot be undefined');
});

test('Error when `type: undefined`', () => {
	expect(() =>
		inferObjectType(
			{
				name,
				widget: 'object',
				types: [{ fields: [{ name: 'member_1', widget: 'string' }] }]
			},
			false
		)
	).toThrow(`undefined name cannot be assigned as "type" in ${name} union`);
});

test('Error when member key conflicting with union key', () => {
	expect(() =>
		inferObjectType(
			{
				name,
				widget: 'object',
				types: [{ name: 'variant_1', fields: [{ name: 'type', widget: 'string' }] }]
			},
			false
		)
	).toThrow(
		`${name}.variant_1.type should not be exist because "type" already reserved as union type key`
	);
});
