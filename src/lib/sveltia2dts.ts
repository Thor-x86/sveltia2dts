import type {
	Collection,
	CollectionDivider,
	CollectionFile,
	EntryCollection,
	Field,
	FileCollection,
	I18nOptions,
	ListFieldWithSubFields
} from '@sveltia/cms';
import type { SourceFile } from 'ts-morph';
import type {
	Sveltia2DtsOptions,
	SveltiaConfig,
	TypescriptProject,
	TypescriptProjectOptions
} from './types';

import {
	IndentationText,
	ModuleDeclarationKind,
	Project,
	StructureKind,
	VariableDeclarationKind
} from 'ts-morph';
import inferType from './infertype';
import { escapeString, toSingleLineComment } from './utils';

/**
 * Converts Sveltia's `config.yml` to `*.d.ts` schema file
 *
 * @example
 *   ```javascript
 *   import { readFileSync } from 'node:fs';
 *   import { parse } from 'yaml';
 *   import Sveltia2DTS from 'sveltia2dts';
 *
 *   const cmsConfigString = readFileSync('./static/cms/config.yml', 'utf8');
 *   const cmsConfig = parse(cmsConfigString);
 *   const sveltia2dts = new Sveltia2DTS('./src/ambient.d.ts');
 *
 *   sveltia2dts.readSveltiaConfig(cmsConfig);
 *   sveltia2dts.saveSync();
 *   ```
 */
export class Sveltia2DTS {
	options: Sveltia2DtsOptions;
	typescriptProject: TypescriptProject;
	dtsFile: SourceFile;

	/**
	 * Converts Sveltia's `config.yml` to `*.d.ts` schema file
	 *
	 * @param targetFilePath points where to save
	 * @param options allows sveltia2dts-specific configuration
	 * @param typescriptOptions allows Typescript configuration
	 * @returns new sveltia2dts instance
	 */
	constructor(
		targetFilePath: string,
		options?: Sveltia2DtsOptions,
		typescriptOptions?: TypescriptProjectOptions
	) {
		this.options = options ?? {};
		this.typescriptProject = new Project({
			...typescriptOptions,
			manipulationSettings: {
				indentationText: IndentationText.Tab,
				...typescriptOptions?.manipulationSettings
			}
		});

		this.dtsFile = this.typescriptProject.createSourceFile(targetFilePath, undefined, {
			overwrite: true
		});
	}

	/**
	 * Read parsed Sveltia's `config.yml` then do conversion
	 *
	 * @param config from Sveltia
	 * @returns nothing
	 * @throws {Error} Conversion errors
	 */
	readSveltiaConfig(config: Partial<SveltiaConfig>): void {
		if (Array.isArray(config.i18n?.locales)) {
			if (!config.i18n.locales.length)
				throw new Error('i18n.locales cannot be an empty array');

			const defaultLocale = config.i18n.default_locale ?? config.i18n.locales[0];
			if (!config.i18n.locales.find((each) => each === defaultLocale))
				throw new Error(
					`i18n.locales has no "${defaultLocale}", so it cannot be the default locale`
				);

			const mirrorToLocales = config.i18n.locales.filter((each) => each !== defaultLocale);

			if (config.singletons) {
				for (const eachCollection of config.singletons) {
					this.readCollection(
						eachCollection,
						config.i18n,
						defaultLocale,
						mirrorToLocales
					);
				}
			}

			if (config.collections) {
				for (const eachCollection of config.collections) {
					this.readCollection(
						eachCollection,
						config.i18n,
						defaultLocale,
						mirrorToLocales
					);
				}
			}
		} else {
			if (config.singletons) {
				for (const each of config.singletons) {
					this.readCollection(each, config.i18n);
				}
			}

			if (config.collections) {
				for (const each of config.collections) {
					this.readCollection(each, config.i18n);
				}
			}
		}
	}

	/**
	 * Manually read each collection in `singletons` or `collections`
	 *
	 * @param collection from `singletons` or `collections`
	 * @param i18nConfig from `i18n`
	 * @param defaultLocale from `i18n.default_locale`
	 * @param mirrorToLocales from `i18n.locales` excluding the default locale
	 * @returns nothing
	 * @throws {Error} Conversion errors
	 */
	readCollection(
		collection: Collection | CollectionDivider,
		i18nConfig?: I18nOptions,
		defaultLocale?: string,
		mirrorToLocales?: string[]
	): void {
		if ((collection as CollectionDivider).divider) return;

		const localI18nConfig = (collection as FileCollection).i18n;
		if (i18nConfig && localI18nConfig === undefined)
			throw new Error(`Missing \`i18n\` in "${collection.name}" collection`);
		if (localI18nConfig && !i18nConfig)
			throw new Error(
				`Collection "${collection.name}" has \`i18n\` but missing global i18n configuration`
			);

		if (typeof localI18nConfig === 'object') {
			i18nConfig = { ...i18nConfig, ...localI18nConfig };

			if (localI18nConfig.default_locale) {
				defaultLocale = localI18nConfig.default_locale;

				if (Array.isArray(i18nConfig.locales) && !Array.isArray(localI18nConfig.locales))
					mirrorToLocales = i18nConfig.locales.filter((each) => each !== defaultLocale);
			}

			if (Array.isArray(localI18nConfig.locales))
				mirrorToLocales = localI18nConfig.locales.filter((each) => each !== defaultLocale);
		}

		if (i18nConfig?.structure && (!defaultLocale || !mirrorToLocales))
			throw new Error(
				'i18n.locales is required if i18n.structure enabled because Typescript module path can only support at most one asterisk'
			);

		const hasFolderProp = !!(collection as EntryCollection).folder;
		const hasFileProp = !!(collection as EntryCollection).file;
		const hasFilesProp = !!(collection as FileCollection).files;

		if (!hasFolderProp && !hasFileProp && !hasFilesProp)
			throw new Error('Collection requires either `folder`, `file`, or `files`');

		if (Number(hasFolderProp) + Number(hasFileProp) + Number(hasFilesProp) > 1)
			throw new Error('`folder`, `file`, and `files` are mutually exclusive in collections');

		if (hasFolderProp || hasFileProp) {
			const entryCollection = collection as EntryCollection;

			if (entryCollection.folder) {
				if (entryCollection.folder.includes('{{slug}}'))
					throw new Error('No "{{slug}}" allowed in collection folder');

				let pathPrefix = this.options?.contentPathPrefix ?? './content';
				if (!pathPrefix.startsWith('/') && !pathPrefix.startsWith('./'))
					pathPrefix = './' + pathPrefix;

				const hasI18n = Boolean(i18nConfig) && localI18nConfig !== false;
				const hasCustomLocale = entryCollection.folder.includes('{{locale}}');

				if (hasCustomLocale && !hasI18n)
					throw new Error(
						`Collection "${entryCollection.folder}" has "{{locale}}" but i18n disabled`
					);

				const shouldPrependLocale =
					hasI18n &&
					i18nConfig?.structure === 'multiple_root_folders' &&
					!hasCustomLocale;

				let importPrefix = this.options?.contentImportPrefix ?? '$content';
				if (shouldPrependLocale) importPrefix += '/{{locale}}';

				let collectionPath = entryCollection.folder;
				if (!collectionPath.startsWith('/') && !collectionPath.startsWith('./'))
					collectionPath = './' + collectionPath;
				if (collectionPath.startsWith(pathPrefix + '/'))
					collectionPath = collectionPath.replace(pathPrefix + '/', importPrefix + '/');

				if (!collectionPath.endsWith('/')) collectionPath += '/';

				const shouldAppendLocale =
					hasI18n && i18nConfig?.structure === 'multiple_folders' && !hasCustomLocale;

				if (shouldAppendLocale) collectionPath += '{{locale}}/';
				collectionPath += '{{slug}}';

				const baseModulePath = collectionPath
					.replaceAll('*', '[*]')
					.replaceAll('{{slug}}', '*');

				let modulePath = baseModulePath;
				if (i18nConfig?.omit_default_locale_from_file_path)
					modulePath = modulePath
						.split('/')
						.map((eachSegment) =>
							eachSegment
								.split('.')
								.filter((each) => each.toLowerCase() !== '{{locale}}')
								.join('.')
						)
						.filter((eachSegment) => !!eachSegment)
						.join('/');
				else if (defaultLocale)
					modulePath = modulePath.replaceAll('{{locale}}', defaultLocale);

				const mainModulePath = modulePath + '.yaml';

				this.readCollectionAsNonMarkdown(
					entryCollection,
					i18nConfig,
					mainModulePath,
					false
				);

				this.makeModuleMirror(modulePath + '.yml', mainModulePath, entryCollection.label);

				this.makeModuleMirror(modulePath + '.json', mainModulePath, entryCollection.label);

				if ((entryCollection.fields[0] as ListFieldWithSubFields)?.root) {
					this.readCollectionAsNonMarkdown(
						entryCollection,
						i18nConfig,
						modulePath + '.toml',
						true
					);
				} else {
					this.makeModuleMirror(
						modulePath + '.toml',
						mainModulePath,
						entryCollection.label
					);
				}

				this.readCollectionAsMarkdown(entryCollection, i18nConfig, modulePath + '.md');

				if (defaultLocale && mirrorToLocales && baseModulePath.includes('{{locale}}')) {
					for (const eachLocale of mirrorToLocales) {
						const mirrorModulePath = baseModulePath.replaceAll(
							'{{locale}}',
							eachLocale
						);

						this.makeModuleMirror(
							mirrorModulePath + '.yaml',
							mainModulePath,
							entryCollection.label
						);

						this.makeModuleMirror(
							mirrorModulePath + '.yml',
							mainModulePath,
							entryCollection.label
						);

						this.makeModuleMirror(
							mirrorModulePath + '.json',
							mainModulePath,
							entryCollection.label
						);

						this.makeModuleMirror(
							mirrorModulePath + '.toml',
							modulePath + '.toml',
							entryCollection.label
						);

						this.makeModuleMirror(
							mirrorModulePath + '.md',
							modulePath + '.md',
							entryCollection.label
						);
					}
				}
			} else if (entryCollection.file) {
				this.readCollectionFile(
					entryCollection as CollectionFile,
					i18nConfig,
					defaultLocale,
					mirrorToLocales
				);
			}
		} else if (hasFilesProp) {
			const fileCollection = collection as FileCollection;

			const files = fileCollection.files;
			for (const eachFile of files) {
				this.readCollectionFile(eachFile, i18nConfig, defaultLocale, mirrorToLocales);
			}
		}
	}

	/**
	 * Manually read each collection in `singletons` or `collections` with `file` or `files` member
	 *
	 * @param collectionFile from `singletons` or `collections` with `file` or `files` member
	 * @param i18nConfig from `i18n`
	 * @param defaultLocale from `i18n.default_locale`
	 * @param mirrorToLocales from `i18n.locales` excluding the default locale
	 * @returns nothing
	 * @throws {Error} Conversion errors
	 */
	readCollectionFile(
		collectionFile: CollectionFile,
		i18nConfig?: I18nOptions,
		defaultLocale?: string,
		mirrorToLocales?: string[]
	): void {
		let pathPrefix = this.options?.contentPathPrefix ?? './content';
		if (!pathPrefix.startsWith('/') && !pathPrefix.startsWith('./'))
			pathPrefix = './' + pathPrefix;

		let collectionPath = collectionFile.file;
		if (!collectionPath.startsWith('/') && !collectionPath.startsWith('./'))
			collectionPath = './' + collectionPath;

		const hasI18n = Boolean(i18nConfig) && collectionFile.i18n !== false;
		const hasCustomLocale = collectionPath.includes('{{locale}}');

		if (hasCustomLocale && !hasI18n)
			throw new Error(
				`Collection "${collectionFile.file}" has "{{locale}}" but i18n disabled`
			);

		let importPrefix = this.options?.contentImportPrefix ?? '$content';
		if (hasI18n && i18nConfig?.structure === 'multiple_root_folders' && !hasCustomLocale)
			importPrefix += '/{{locale}}';

		if (hasI18n && i18nConfig?.structure === 'multiple_folders' && !hasCustomLocale) {
			const segments = collectionPath.split('/');
			segments.splice(segments.length - 1, 0, '{{locale}}');
			collectionPath = segments.join('/');
		}

		if (hasI18n && i18nConfig?.structure === 'multiple_files' && !hasCustomLocale) {
			const pathSegments = collectionPath.split('/');
			const lastIndex = pathSegments.length - 1;
			const fileToken = pathSegments[lastIndex].split('.');
			fileToken.splice(fileToken.length - 1, 0, '{{locale}}');
			pathSegments[lastIndex] = fileToken.join('.');
			collectionPath = pathSegments.join('/');
		}

		if (collectionPath.startsWith(pathPrefix + '/'))
			collectionPath = collectionPath.replace(pathPrefix + '/', importPrefix + '/');

		const baseModulePath = collectionPath.replaceAll('*', '[*]').replaceAll('{{slug}}', '*');

		let modulePath = baseModulePath;
		if (i18nConfig?.omit_default_locale_from_file_path)
			modulePath = modulePath
				.split('/')
				.map((eachSegment) =>
					eachSegment
						.split('.')
						.filter((each) => each.toLowerCase() !== '{{locale}}')
						.join('.')
				)
				.filter((eachSegment) => !!eachSegment)
				.join('/');
		else if (!collectionPath.includes('{{slug}}'))
			modulePath = modulePath.replaceAll('{{locale}}', '*');
		else if (defaultLocale) modulePath = modulePath.replaceAll('{{locale}}', defaultLocale);

		const fileName = modulePath.split('/').pop()!;
		if (!fileName.includes('.'))
			throw new Error(`"file: ${collectionFile.file}" requires file extension`);

		const extension = fileName.split('.').pop()!.toLowerCase();

		switch (extension) {
			case 'yml':
			case 'yaml':
			case 'json':
				this.readCollectionAsNonMarkdown(collectionFile, i18nConfig, modulePath, false);
				break;
			case 'toml':
				this.readCollectionAsNonMarkdown(collectionFile, i18nConfig, modulePath, true);
				break;
			case 'md':
				this.readCollectionAsMarkdown(collectionFile, i18nConfig, modulePath);
				break;
			case 'js':
			case 'mjs':
			case 'ts':
			case 'cjs':
				break;
			default:
				throw new Error(`File extension of "${collectionFile.file}" is not supported`);
		}

		const shouldMirrorToLocales =
			defaultLocale &&
			mirrorToLocales &&
			collectionFile.i18n !== false &&
			collectionPath.includes('{{locale}}') &&
			collectionPath.includes('{{slug}}');

		if (shouldMirrorToLocales) {
			for (const eachLocale of mirrorToLocales) {
				const mirrorModulePath = baseModulePath.replaceAll('{{locale}}', eachLocale);
				this.makeModuleMirror(mirrorModulePath, modulePath, collectionFile.label);
			}
		}

		const shouldMirrorToWildcard =
			!shouldMirrorToLocales &&
			collectionFile.i18n !== false &&
			i18nConfig?.omit_default_locale_from_file_path;

		if (shouldMirrorToWildcard) {
			const mirrorModulePath = baseModulePath.replaceAll('{{locale}}', '*');
			this.makeModuleMirror(mirrorModulePath, modulePath, collectionFile.label);
		}
	}

	/**
	 * Manually read each collection and assume this as YAML, TOML, or JSON
	 *
	 * @param collection from `singletons` or `collections`
	 * @param i18nConfig from `i18n`
	 * @param modulePath overrides `collection.file`
	 * @param isToml prevents unsupported root list for TOML files
	 * @returns nothing
	 * @throws {Error} Conversion errors
	 */
	readCollectionAsNonMarkdown(
		collection: EntryCollection | CollectionFile,
		i18nConfig?: I18nOptions,
		modulePath?: string,
		isToml?: boolean
	): void {
		const moduleName = modulePath ?? collection.file;
		if (!moduleName) throw new Error('Module name is undefined');

		const fields = collection.fields;
		const hasTranslation = Boolean(i18nConfig?.locales) && Boolean(collection.i18n !== false);

		let hasRootType = fields.length === 1 && !!(fields[0] as ListFieldWithSubFields).root;
		if (isToml) {
			hasRootType = hasRootType && !!(fields[0] as ListFieldWithSubFields).map_key_field;
		}

		let rootType: string;
		if (hasRootType) {
			rootType = inferType(fields[0], hasTranslation);
		} else {
			const rootField: Field = {
				name: collection.name,
				widget: 'object',
				fields,
				i18n: hasTranslation
			};
			rootType = inferType(rootField, hasTranslation);
		}

		if (collection.i18n !== false) {
			if (i18nConfig?.structure === 'single_file') rootType = `Record<string, ${rootType}>`;
			if (i18nConfig?.structure === 'single_file_default_root')
				rootType += ` & Record<string, ${rootType}>`;
		}

		let leadingTrivia: string | undefined;
		if (collection.label) leadingTrivia = toSingleLineComment(collection.label) + '\n';

		this.dtsFile.addModule({
			name: escapeString(moduleName),
			leadingTrivia,
			declarationKind: ModuleDeclarationKind.Module,
			hasDeclareKeyword: true,
			statements: [
				{
					kind: StructureKind.VariableStatement,
					declarationKind: VariableDeclarationKind.Const,
					declarations: [
						{
							name: 'attributes',
							type: rootType
						}
					]
				},
				{
					kind: StructureKind.ExportAssignment,
					isExportEquals: false,
					expression: 'attributes'
				}
			]
		});
	}

	/**
	 * Manually read each collection and assume this as Markdown
	 *
	 * @param collection from `singletons` or `collections`
	 * @param i18nConfig from `i18n`
	 * @param modulePath overrides `collection.file`
	 * @returns nothing
	 * @throws {Error} Conversion error
	 */
	readCollectionAsMarkdown(
		collection: EntryCollection | CollectionFile,
		i18nConfig?: I18nOptions,
		modulePath?: string
	): void {
		const moduleName = modulePath ?? collection.file;
		if (!moduleName) throw new Error('Module name is undefined');

		const fields = [...collection.fields];
		const hasTranslation = Boolean(i18nConfig?.locales) && Boolean(collection.i18n !== false);

		if (!collection.body_field?.inline) {
			const bodyKey = collection.body_field?.key ?? 'body';
			const bodyIndex = fields.findIndex((each) => each.name === bodyKey);
			if (bodyIndex >= 0) {
				if (
					fields[bodyIndex].widget !== 'markdown' &&
					fields[bodyIndex].widget !== 'richtext'
				)
					throw new Error(
						`Invalid markdown body ("${bodyKey}" widget) type in ${collection.name} collection`
					);

				fields.splice(bodyIndex, 1);
			}
		}

		const hasRootType = fields.length === 1 && !!(fields[0] as ListFieldWithSubFields).root;

		let frontmatter: string;
		if (hasRootType) {
			frontmatter = inferType(fields[0], hasTranslation);
		} else {
			const rootField: Field = {
				name: collection.name,
				widget: 'object',
				fields,
				i18n: hasTranslation
			};
			frontmatter = inferType(rootField, hasTranslation);
		}

		if (collection.i18n !== false) {
			if (i18nConfig?.structure === 'single_file')
				frontmatter = `Record<string, ${frontmatter}>`;
			if (i18nConfig?.structure === 'single_file_default_root')
				frontmatter += ` & Record<string, ${frontmatter}>`;
		}

		let leadingTrivia: string | undefined;
		if (collection.label) leadingTrivia = toSingleLineComment(collection.label) + '\n';

		this.dtsFile.addModule({
			name: escapeString(moduleName),
			leadingTrivia,
			declarationKind: ModuleDeclarationKind.Module,
			hasDeclareKeyword: true,
			statements: [
				{
					isExported: true,
					kind: StructureKind.VariableStatement,
					declarationKind: VariableDeclarationKind.Const,
					declarations: [
						{
							name: 'attributes',
							type: frontmatter
						}
					]
				},
				{
					isExported: true,
					kind: StructureKind.VariableStatement,
					declarationKind: VariableDeclarationKind.Const,
					declarations: [
						{
							name: 'html',
							type: 'string'
						}
					]
				}
			]
		});
	}

	/**
	 * Make a `declare module "…" { … }` that mimics structure of `sourceModulePath` without
	 * duplicating it.
	 *
	 * @param modulePath for the new module
	 * @param sourceModulePath for a module that being mirrored
	 * @param label provides trailing comment to be shown in most IDE autocomplete balloon
	 * @returns nothing
	 */
	makeModuleMirror(modulePath: string, sourceModulePath: string, label?: string): void {
		let leadingTrivia: string | undefined;
		if (label) leadingTrivia = toSingleLineComment(label) + '\n';

		if (sourceModulePath.toLowerCase().endsWith('.md')) {
			this.dtsFile.addModule({
				name: escapeString(modulePath),
				leadingTrivia,
				declarationKind: ModuleDeclarationKind.Module,
				hasDeclareKeyword: true,
				statements: [
					{
						kind: StructureKind.ExportDeclaration,
						moduleSpecifier: sourceModulePath
					}
				]
			});
		} else {
			this.dtsFile.addModule({
				name: escapeString(modulePath),
				leadingTrivia,
				declarationKind: ModuleDeclarationKind.Module,
				hasDeclareKeyword: true,
				statements: [
					{
						kind: StructureKind.ImportDeclaration,
						defaultImport: 'attributes',
						moduleSpecifier: sourceModulePath
					},
					{
						kind: StructureKind.ExportAssignment,
						isExportEquals: false,
						expression: 'attributes'
					}
				]
			});
		}
	}

	/**
	 * Save all converted collections, asynchronously
	 *
	 * @returns an empty promise
	 * @throws I/O errors
	 */
	save(): Promise<void> {
		return this.dtsFile.save();
	}

	/**
	 * Save all converted collections, synchronously
	 *
	 * @returns nothing
	 * @throws I/O errors
	 */
	saveSync(): void {
		this.dtsFile.saveSync();
	}
}

export default Sveltia2DTS;
