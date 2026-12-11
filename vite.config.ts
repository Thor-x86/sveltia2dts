import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { builtinModules } from 'node:module';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };
import tsConfig from './tsconfig.json' with { type: 'json' };
import { chmodSync, rmSync } from 'node:fs';

const external = [
	...builtinModules,
	...builtinModules.map((m) => `node:${m}`),
	...Object.keys(pkg.dependencies ?? {})
];

export default defineConfig({
	plugins: [
		dts({
			include: ['src/lib'],
			exclude: [...tsConfig.exclude, 'node_modules/**', '**/*.test.ts', '**/*.spec.ts'],
			entryRoot: 'src/lib',
			outDirs: 'dist/types'
		}),
		{
			name: 'sveltia2dts_executable',
			closeBundle() {
				try {
					chmodSync(resolve(import.meta.dirname, 'dist/main.cjs'), 0o755);
				} catch {
					// Ignore errors
				}

				try {
					rmSync(resolve(import.meta.dirname, 'dist/main.js'));
				} catch {
					// Ignore errors
				}
			}
		}
	],
	build: {
		target: 'node18',
		ssr: false,
		minify: 'oxc',
		lib: {
			entry: {
				index: resolve(import.meta.dirname, 'src/lib/index.ts'),
				main: resolve(import.meta.dirname, 'src/main.ts')
			},
			formats: ['es', 'cjs'] // multiple entries can't use umd/iife
		},
		rollupOptions: {
			external,
			output: {
				banner: (chunk) => (chunk.name === 'main' ? '#!/usr/bin/env node' : ''),
				minify: true,
				exports: 'named'
			}
		}
	}
});
