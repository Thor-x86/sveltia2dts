# sveltia2dts

[![CI](https://github.com/Thor-x86/sveltia2dts/actions/workflows/ci.yml/badge.svg)](https://github.com/Thor-x86/sveltia2dts/actions/workflows/ci.yml)
[![codecov](https://codecov.io/github/Thor-x86/sveltia2dts/branch/dev/graph/badge.svg?token=X3JrRVdfvu)](https://codecov.io/github/Thor-x86/sveltia2dts)
[![npm](https://img.shields.io/npm/v/sveltia2dts)](https://www.npmjs.com/package/sveltia2dts)

Tool for converting Sveltia CMS configuration (`config.yml`) to Typescript declaration file
(`*.d.ts`).

## Motivation

This is the typical workflow on developing website with Sveltia CMS:

1. Prepare website design
2. Prepare the project code base
3. Design the content schema, by writing `config.yml`
4. Automatically generate content (YAML and Markdown files) with Sveltia CMS
5. Either **manually** write type checking scripts with [Zod](https://zod.dev/) or write `*.d.ts`
   for each YAML and Markdown files according to `config.yaml`
6. Now, you can work on Svelte codes

However, the fifth step is redundant especially if you work on multiple languages for each content.
Ideally, we want at least this workflow:

1. Prepare website design
2. Prepare the project code base
3. Design the content schema, by writing `config.yml`
4. Automatically generate content (YAML and Markdown files) with Sveltia CMS
5. **Automatically generate `*.d.ts` from `config.yml`**
6. Now, you can work on Svelte codes

Isn't that more simple? This is why I spent my time to create a tool for this automation 😄

## Usage

For quick usage, you can simply use `npx`. As example:

```bash
npx sveltia2dts ./static/cms/config.yml ./src/generated.d.ts
```

Where `./static/cms/config.yml` is your Sveltia CMS configuration file. Change it according to your
project.

### Specify Different Content Location and Import

If you input this on terminal:

```bash
npx sveltia2dts --help
```

Then you will see:

```
Usage:
    npx sveltia2dts [-p path_prefix] [-i import_prefix] <./path/to/config.yml> <./path/to/output.d.ts>

Flags:
    -p  --path-prefix      Define where content directory is located
    -i  --import-prefix    Dictates how developers access the content through 'import' expression
```

By default, path prefix is "./content" and import prefix is "$content". If your project has
different requirements, you can always change those.

Let's say, your content directory is `./src/content` and you will import
`/src/content/homepage.yaml` with this expression:

```javascript
import homepageData from '@content/homepage.yaml';
```

Then, you can define prefixes with this command in terminal:

```bash
npx sveltia2dts -p ./src/content -i '@content' ./static/cms/config.yml ./src/generated.d.ts
```

### Automate with `package.json`

For most use cases, you might want to integrate `sveltia2dts` by adding this in `package.json`:

```javascript
{
  // …

  "scripts": {
    // …
    "check": "sveltia2dts ./cms/static/config.yml ./src/generated.d.ts",
    // …
  }

  // …
}
```

### For SvelteKit

The `"check"` script is already being used in SvelteKit. So, you modify `package.json` this way:

```javascript
{
  // …

  "scripts": {
    // …
    "check": "sveltia2dts ./cms/static/config.yml ./src/generated.d.ts && svelte-kit sync && svelte-check --tsconfig ./tsconfig.json",
    // …
  }

  // …
}
```

Don't forget to configure your `$content` alias in `svelte.config.js`:

```javascript
// …

const config = {
  // …

  kit: {
    // …
    alias: {
      $content: resolve(__dirname, './content')
    }
    // …
  }

  // …
};

export default config;
```

Where `./content` is your content directory. Since it's outside `./src` directory, then you also
need to configure `vite.config.ts`:

```javascript
// …

export default defineConfig({
  // …
  server: {
    fs: {
      allow: ['./content']
    }
  }
});
```

### Programmatically

`sveltia2dts` already exposed its internal functionality. For NodeJS program, you can use it
programmatically by installing `yaml` and `sveltia2dts` package:

```bash
npm install yaml sveltia2dts
```

Then use it in your NodeJS program

```javascript
const { readFileSync } = require('fs');
const yaml = require('yaml');
const { Sveltia2DTS } = require('sveltia2dts');

const cmsConfigString = readFileSync('./static/cms/config.yml', 'utf8');
const cmsConfig = yaml.parse(cmsConfigString);
const sveltia2dts = new Sveltia2DTS('./src/ambient.d.ts');

sveltia2dts.readSveltiaConfig(cmsConfig);
sveltia2dts.saveSync();
```
