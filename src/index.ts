import {
  PresetConfigMutator,
  unistVisit,
  type HASTRoot,
  type RehypePluginFactory,
} from 'rspress-plugin-devkit';
import type { RspressPlugin } from '@rspress/core';

export interface RspressPluginAlignImageOptions {
  containerClassNames?: string[];
  justify?: 'center' | 'left' | 'right';
  prefix?: string[];
  convertPrefix?: string;
}

export default function resourcePlugin(
  options: RspressPluginAlignImageOptions = {},
): RspressPlugin {
  return {
    name: 'rspress-plugin-resource',
    // config not needed for Rspress V2
    markdown: {
      rehypePlugins: [[rehypeAlignImage(), options]],
    },
  };
}

function rehypeAlignImage(): RehypePluginFactory<RspressPluginAlignImageOptions> {
  return (options) => {
    const { containerClassNames = [], justify = 'center', prefix = [], convertPrefix = "./", } = options;

    return (tree: HASTRoot) => {
      unistVisit(tree, 'element', (node) => {
        if (
          node.tagName === 'p' &&
          node.children.length === 1 &&
          isImageElement(node.children[0])
        ) {
          node.tagName = 'div';

          node.properties ??= {};
          node.properties.className = [
            'my-4',
            'flex',
            'flex-row',
            getJustifyClass(justify),
            ...containerClassNames,
          ];
        } else if (
          node.tagName === 'img'
        ) {
          node.properties ??= {};
          node.properties.src ??= ""
          const srcParts = node.properties.src.toString().split("/");
          if (prefix.some((item) => srcParts.includes(item))) {
            node.properties.src = convertPrefix + node.properties.src;
          }
        }
      });
    };
  };
}

function isImageElement(node: any): node is Element {
  return node.type === 'mdxJsxFlowElement' && node.name === 'img';
}

function getJustifyClass(justify: 'center' | 'left' | 'right'): string {
  switch (justify) {
    case 'center':
      return 'justify-center';
    case 'left':
      return 'justify-start';
    case 'right':
      return 'justify-end';
    default:
      return 'justify-center';
  }
}
