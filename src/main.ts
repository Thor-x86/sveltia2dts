import { parseArgs } from 'node:util';
import { exit } from 'node:process';
import { readFileSync } from 'node:fs';
import pkg from '../package.json';
import yaml from 'yaml';
import Sveltia2DTS from './lib';

const { values, positionals } = parseArgs({
	options: {
		'import-prefix': {
			type: 'string',
			short: 'i',
			default: '$content'
		},
		'path-prefix': {
			type: 'string',
			short: 'p',
			default: './content'
		},
		help: {
			type: 'boolean',
			short: 'h',
			default: false
		},
		version: {
			type: 'boolean',
			short: 'v',
			default: false
		}
	},
	allowPositionals: true
});

if (values.version) {
	console.info(`${pkg.name} v${pkg.version} by ${pkg.author}`);
	exit(0);
}

const helpMessage = `Usage:\n    npx sveltia2dts [-p path_prefix] [-i import_prefix] <./path/to/config.yml> <./path/to/output.d.ts>\n`;
const flagsInfo = `Flags:
    -p  --path-prefix      Define where content directory is located
    -i  --import-prefix    Dictates how developers access the content through 'import' expression
`;

if (values.help) {
	console.info(helpMessage);
	console.info(flagsInfo);
	exit(0);
}

if (positionals.length !== 2) {
	console.error(helpMessage);
	process.exit(1);
}

const ymlFile = readFileSync(positionals[0], 'utf8');
const parsedConfig = yaml.parse(ymlFile);
const instance = new Sveltia2DTS(positionals[1], {
	contentPathPrefix: values['path-prefix'],
	contentImportPrefix: values['import-prefix']
});

instance.readSveltiaConfig(parsedConfig);
instance.saveSync();
