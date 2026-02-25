# rspress-plugin-resource ![NPM Version](https://img.shields.io/npm/v/rspress-plugin-resource)

[简体中文](./README.zh-CN.md)

base on [rspress-plugin-align-image](https://github.com/rstackjs/rspress-plugins/tree/main/packages/rspress-plugin-align-image) 

Rspress plugin to handle resources in markdown, currently supporting image alignment.

This plugin works by wrapping images in a div element with classes that aligns the image.

## Usage

```bash
npm i rspress-plugin-resource
pnpm add rspress-plugin-resource
```

```ts
import * as path from 'path';
import { defineConfig } from 'rspress/config';
import resourcePlugin from 'rspress-plugin-resource';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  plugins: [resourcePlugin()],
});
```

## Configure

### justify

Align the image to the left, right or center.

- Type: `'left' | 'right' | 'center'`
- Default: `'center'`

### containerClassNames

Additional class names to add to the container div element.

- Type: `string[]`

```ts
import * as path from 'path';
import { defineConfig } from 'rspress/config';
import resourcePlugin from 'rspress-plugin-resource';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  plugins: [
    resourcePlugin({
      justify: 'left',
      containerClassNames: ['my-class'],
    }),
  ],
});
```

The configuration above will align the image to the left and add the class `my-class` to the container div element:

```html
<div class="my-4 flex flex-row justify-start my-class">
  <img src="image.jpg" />
</div>
```