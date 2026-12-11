import type { CmsConfig } from '@sveltia/cms';
import type { Project, ProjectOptions } from 'ts-morph';

/**
 * Input "config.yaml" Sveltia config content
 * @see https://sveltiacms.app/docs/config-basics
 */
export type SveltiaConfig = CmsConfig;

/**
 * Represents context of working Typescript project
 */
export type TypescriptProject = Project;

/**
 * Customize how Typescript project should behave
 * @see https://www.typescriptlang.org/tsconfig/
 */
export type TypescriptProjectOptions = ProjectOptions;

/**
 * Customize behavior of Sveltia2DTS
 */
export interface Sveltia2DtsOptions {
	/**
	 * Define where content directory is located
	 * @default "./content"
	 * @description
	 * Replaces file path prefix defined by `contentPathPrefix` to `contentImportPrefix`. Let's say:
	 * `contentPathPrefix: "./content"` and `contentImportPrefix: "$content"`. Then file path
	 * "./content/news/0001.md" can be accessed through
	 * `import { attributes, html } from "$content/news/0001.md";`.
	 */
	contentPathPrefix?: string;

	/**
	 * Dictates how developers access the content through `import` expression
	 * @default "$content"
	 * @description
	 * Replaces file path prefix defined by `contentPathPrefix` to `contentImportPrefix`. Let's say:
	 * `contentPathPrefix: "./content"` and `contentImportPrefix: "$content"`. Then file path
	 * "./content/news/0001.md" can be accessed through
	 * `import { attributes, html } from "$content/news/0001.md";`.
	 */
	contentImportPrefix?: string;
}
