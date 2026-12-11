import { expect, test } from 'vitest';
import { escapeString, isOptional, toSingleLineComment } from './utils';

const name = 'example';

test('Escape String', () => {
	expect(escapeString('Lorem\n"Ipsum"\r\ndolor\\sit amet')).toBe(
		'"Lorem\\n\\"Ipsum\\"\\ndolor\\\\sit amet"'
	);
});

test('Convert String to Single Line Comment', () => {
	expect(
		toSingleLineComment('The /** Single Line */ comment\r\nfrom "multiline" string'),
		'Normal'
	).toBe('/** The /** Single Line *\\/ comment from "multiline" string */ ');

	expect(toSingleLineComment(), 'Undefined Input').toBe('');
});

test('Check If Field Optional', () => {
	expect(isOptional({ name, widget: 'string' }), 'Implicitly Required').toBe(false);

	expect(isOptional({ name, widget: 'string', required: true }), 'Explicitly Required').toBe(
		false
	);

	expect(isOptional({ name, widget: 'string', required: false }), 'Optional Field').toBe(true);

	expect(
		isOptional({ name, widget: 'string', required: ['en', 'jp', 'id'] }),
		'Language Dependent'
	).toBe(true);
});
