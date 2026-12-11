import { expect, test } from 'vitest';
import inferType from '.';

const name = 'example';

test('Primitive Types', () => {
	expect(inferType({ name, widget: 'color' }), 'Color').toBe('string');
	expect(inferType({ name, widget: 'datetime' }), 'DateTime').toBe('string');
	expect(inferType({ name, widget: 'file' }), 'File').toBe('string');
	expect(inferType({ name, widget: 'image' }), 'Image').toBe('string');
	expect(inferType({ name, widget: 'markdown' }), 'Markdown').toBe('string');
	expect(inferType({ name, widget: 'richtext' }), 'RichText').toBe('string');
	expect(inferType({ name, widget: 'text' }), 'Text').toBe('string');
	expect(inferType({ name, widget: 'uuid' }), 'UUID').toBe('string');
	expect(inferType({ name, widget: 'boolean' }), 'Boolean').toBe('boolean');
	expect(inferType({ name, widget: 'number' }), 'Number').toBe('number');
	expect(inferType({ name, widget: 'string' }), 'String').toBe('string');
	expect(inferType({ name, widget: 'hidden' }), 'Hidden').toBe('unknown');
	expect(inferType({ name, widget: 'keyvalue' }), 'Key-Value').toBe('Record<string, unknown>');
	expect(inferType({ name, widget: 'relation' }), 'Relation').toBe('string');
	expect(inferType({ name, widget: 'relation', multiple: true }), 'Relation (Multiple)').toBe(
		'string[]'
	);

	expect(inferType({ name }), 'Undefined').toBe('string');
	expect(inferType({ name, widget: 'meow' }), 'Invalid').toBe('unknown');
});

test('No Name', () => {
	/// @ts-expect-error for testing
	expect(() => inferType({ widget: 'string' }), 'String Type').toThrow(
		'field name cannot be undefined'
	);
});

test('Code Block', () => {
	const outputWithLang = '{ code: string; lang: string }';

	expect(inferType({ name, widget: 'code' }), 'Default').toBe(outputWithLang);

	expect(inferType({ name, widget: 'code', output_code_only: false }), 'With Language').toBe(
		outputWithLang
	);

	expect(inferType({ name, widget: 'code', output_code_only: true }), 'Without Language').toBe(
		'string'
	);
});

test('Computed Value', () => {
	expect(inferType({ name, widget: 'compute' }), 'No type defined').toBe('string');
	expect(inferType({ name, widget: 'compute', value_type: 'string' }), 'String').toBe('string');

	expect(
		inferType({ name, widget: 'compute', value_type: 'int/string' }),
		'Integer as String'
	).toBe('string');

	expect(
		inferType({ name, widget: 'compute', value_type: 'float/string' }),
		'Float as String'
	).toBe('string');

	expect(inferType({ name, widget: 'compute', value_type: 'int' }), 'Integer').toBe('number');
	expect(inferType({ name, widget: 'compute', value_type: 'float' }), 'Float').toBe('number');

	expect(inferType({ name, widget: 'compute', value_type: 'meow' }), 'Invalid').toBe('never');
});

test('List', () => {
	const fields = [
		{ name: 'implicit_string_member', label: 'Implicitly String Member' },
		{ name: 'stray_label', widget: 'string', label: 'The /** Annoying\nStray */ Label' },
		{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
		{ name: 'number_member', widget: 'number', label: 'Number Member' },
		{ name: 'string_member', widget: 'string', label: 'String Member' },
		{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
		{ name: 'custom_member', widget: 'meow', label: 'Custom Member' }
	];

	const expectedOutput = `{
	/** Implicitly String Member */ "implicit_string_member": string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
	/** Boolean Member */ "boolean_member": boolean;
	/** Number Member */ "number_member": number;
	/** String Member */ "string_member": string;
	/** Hidden Member */ "hidden_member": unknown;
	/** Custom Member */ "custom_member": unknown;
}[]`;

	expect(inferType({ name, widget: 'list', fields })).toBe(expectedOutput);
});

test('Map', () => {
	expect(inferType({ name, widget: 'map' }), 'No type defined').toBe(
		'{ "type": "Point"; coordinates: [number, number]; }'
	);

	expect(inferType({ name, widget: 'map', type: 'Point' }), 'Point Type').toBe(
		'{ "type": "Point"; coordinates: [number, number]; }'
	);

	expect(inferType({ name, widget: 'map', type: 'LineString' }), 'LineString Type').toBe(
		'{ "type": "LineString"; coordinates: [number, number][]; }'
	);

	expect(inferType({ name, widget: 'map', type: 'Polygon' }), 'Polygon Type').toBe(
		'{ "type": "Polygon"; coordinates: [number, number][][]; }'
	);

	expect(inferType({ name, widget: 'map', type: 'meow' }), 'Invalid Type').toBe('never');
});

test('Object', () => {
	const fields = [
		{ name: 'implicit_string_member', label: 'Implicitly String Member' },
		{ name: 'stray_label', widget: 'string', label: 'The /** Annoying\nStray */ Label' },
		{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
		{ name: 'number_member', widget: 'number', label: 'Number Member' },
		{ name: 'string_member', widget: 'string', label: 'String Member' },
		{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
		{ name: 'custom_member', widget: 'meow', label: 'Custom Member' }
	];

	const expectedOutput = `{
	/** Implicitly String Member */ "implicit_string_member": string;
	/** The /** Annoying Stray *\\/ Label */ "stray_label": string;
	/** Boolean Member */ "boolean_member": boolean;
	/** Number Member */ "number_member": number;
	/** String Member */ "string_member": string;
	/** Hidden Member */ "hidden_member": unknown;
	/** Custom Member */ "custom_member": unknown;
}`;

	expect(inferType({ name, widget: 'object', fields })).toBe(expectedOutput);
});

test('Select', () => {
	expect(
		inferType({
			name,
			widget: 'select',
			options: ['option_1', 'option_2', 3, 'The "Annoying"\r\nkey', false]
		})
	).toBe('"option_1" | "option_2" | 3 | "The \\"Annoying\\"\\r\\nkey" | false');
});
