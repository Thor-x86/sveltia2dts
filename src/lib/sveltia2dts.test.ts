import { expect, test } from 'vitest';

import Sveltia2DTS from './sveltia2dts';

const fields = [
	{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member' },
	{ name: 'number_member', widget: 'number', label: 'Number Member' },
	{ name: 'string_member', widget: 'string', label: 'String Member' },
	{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Member' },
	{ name: 'custom_member', widget: 'meow', label: 'Custom Member' },
	{
		name: 'object_member',
		widget: 'object',
		label: 'Object Member',
		fields: [
			{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Sub-Member' },
			{ name: 'number_member', widget: 'number', label: 'Number Sub-Member' },
			{ name: 'string_member', widget: 'string', label: 'String Sub-Member' },
			{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Sub-Member' },
			{ name: 'custom_member', widget: 'meow', label: 'Custom Sub-Member' }
		]
	},
	{
		name: 'list_member',
		widget: 'list',
		label: 'List Member',
		fields: [
			{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Sub-Member' },
			{ name: 'number_member', widget: 'number', label: 'Number Sub-Member' },
			{ name: 'string_member', widget: 'string', label: 'String Sub-Member' },
			{ name: 'hidden_member', widget: 'hidden', label: 'Hidden Sub-Member' },
			{ name: 'custom_member', widget: 'meow', label: 'Custom Sub-Member' }
		]
	}
];

const commonConfig = {
	singletons: [
		{
			name: 'singleton_yaml',
			label: 'YAML Singleton',
			file: './content/singleton_yaml.yaml',
			fields
		},
		{
			name: 'singleton_yml',
			file: './content/singleton_yml.yml',
			fields
		},
		{
			name: 'singleton_toml',
			label: 'TOML Singleton',
			file: './content/singleton_toml.toml',
			fields
		},
		{
			name: 'singleton_json',
			label: 'JSON Singleton',
			file: './content/singleton_json.json',
			fields
		},
		{ divider: true },
		{
			name: 'singleton_markdown',
			label: 'Markdown Singleton',
			file: './content/singleton_markdown.md',
			fields: [...fields, { name: 'body', widget: 'markdown' }]
		},
		{
			name: 'singleton_weird_markdown',
			label: 'Markdown Singleton with Different Body Field',
			file: './content/singleton_weird_markdown.md',
			body_field: { key: 'mdcontent' },
			fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
		},
		{ divider: true },
		{
			name: 'singleton_js',
			label: 'Javascript Singleton',
			file: './content/singleton_js.js',
			fields
		},
		{
			name: 'singleton_mjs',
			label: 'Modular Javascript Singleton',
			file: './content/singleton_mjs.mjs',
			fields
		},
		{
			name: 'singleton_cjs',
			label: 'Non-modular Javascript Singleton',
			file: './content/singleton_cjs.cjs',
			fields
		},
		{ divider: true },
		{
			name: 'singleton_absolute',
			label: 'Singleton with Absolute Path',
			file: '/tmp/sveltia2dts/singleton.yaml',
			fields
		}
	],
	collections: [
		{
			name: 'directory',
			label: 'Example Directory',
			folder: './content/directory',
			fields
		},
		{
			name: 'directory_absolute',
			label: 'Directory with Absolute Path',
			folder: '/tmp/sveltia2dts/directory/',
			fields
		},
		{
			name: 'single_file',
			label: 'Example Single File',
			file: './content/single_file.yaml',
			fields
		},
		{ divider: true },
		{
			name: 'group_1',
			label: 'Group #1',
			files: [
				{
					name: 'file_yaml',
					label: 'YAML File',
					file: './content/file_yaml.yaml',
					fields
				},
				{
					name: 'file_yml',
					label: 'YAML File',
					file: './content/file_yml.yml',
					fields
				},
				{
					name: 'file_toml',
					label: 'TOML File',
					file: './content/file_toml.toml',
					fields
				}
			]
		},
		{
			name: 'group_2',
			label: 'Group #2',
			files: [
				{
					name: 'file_json',
					label: 'JSON File',
					file: './content/file_json.json',
					fields
				},
				{
					name: 'file_markdown',
					file: './content/file_markdown.md',
					fields: [...fields, { name: 'body', widget: 'markdown' }]
				},
				{
					name: 'file_weird_markdown',
					label: 'Markdown File with Different Body Field',
					file: './content/file_weird_markdown.md',
					body_field: { key: 'mdcontent' },
					fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
				}
			]
		},
		{
			name: 'group_3',
			label: 'Group #3',
			files: [
				{
					name: 'file_js',
					label: 'Javascript File',
					file: './content/file_js.js',
					fields
				},
				{
					name: 'file_mjs',
					label: 'Modular Javascript File',
					file: './content/file_mjs.mjs',
					fields
				},
				{
					name: 'file_cjs',
					label: 'Non-modular Javascript File',
					file: './content/file_cjs.cjs',
					fields
				},
				{
					name: 'file_absolute',
					label: 'File with Absolute Path',
					file: '/tmp/sveltia2dts/file.yaml',
					fields
				}
			]
		}
	]
};

const simpleFields = [
	{ name: 'boolean_member', widget: 'boolean', label: 'Boolean Member', i18n: true },
	{ name: 'number_member', widget: 'number', label: 'Number Member', i18n: true },
	{ name: 'string_member', widget: 'string', label: 'String Member', i18n: true },
	{ name: 'hidden_member', widget: 'hidden', i18n: true },
	{ name: 'custom_member', widget: 'meow', label: 'Custom Member', i18n: true }
];

const simpleConfig = {
	singletons: [
		{
			name: 'singleton_yml',
			label: 'YAML Singleton',
			file: './content/subdirectory/singleton_yml.yml',
			i18n: true,
			fields: simpleFields
		},
		{
			name: 'singleton_toml',
			label: 'TOML Singleton',
			file: './content/subdirectory/singleton_toml.toml',
			i18n: true,
			fields: simpleFields
		},
		{
			name: 'singleton_slug',
			label: 'Singleton with Slug',
			file: './content/singleton_{{slug}}.yaml',
			i18n: true,
			fields: simpleFields
		},
		{
			name: 'singleton_markdown',
			file: './content/subdirectory/singleton_markdown.md',
			i18n: true,
			fields: [...simpleFields, { name: 'body', widget: 'markdown' }]
		},
		{
			name: 'singleton_markdown_slug',
			label: 'Markdown Singleton with Slug',
			file: './content/subdirectory/singleton_markdown_{{slug}}.md',
			i18n: true,
			fields: [...simpleFields, { name: 'body', widget: 'markdown' }]
		},
		{
			name: 'singleton_untranslatable',
			label: 'Untranslatable Singleton',
			file: './content/subdirectory/singleton_untranslatable.yml',
			i18n: false,
			fields: simpleFields
		}
	],
	collections: [
		{
			name: 'directory',
			label: 'Example Directory',
			folder: './content/subdirectory/directory',
			i18n: true,
			fields: simpleFields
		},
		{
			name: 'directory_untranslatable',
			label: 'Untranslatable Directory',
			folder: './content/subdirectory/directory_untranslatable',
			i18n: false,
			fields: simpleFields
		},
		{
			name: 'group_1',
			label: 'Group Example',
			i18n: true,
			files: [
				{
					name: 'file_yaml',
					label: 'YAML File',
					file: './content/subdirectory/file_yaml.yaml',
					i18n: true,
					fields: simpleFields
				},
				{
					name: 'file_toml',
					label: 'TOML File',
					file: './content/subdirectory/file_toml.toml',
					i18n: true,
					fields: simpleFields
				},
				{
					name: 'file_slug',
					label: 'Slug File',
					file: './content/subdirectory/file_slug_{{slug}}.yml',
					i18n: true,
					fields: simpleFields
				},
				{
					name: 'file_markdown',
					label: 'Markdown File',
					file: './content/subdirectory/file_markdown.md',
					i18n: true,
					fields: [...simpleFields, { name: 'body', widget: 'markdown' }]
				},
				{
					name: 'file_markdown_slug',
					label: 'Markdown File with Slug',
					file: './content/subdirectory/file_markdown_{{slug}}.md',
					i18n: true,
					fields: [...simpleFields, { name: 'body', widget: 'markdown' }]
				}
			]
		}
	]
};

const rootedFields = [
	{
		name: 'wrapper',
		label: 'Wrapper Field',
		widget: 'list',
		root: 'true',
		fields: simpleFields
	}
];

const rootedConfig = {
	singletons: [
		{
			name: 'singleton_yml',
			label: 'YAML Singleton',
			file: './content/subdirectory/singleton_yml.yml',
			fields: rootedFields
		},
		{
			name: 'singleton_toml',
			label: 'TOML Singleton',
			file: './content/subdirectory/singleton_toml.toml',
			fields: rootedFields
		},
		{
			name: 'singleton_slug',
			label: 'Singleton with Slug',
			file: './content/singleton_{{slug}}.yaml',
			fields: rootedFields
		},
		{
			name: 'singleton_markdown',
			file: './content/subdirectory/singleton_markdown.md',
			fields: [...rootedFields, { name: 'body', widget: 'markdown' }]
		},
		{
			name: 'singleton_markdown_slug',
			label: 'Markdown Singleton with Slug',
			file: './content/subdirectory/singleton_markdown_{{slug}}.md',
			fields: [...rootedFields, { name: 'body', widget: 'markdown' }]
		}
	],
	collections: [
		{
			name: 'directory',
			label: 'Example Directory',
			folder: './content/subdirectory/directory',
			fields: rootedFields
		},
		{
			name: 'group_1',
			label: 'Group Example',
			files: [
				{
					name: 'file_yaml',
					label: 'YAML File',
					file: './content/subdirectory/file_yaml.yaml',
					fields: rootedFields
				},
				{
					name: 'file_toml',
					label: 'TOML File',
					file: './content/subdirectory/file_toml.toml',
					fields: rootedFields
				},
				{
					name: 'file_slug',
					label: 'Slug File',
					file: './content/subdirectory/file_slug_{{slug}}.yml',
					fields: rootedFields
				},
				{
					name: 'file_markdown',
					label: 'Markdown File',
					file: './content/subdirectory/file_markdown.md',
					fields: [...rootedFields, { name: 'body', widget: 'markdown' }]
				},
				{
					name: 'file_markdown_slug',
					label: 'Markdown File with Slug',
					file: './content/subdirectory/file_markdown_{{slug}}.md',
					fields: [...rootedFields, { name: 'body', widget: 'markdown' }]
				}
			]
		}
	]
};

const singletonTestExpectation = `/** YAML Singleton */ 
declare module "$content/singleton_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

declare module "$content/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** JSON Singleton */ 
declare module "$content/singleton_json.json" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Markdown Singleton */ 
declare module "$content/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** Markdown Singleton with Different Body Field */ 
declare module "$content/singleton_weird_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** Singleton with Absolute Path */ 
declare module "/tmp/sveltia2dts/singleton.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}
`;

const collectionsTestExpectation = `/** Example Directory */ 
declare module "$content/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/directory/*.yml" {
	import attributes from "$content/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/directory/*.json" {
	import attributes from "$content/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/directory/*.toml" {
	import attributes from "$content/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** Directory with Absolute Path */ 
declare module "/tmp/sveltia2dts/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Directory with Absolute Path */ 
declare module "/tmp/sveltia2dts/directory/*.yml" {
	import attributes from "/tmp/sveltia2dts/directory/*.yaml";
	export default attributes;
}

/** Directory with Absolute Path */ 
declare module "/tmp/sveltia2dts/directory/*.json" {
	import attributes from "/tmp/sveltia2dts/directory/*.yaml";
	export default attributes;
}

/** Directory with Absolute Path */ 
declare module "/tmp/sveltia2dts/directory/*.toml" {
	import attributes from "/tmp/sveltia2dts/directory/*.yaml";
	export default attributes;
}

/** Directory with Absolute Path */ 
declare module "/tmp/sveltia2dts/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** Example Single File */ 
declare module "$content/single_file.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/file_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** JSON File */ 
declare module "$content/file_json.json" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

declare module "$content/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** Markdown File with Different Body Field */ 
declare module "$content/file_weird_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export const html: string;
}

/** File with Absolute Path */ 
declare module "/tmp/sveltia2dts/file.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			/** Hidden Member */ "hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
			/** Object Member */ "object_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			};
			/** List Member */ "list_member": {
				/** Boolean Sub-Member */ "boolean_member": boolean;
				/** Number Sub-Member */ "number_member": number;
				/** String Sub-Member */ "string_member": string;
				/** Hidden Sub-Member */ "hidden_member": unknown;
				/** Custom Sub-Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}
`;

const commonTestExpectation = singletonTestExpectation + '\n' + collectionsTestExpectation;

test('Singleton Only', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	instance.readSveltiaConfig({ ...commonConfig, collections: undefined });
	expect(instance.dtsFile.getFullText()).toBe(singletonTestExpectation);
});

test('Collections Only', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	instance.readSveltiaConfig({ ...commonConfig, singletons: undefined });
	expect(instance.dtsFile.getFullText()).toBe(collectionsTestExpectation);
});

test('Singleton and Collections', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	instance.readSveltiaConfig(commonConfig);
	expect(instance.dtsFile.getFullText()).toBe(commonTestExpectation);
});

test('Without Path Prefix', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	instance.readSveltiaConfig({
		singletons: [
			{
				name: 'singleton_yaml',
				label: 'YAML Singleton',
				file: 'content/singleton_yaml.yaml',
				fields
			},
			{
				name: 'singleton_yml',
				file: 'content/singleton_yml.yml',
				fields
			},
			{
				name: 'singleton_toml',
				label: 'TOML Singleton',
				file: 'content/singleton_toml.toml',
				fields
			},
			{
				name: 'singleton_json',
				label: 'JSON Singleton',
				file: 'content/singleton_json.json',
				fields
			},
			{
				name: 'singleton_markdown',
				label: 'Markdown Singleton',
				file: 'content/singleton_markdown.md',
				fields: [...fields, { name: 'body', widget: 'markdown' }]
			},
			{
				name: 'singleton_weird_markdown',
				label: 'Markdown Singleton with Different Body Field',
				file: 'content/singleton_weird_markdown.md',
				body_field: { key: 'mdcontent' },
				fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
			},
			{
				name: 'singleton_js',
				label: 'Javascript Singleton',
				file: 'content/singleton_js.js',
				fields
			},
			{
				name: 'singleton_mjs',
				label: 'Modular Javascript Singleton',
				file: 'content/singleton_mjs.mjs',
				fields
			},
			{
				name: 'singleton_cjs',
				label: 'Non-modular Javascript Singleton',
				file: 'content/singleton_cjs.cjs',
				fields
			},
			{
				name: 'singleton_absolute',
				label: 'Singleton with Absolute Path',
				file: '/tmp/sveltia2dts/singleton.yaml',
				fields
			}
		],
		collections: [
			{
				name: 'directory',
				label: 'Example Directory',
				folder: 'content/directory',
				fields
			},
			{
				name: 'directory_absolute',
				label: 'Directory with Absolute Path',
				folder: '/tmp/sveltia2dts/directory',
				fields
			},
			{
				name: 'single_file',
				label: 'Example Single File',
				file: './content/single_file.yaml',
				fields
			},
			{
				name: 'group_1',
				label: 'Group #1',
				files: [
					{
						name: 'file_yaml',
						label: 'YAML File',
						file: 'content/file_yaml.yaml',
						fields
					},
					{
						name: 'file_yml',
						label: 'YAML File',
						file: 'content/file_yml.yml',
						fields
					},
					{
						name: 'file_toml',
						label: 'TOML File',
						file: 'content/file_toml.toml',
						fields
					}
				]
			},
			{
				name: 'group_2',
				label: 'Group #2',
				files: [
					{
						name: 'file_json',
						label: 'JSON File',
						file: 'content/file_json.json',
						fields
					},
					{
						name: 'file_markdown',
						file: 'content/file_markdown.md',
						fields: [...fields, { name: 'body', widget: 'markdown' }]
					},
					{
						name: 'file_weird_markdown',
						label: 'Markdown File with Different Body Field',
						file: 'content/file_weird_markdown.md',
						body_field: { key: 'mdcontent' },
						fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
					}
				]
			},
			{
				name: 'group_3',
				label: 'Group #3',
				files: [
					{
						name: 'file_js',
						label: 'Javascript File',
						file: 'content/file_js.js',
						fields
					},
					{
						name: 'file_mjs',
						label: 'Modular Javascript File',
						file: 'content/file_mjs.mjs',
						fields
					},
					{
						name: 'file_cjs',
						label: 'Non-modular Javascript File',
						file: 'content/file_cjs.cjs',
						fields
					},
					{
						name: 'file_absolute',
						label: 'File with Absolute Path',
						file: '/tmp/sveltia2dts/file.yaml',
						fields
					}
				]
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(commonTestExpectation);
});

test('Content Configuration without Relative Path Prefix', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: 'content' });
	instance.readSveltiaConfig({
		singletons: [
			{
				name: 'singleton_yaml',
				label: 'YAML Singleton',
				file: './content/singleton_yaml.yaml',
				fields
			},
			{
				name: 'singleton_yml',
				file: './content/singleton_yml.yml',
				fields
			},
			{
				name: 'singleton_toml',
				label: 'TOML Singleton',
				file: './content/singleton_toml.toml',
				fields
			},
			{
				name: 'singleton_json',
				label: 'JSON Singleton',
				file: './content/singleton_json.json',
				fields
			},
			{
				name: 'singleton_markdown',
				label: 'Markdown Singleton',
				file: './content/singleton_markdown.md',
				fields: [...fields, { name: 'body', widget: 'markdown' }]
			},
			{
				name: 'singleton_weird_markdown',
				label: 'Markdown Singleton with Different Body Field',
				file: './content/singleton_weird_markdown.md',
				body_field: { key: 'mdcontent' },
				fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
			},
			{
				name: 'singleton_js',
				label: 'Javascript Singleton',
				file: './content/singleton_js.js',
				fields
			},
			{
				name: 'singleton_mjs',
				label: 'Modular Javascript Singleton',
				file: './content/singleton_mjs.mjs',
				fields
			},
			{
				name: 'singleton_cjs',
				label: 'Non-modular Javascript Singleton',
				file: './content/singleton_cjs.cjs',
				fields
			},
			{
				name: 'singleton_absolute',
				label: 'Singleton with Absolute Path',
				file: '/tmp/sveltia2dts/singleton.yaml',
				fields
			}
		],
		collections: [
			{
				name: 'directory',
				label: 'Example Directory',
				folder: 'content/directory',
				fields
			},
			{
				name: 'directory_absolute',
				label: 'Directory with Absolute Path',
				folder: '/tmp/sveltia2dts/directory',
				fields
			},
			{
				name: 'single_file',
				label: 'Example Single File',
				file: './content/single_file.yaml',
				fields
			},
			{
				name: 'group_1',
				label: 'Group #1',
				files: [
					{
						name: 'file_yaml',
						label: 'YAML File',
						file: './content/file_yaml.yaml',
						fields
					},
					{
						name: 'file_yml',
						label: 'YAML File',
						file: './content/file_yml.yml',
						fields
					},
					{
						name: 'file_toml',
						label: 'TOML File',
						file: './content/file_toml.toml',
						fields
					}
				]
			},
			{
				name: 'group_2',
				label: 'Group #2',
				files: [
					{
						name: 'file_json',
						label: 'JSON File',
						file: './content/file_json.json',
						fields
					},
					{
						name: 'file_markdown',
						file: './content/file_markdown.md',
						fields: [...fields, { name: 'body', widget: 'markdown' }]
					},
					{
						name: 'file_weird_markdown',
						label: 'Markdown File with Different Body Field',
						file: './content/file_weird_markdown.md',
						body_field: { key: 'mdcontent' },
						fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
					}
				]
			},
			{
				name: 'group_3',
				label: 'Group #3',
				files: [
					{
						name: 'file_js',
						label: 'Javascript File',
						file: './content/file_js.js',
						fields
					},
					{
						name: 'file_mjs',
						label: 'Modular Javascript File',
						file: './content/file_mjs.mjs',
						fields
					},
					{
						name: 'file_cjs',
						label: 'Non-modular Javascript File',
						file: './content/file_cjs.cjs',
						fields
					},
					{
						name: 'file_absolute',
						label: 'File with Absolute Path',
						file: '/tmp/sveltia2dts/file.yaml',
						fields
					}
				]
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(commonTestExpectation);
});

test('Absolute Path', () => {
	const pwd = '/tmp/sveltia2dts';
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: pwd + '/content' });
	instance.readSveltiaConfig({
		singletons: [
			{
				name: 'singleton_yaml',
				label: 'YAML Singleton',
				file: pwd + '/content/singleton_yaml.yaml',
				fields
			},
			{
				name: 'singleton_yml',
				file: pwd + '/content/singleton_yml.yml',
				fields
			},
			{
				name: 'singleton_toml',
				label: 'TOML Singleton',
				file: pwd + '/content/singleton_toml.toml',
				fields
			},
			{
				name: 'singleton_json',
				label: 'JSON Singleton',
				file: pwd + '/content/singleton_json.json',
				fields
			},
			{
				name: 'singleton_markdown',
				label: 'Markdown Singleton',
				file: pwd + '/content/singleton_markdown.md',
				fields: [...fields, { name: 'body', widget: 'markdown' }]
			},
			{
				name: 'singleton_weird_markdown',
				label: 'Markdown Singleton with Different Body Field',
				file: pwd + '/content/singleton_weird_markdown.md',
				body_field: { key: 'mdcontent' },
				fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
			},
			{
				name: 'singleton_js',
				label: 'Javascript Singleton',
				file: pwd + '/content/singleton_js.js',
				fields
			},
			{
				name: 'singleton_mjs',
				label: 'Modular Javascript Singleton',
				file: pwd + '/content/singleton_mjs.mjs',
				fields
			},
			{
				name: 'singleton_cjs',
				label: 'Non-modular Javascript Singleton',
				file: pwd + '/content/singleton_cjs.cjs',
				fields
			},
			{
				name: 'singleton_absolute',
				label: 'Singleton with Absolute Path',
				file: '/tmp/sveltia2dts/singleton.yaml',
				fields
			}
		],
		collections: [
			{
				name: 'directory',
				label: 'Example Directory',
				folder: pwd + '/content/directory',
				fields
			},
			{
				name: 'directory_absolute',
				label: 'Directory with Absolute Path',
				folder: '/tmp/sveltia2dts/directory',
				fields
			},
			{
				name: 'single_file',
				label: 'Example Single File',
				file: pwd + '/content/single_file.yaml',
				fields
			},
			{
				name: 'group_1',
				label: 'Group #1',
				files: [
					{
						name: 'file_yaml',
						label: 'YAML File',
						file: pwd + '/content/file_yaml.yaml',
						fields
					},
					{
						name: 'file_yml',
						label: 'YAML File',
						file: pwd + '/content/file_yml.yml',
						fields
					},
					{
						name: 'file_toml',
						label: 'TOML File',
						file: pwd + '/content/file_toml.toml',
						fields
					}
				]
			},
			{
				name: 'group_2',
				label: 'Group #2',
				files: [
					{
						name: 'file_json',
						label: 'JSON File',
						file: pwd + '/content/file_json.json',
						fields
					},
					{
						name: 'file_markdown',
						file: pwd + '/content/file_markdown.md',
						fields: [...fields, { name: 'body', widget: 'markdown' }]
					},
					{
						name: 'file_weird_markdown',
						label: 'Markdown File with Different Body Field',
						file: pwd + '/content/file_weird_markdown.md',
						body_field: { key: 'mdcontent' },
						fields: [...fields, { name: 'mdcontent', widget: 'markdown' }]
					}
				]
			},
			{
				name: 'group_3',
				label: 'Group #3',
				files: [
					{
						name: 'file_js',
						label: 'Javascript File',
						file: pwd + '/content/file_js.js',
						fields
					},
					{
						name: 'file_mjs',
						label: 'Modular Javascript File',
						file: pwd + '/content/file_mjs.mjs',
						fields
					},
					{
						name: 'file_cjs',
						label: 'Non-modular Javascript File',
						file: pwd + '/content/file_cjs.cjs',
						fields
					},
					{
						name: 'file_absolute',
						label: 'File with Absolute Path',
						file: '/tmp/sveltia2dts/file.yaml',
						fields
					}
				]
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(commonTestExpectation);
});

test('I18n single_file structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'single_file',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}
`);
});

test('I18n single_file structure (singletons only)', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		collections: undefined,
		i18n: {
			structure: 'single_file',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}
`);
});

test('I18n single_file structure (collections only)', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		singletons: undefined,
		i18n: {
			structure: 'single_file',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}
`);
});

test('I18n single_file_default_root structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'single_file_default_root',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		} & Record<string, {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}>;
	export const html: string;
}
`);
});

test('I18n multiple_files structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_files',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.*.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	import attributes from "$content/singleton_*.en.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.id.yaml" {
	import attributes from "$content/singleton_*.en.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.en.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.jp.md" {
	export * from "$content/subdirectory/singleton_markdown_*.en.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.id.md" {
	export * from "$content/subdirectory/singleton_markdown_*.en.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.*.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.en.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.jp.yml" {
	import attributes from "$content/subdirectory/file_slug_*.en.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.id.yml" {
	import attributes from "$content/subdirectory/file_slug_*.en.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.en.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.jp.md" {
	export * from "$content/subdirectory/file_markdown_*.en.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.id.md" {
	export * from "$content/subdirectory/file_markdown_*.en.md";
}
`);
});

test('I18n multiple_files structure with a default locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_files',
			default_locale: 'jp',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.*.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	import attributes from "$content/singleton_*.jp.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.id.yaml" {
	import attributes from "$content/singleton_*.jp.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.jp.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.en.md" {
	export * from "$content/subdirectory/singleton_markdown_*.jp.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.id.md" {
	export * from "$content/subdirectory/singleton_markdown_*.jp.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.*.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.jp.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.en.yml" {
	import attributes from "$content/subdirectory/file_slug_*.jp.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.id.yml" {
	import attributes from "$content/subdirectory/file_slug_*.jp.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.jp.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.en.md" {
	export * from "$content/subdirectory/file_markdown_*.jp.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.id.md" {
	export * from "$content/subdirectory/file_markdown_*.jp.md";
}
`);
});

test('I18n multiple_files structure with omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_files',
			locales: ['en', 'jp', 'id'],
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.*.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.*.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.id.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/subdirectory/singleton_markdown.*.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.jp.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.id.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.*.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.*.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.jp.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.id.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.*.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.jp.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.id.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_files structure with default locale and omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_files',
			locales: ['en', 'jp', 'id'],
			default_locale: 'jp',
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.*.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.*.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.id.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/subdirectory/singleton_markdown.*.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.en.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.id.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.*.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.*.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.en.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.id.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.*.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.en.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.id.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_folders structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_folders',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/*/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/*/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	import attributes from "$content/en/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/en/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/*/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/en/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/jp/singleton_markdown_*.md" {
	export * from "$content/subdirectory/en/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/id/singleton_markdown_*.md" {
	export * from "$content/subdirectory/en/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.json" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.toml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yaml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.json" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.toml" {
	import attributes from "$content/subdirectory/directory/en/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.md" {
	export * from "$content/subdirectory/directory/en/*.md";
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yaml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yml" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.json" {
	import attributes from "$content/subdirectory/directory/en/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.toml" {
	import attributes from "$content/subdirectory/directory/en/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.md" {
	export * from "$content/subdirectory/directory/en/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/*/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/*/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/en/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/jp/file_slug_*.yml" {
	import attributes from "$content/subdirectory/en/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/id/file_slug_*.yml" {
	import attributes from "$content/subdirectory/en/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/*/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/en/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/jp/file_markdown_*.md" {
	export * from "$content/subdirectory/en/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/id/file_markdown_*.md" {
	export * from "$content/subdirectory/en/file_markdown_*.md";
}
`);
});

test('I18n multiple_folders structure with default locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_folders',
			locales: ['en', 'jp', 'id'],
			default_locale: 'jp'
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/*/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/*/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	import attributes from "$content/jp/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/jp/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/*/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/jp/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/en/singleton_markdown_*.md" {
	export * from "$content/subdirectory/jp/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/id/singleton_markdown_*.md" {
	export * from "$content/subdirectory/jp/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.json" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.toml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yaml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.json" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.toml" {
	import attributes from "$content/subdirectory/directory/jp/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.md" {
	export * from "$content/subdirectory/directory/jp/*.md";
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yaml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yml" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.json" {
	import attributes from "$content/subdirectory/directory/jp/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.toml" {
	import attributes from "$content/subdirectory/directory/jp/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.md" {
	export * from "$content/subdirectory/directory/jp/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/*/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/*/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/jp/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/en/file_slug_*.yml" {
	import attributes from "$content/subdirectory/jp/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/id/file_slug_*.yml" {
	import attributes from "$content/subdirectory/jp/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/*/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/jp/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/en/file_markdown_*.md" {
	export * from "$content/subdirectory/jp/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/id/file_markdown_*.md" {
	export * from "$content/subdirectory/jp/file_markdown_*.md";
}
`);
});

test('I18n multiple_folders structure with omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_folders',
			locales: ['en', 'jp', 'id'],
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/subdirectory/*/singleton_yml.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/*/singleton_toml.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/subdirectory/*/singleton_markdown.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/jp/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/id/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/jp/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/subdirectory/*/file_yaml.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/*/file_toml.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/jp/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/id/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/subdirectory/*/file_markdown.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/jp/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/id/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_folders structure with default locale and omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_folders',
			locales: ['en', 'jp', 'id'],
			default_locale: 'jp',
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/subdirectory/*/singleton_yml.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/*/singleton_toml.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/subdirectory/*/singleton_markdown.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/en/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/id/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/en/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/id/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/subdirectory/*/file_yaml.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/*/file_toml.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/en/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/id/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/subdirectory/*/file_markdown.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/en/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/id/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_root_folders structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_root_folders',
			locales: ['en', 'jp', 'id']
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/*/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/*/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	import attributes from "$content/en/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/en/singleton_*.yaml";
	export default attributes;
}

declare module "$content/*/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/en/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/jp/subdirectory/singleton_markdown_*.md" {
	export * from "$content/en/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/id/subdirectory/singleton_markdown_*.md" {
	export * from "$content/en/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.json" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.toml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yaml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.json" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.toml" {
	import attributes from "$content/en/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.md" {
	export * from "$content/en/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yaml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yml" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.json" {
	import attributes from "$content/en/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.toml" {
	import attributes from "$content/en/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.md" {
	export * from "$content/en/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/*/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/*/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/en/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/jp/subdirectory/file_slug_*.yml" {
	import attributes from "$content/en/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/id/subdirectory/file_slug_*.yml" {
	import attributes from "$content/en/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/*/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/en/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/jp/subdirectory/file_markdown_*.md" {
	export * from "$content/en/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/id/subdirectory/file_markdown_*.md" {
	export * from "$content/en/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_root_folders structure with default locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_root_folders',
			locales: ['en', 'jp', 'id'],
			default_locale: 'jp'
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/*/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/*/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	import attributes from "$content/jp/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/jp/singleton_*.yaml";
	export default attributes;
}

declare module "$content/*/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/jp/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/en/subdirectory/singleton_markdown_*.md" {
	export * from "$content/jp/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/id/subdirectory/singleton_markdown_*.md" {
	export * from "$content/jp/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.json" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.toml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yaml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.json" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.toml" {
	import attributes from "$content/jp/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.md" {
	export * from "$content/jp/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yaml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yml" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.json" {
	import attributes from "$content/jp/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.toml" {
	import attributes from "$content/jp/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.md" {
	export * from "$content/jp/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/*/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/*/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/jp/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/en/subdirectory/file_slug_*.yml" {
	import attributes from "$content/jp/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/id/subdirectory/file_slug_*.yml" {
	import attributes from "$content/jp/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/*/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/jp/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/en/subdirectory/file_markdown_*.md" {
	export * from "$content/jp/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/id/subdirectory/file_markdown_*.md" {
	export * from "$content/jp/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_root_folders structure with omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_root_folders',
			locales: ['en', 'jp', 'id'],
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/*/subdirectory/singleton_yml.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/*/subdirectory/singleton_toml.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/jp/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/*/subdirectory/singleton_markdown.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/jp/subdirectory/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/id/subdirectory/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/jp/subdirectory/directory/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/*/subdirectory/file_yaml.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/*/subdirectory/file_toml.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/jp/subdirectory/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/id/subdirectory/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/*/subdirectory/file_markdown.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/jp/subdirectory/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/id/subdirectory/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n multiple_root_folders structure with default locale and omit_default_locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		...simpleConfig,
		i18n: {
			structure: 'multiple_root_folders',
			locales: ['en', 'jp', 'id'],
			default_locale: 'jp',
			omit_default_locale_from_file_path: true
		}
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML Singleton */ 
declare module "$content/*/subdirectory/singleton_yml.yml" {
	import attributes from "$content/subdirectory/singleton_yml.yml";
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/*/subdirectory/singleton_toml.toml" {
	import attributes from "$content/subdirectory/singleton_toml.toml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/en/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/id/singleton_*.yaml" {
	import attributes from "$content/singleton_*.yaml";
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

declare module "$content/*/subdirectory/singleton_markdown.md" {
	export * from "$content/subdirectory/singleton_markdown.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/en/subdirectory/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Markdown Singleton with Slug */ 
declare module "$content/id/subdirectory/singleton_markdown_*.md" {
	export * from "$content/subdirectory/singleton_markdown_*.md";
}

/** Untranslatable Singleton */ 
declare module "$content/subdirectory/singleton_untranslatable.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/en/subdirectory/directory/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yaml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.toml" {
	import attributes from "$content/subdirectory/directory/*.toml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/id/subdirectory/directory/*.md" {
	export * from "$content/subdirectory/directory/*.md";
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.yml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.json" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.toml" {
	import attributes from "$content/subdirectory/directory_untranslatable/*.yaml";
	export default attributes;
}

/** Untranslatable Directory */ 
declare module "$content/subdirectory/directory_untranslatable/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** YAML File */ 
declare module "$content/*/subdirectory/file_yaml.yaml" {
	import attributes from "$content/subdirectory/file_yaml.yaml";
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** TOML File */ 
declare module "$content/*/subdirectory/file_toml.toml" {
	import attributes from "$content/subdirectory/file_toml.toml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/en/subdirectory/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Slug File */ 
declare module "$content/id/subdirectory/file_slug_*.yml" {
	import attributes from "$content/subdirectory/file_slug_*.yml";
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File */ 
declare module "$content/*/subdirectory/file_markdown.md" {
	export * from "$content/subdirectory/file_markdown.md";
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/en/subdirectory/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}

/** Markdown File with Slug */ 
declare module "$content/id/subdirectory/file_markdown_*.md" {
	export * from "$content/subdirectory/file_markdown_*.md";
}
`);
});

test('I18n single_file structure', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig(rootedConfig);
	expect(instance.dtsFile.getFullText()).toBe(`/** YAML Singleton */ 
declare module "$content/subdirectory/singleton_yml.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export default attributes;
}

/** TOML Singleton */ 
declare module "$content/subdirectory/singleton_toml.toml" {
	const attributes: {
			/** Wrapper Field */ "wrapper": {
				/** Boolean Member */ "boolean_member": boolean;
				/** Number Member */ "number_member": number;
				/** String Member */ "string_member": string;
				"hidden_member": unknown;
				/** Custom Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export default attributes;
}

declare module "$content/subdirectory/singleton_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export const html: string;
}

/** Markdown Singleton with Slug */ 
declare module "$content/subdirectory/singleton_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export const html: string;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.yml" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.json" {
	import attributes from "$content/subdirectory/directory/*.yaml";
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.toml" {
	const attributes: {
			/** Wrapper Field */ "wrapper": {
				/** Boolean Member */ "boolean_member": boolean;
				/** Number Member */ "number_member": number;
				/** String Member */ "string_member": string;
				"hidden_member": unknown;
				/** Custom Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Example Directory */ 
declare module "$content/subdirectory/directory/*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export const html: string;
}

/** YAML File */ 
declare module "$content/subdirectory/file_yaml.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export default attributes;
}

/** TOML File */ 
declare module "$content/subdirectory/file_toml.toml" {
	const attributes: {
			/** Wrapper Field */ "wrapper": {
				/** Boolean Member */ "boolean_member": boolean;
				/** Number Member */ "number_member": number;
				/** String Member */ "string_member": string;
				"hidden_member": unknown;
				/** Custom Member */ "custom_member": unknown;
			}[];
		};
	export default attributes;
}

/** Slug File */ 
declare module "$content/subdirectory/file_slug_*.yml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export default attributes;
}

/** Markdown File */ 
declare module "$content/subdirectory/file_markdown.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export const html: string;
}

/** Markdown File with Slug */ 
declare module "$content/subdirectory/file_markdown_*.md" {
	export const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		}[];
	export const html: string;
}
`);
});

test('Override i18n default locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		i18n: {
			structure: 'multiple_files',
			default_locale: 'jp',
			locales: ['en', 'jp', 'id']
		},
		singletons: [
			{
				...simpleConfig.singletons[2],
				i18n: {
					default_locale: 'id'
				}
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** Singleton with Slug */ 
declare module "$content/singleton_*.id.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	import attributes from "$content/singleton_*.id.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	import attributes from "$content/singleton_*.id.yaml";
	export default attributes;
}
`);
});

test('Override i18n locales', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		i18n: {
			structure: 'multiple_files',
			default_locale: 'jp',
			locales: ['en', 'jp', 'id']
		},
		singletons: [
			{
				...simpleConfig.singletons[2],
				i18n: {
					locales: ['en', 'jp', 'my', 'ar']
				}
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	import attributes from "$content/singleton_*.jp.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.my.yaml" {
	import attributes from "$content/singleton_*.jp.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.ar.yaml" {
	import attributes from "$content/singleton_*.jp.yaml";
	export default attributes;
}
`);
});

test('Override i18n default locale and locales', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', { contentPathPrefix: './content' });
	instance.readSveltiaConfig({
		i18n: {
			structure: 'multiple_files',
			default_locale: 'jp',
			locales: ['en', 'jp', 'id']
		},
		singletons: [
			{
				...simpleConfig.singletons[2],
				i18n: {
					default_locale: 'my',
					locales: ['en', 'jp', 'my', 'ar']
				}
			}
		]
	});
	expect(instance.dtsFile.getFullText()).toBe(`/** Singleton with Slug */ 
declare module "$content/singleton_*.my.yaml" {
	const attributes: {
			/** Boolean Member */ "boolean_member": boolean;
			/** Number Member */ "number_member": number;
			/** String Member */ "string_member": string;
			"hidden_member": unknown;
			/** Custom Member */ "custom_member": unknown;
		};
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.en.yaml" {
	import attributes from "$content/singleton_*.my.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.jp.yaml" {
	import attributes from "$content/singleton_*.my.yaml";
	export default attributes;
}

/** Singleton with Slug */ 
declare module "$content/singleton_*.ar.yaml" {
	import attributes from "$content/singleton_*.my.yaml";
	export default attributes;
}
`);
});

test('Save', async () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', {}, { useInMemoryFileSystem: true });
	instance.readSveltiaConfig(commonConfig);
	await expect(instance.save()).resolves.not.toThrow();
});

test('Save Synchronously', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts', {}, { useInMemoryFileSystem: true });
	instance.readSveltiaConfig(commonConfig);
	expect(() => instance.saveSync()).not.toThrow();
});

test('Error on empty locales array', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			...simpleConfig,
			i18n: {
				structure: 'single_file',
				locales: []
			}
		})
	).toThrow('i18n.locales cannot be an empty array');
});

test('Error on wrong default locale', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			...simpleConfig,
			i18n: {
				structure: 'single_file',
				locales: ['en', 'jp', 'id'],
				default_locale: 'my'
			}
		})
	).toThrow('i18n.locales has no "my", so it cannot be the default locale');
});

test('Error on ambiguous locale options', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			...simpleConfig,
			i18n: {
				structure: 'single_file'
			}
		})
	).toThrow(
		'i18n.locales is required if i18n.structure enabled because Typescript module path can only support at most one asterisk'
	);
});

test('Error on missing file path in a collection', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				singletons: [
					// @ts-expect-error for testing
					{
						name: 'broken_singleton',
						i18n: true
					}
				]
			}),
		'In singletons'
	).toThrow('Collection requires either `folder`, `file`, or `files`');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				collections: [
					// @ts-expect-error for testing
					{
						name: 'broken_collection',
						i18n: true
					}
				]
			}),
		'In collections'
	).toThrow('Collection requires either `folder`, `file`, or `files`');
});

test('Error on conflicting folder vs file vs files', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				singletons: [
					{
						name: 'broken_singleton',
						i18n: true,
						// @ts-expect-error for testing
						folder: './content',
						file: './content/invalid.yaml',
						files: []
					}
				]
			}),
		'In singletons'
	).toThrow('`folder`, `file`, and `files` are mutually exclusive in collections');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				collections: [
					{
						name: 'broken_collection',
						i18n: true,
						folder: './content',
						file: './content/invalid.yaml',
						files: []
					}
				]
			}),
		'In collections'
	).toThrow('`folder`, `file`, and `files` are mutually exclusive in collections');
});

test('Error on missing i18n on collections', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				singletons: [
					{
						name: 'broken_singleton',
						file: './content/invalid.yaml',
						fields: []
					}
				]
			}),
		'In singletons'
	).toThrow('Missing `i18n` in "broken_singleton" collection');

	expect(
		() =>
			instance.readSveltiaConfig({
				i18n: {
					structure: 'single_file',
					locales: ['en', 'jp', 'id']
				},
				collections: [
					{
						name: 'broken_collection',
						file: './content/invalid.yaml',
						fields: []
					}
				]
			}),
		'In collections'
	).toThrow('Missing `i18n` in "broken_collection" collection');
});

test('Error on missing global i18n configuration', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	expect(
		() =>
			instance.readSveltiaConfig({
				singletons: [
					{
						name: 'invalid_singleton',
						file: './content/invalid.yaml',
						i18n: true,
						fields: []
					}
				]
			}),
		'In singletons'
	).toThrow('Collection "invalid_singleton" has `i18n` but missing global i18n configuration');

	expect(
		() =>
			instance.readSveltiaConfig({
				collections: [
					{
						name: 'invalid_collection',
						file: './content/invalid.yaml',
						i18n: true,
						fields: []
					}
				]
			}),
		'In collections'
	).toThrow('Collection "invalid_collection" has `i18n` but missing global i18n configuration');
});

test('Error on custom locale while no i18n configured', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	expect(
		() =>
			instance.readSveltiaConfig({
				singletons: [
					{
						name: 'invalid_singleton',
						file: './content/invalid.{{locale}}.yaml',
						fields: []
					}
				]
			}),
		'In singletons'
	).toThrow('Collection "./content/invalid.{{locale}}.yaml" has "{{locale}}" but i18n disabled');

	expect(
		() =>
			instance.readSveltiaConfig({
				collections: [
					{
						name: 'invalid_directory',
						folder: './content/invalid/{{locale}}',
						fields: []
					}
				]
			}),
		'In singletons'
	).toThrow('Collection "./content/invalid/{{locale}}" has "{{locale}}" but i18n disabled');

	expect(
		() =>
			instance.readSveltiaConfig({
				collections: [
					{
						name: 'invalid_collection',
						file: './content/invalid.{{locale}}.yaml',
						fields: []
					}
				]
			}),
		'In collections'
	).toThrow('Collection "./content/invalid.{{locale}}.yaml" has "{{locale}}" but i18n disabled');
});

test('Error on collection folder with slug', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			collections: [
				{
					name: 'invalid_folder',
					folder: './content/invalid_folder_{{slug}}',
					fields: []
				}
			]
		})
	).toThrow('No "{{slug}}" allowed in collection folder');
});

test('Error on collection file without extension', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			collections: [
				{
					name: 'invalid_file',
					file: './content/invalid_file',
					fields: []
				}
			]
		})
	).toThrow('"file: ./content/invalid_file" requires file extension');
});

test('Error on invalid file extension', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			collections: [
				{
					name: 'invalid_file',
					file: './content/invalid_file.xml',
					fields: []
				}
			]
		})
	).toThrow('File extension of "./content/invalid_file.xml" is not supported');
});

test('Error on invalid markdown body widget', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');
	expect(() =>
		instance.readSveltiaConfig({
			collections: [
				{
					name: 'invalid_markdown',
					file: './content/invalid_markdown.md',
					fields: [
						{
							name: 'title',
							label: 'Title',
							widget: 'string'
						},
						{
							name: 'body',
							widget: 'number'
						}
					]
				}
			]
		})
	).toThrow('Invalid markdown body ("body" widget) type in invalid_markdown collection');
});

test('Error on reading anonymous YAML', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	// @ts-expect-error for testing
	expect(() => instance.readCollectionAsNonMarkdown({})).toThrow('Module name is undefined');
});

test('Error on reading anonymous Markdown', () => {
	const instance = new Sveltia2DTS('/tmp/testing.d.ts');

	// @ts-expect-error for testing
	expect(() => instance.readCollectionAsMarkdown({})).toThrow('Module name is undefined');
});
