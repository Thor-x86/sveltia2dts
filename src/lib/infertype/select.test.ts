import { expect, test } from 'vitest';
import inferSelectType from './select';

const name = 'example';

test('Simple Select', () => {
	expect(
		inferSelectType({
			name,
			widget: 'select',
			options: ['option_1', 'option_2', 3, 'The "Annoying"\r\nkey', false]
		})
	).toBe('"option_1" | "option_2" | 3 | "The \\"Annoying\\"\\r\\nkey" | false');
});

test('Simple Multiple Select', () => {
	expect(
		inferSelectType({
			name,
			widget: 'select',
			options: ['option_1', 'option_2', 3, 'The "Annoying"\r\nkey', false],
			multiple: true
		})
	).toBe('("option_1" | "option_2" | 3 | "The \\"Annoying\\"\\r\\nkey" | false)[]');
});

test('Labeled Select', () => {
	expect(
		inferSelectType({
			name,
			widget: 'select',
			options: [
				{ label: 'Option 1', value: 'option_1' },
				{ label: 'Option 2', value: 'option_2' },
				{ label: 'Option 3', value: 3 },
				{ label: 'Option 4', value: 'The "Annoying"\r\nkey' },
				{ label: 'Option 5', value: false }
			]
		})
	).toBe('"option_1" | "option_2" | 3 | "The \\"Annoying\\"\\r\\nkey" | false');
});

test('Labeled Multiple Select', () => {
	expect(
		inferSelectType({
			name,
			widget: 'select',
			options: [
				{ label: 'Option 1', value: 'option_1' },
				{ label: 'Option 2', value: 'option_2' },
				{ label: 'Option 3', value: 3 },
				{ label: 'Option 4', value: 'The "Annoying"\r\nkey' },
				{ label: 'Option 5', value: false }
			],
			multiple: true
		})
	).toBe('("option_1" | "option_2" | 3 | "The \\"Annoying\\"\\r\\nkey" | false)[]');
});

test('Error on invalid options', () => {
	expect(
		() =>
			inferSelectType({
				name,
				widget: 'select'
			}),
		'Undefined'
	).toThrow(`"options" must be an array in "${name}" field`);

	expect(
		() =>
			inferSelectType({
				name,
				widget: 'select',
				options: true
			}),
		'Wrong Type'
	).toThrow(`"options" must be an array in "${name}" field`);
});
