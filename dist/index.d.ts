import type { RspressPlugin } from '@rspress/core';
export interface RspressPluginAlignImageOptions {
    containerClassNames?: string[];
    justify?: 'center' | 'left' | 'right';
}
export default function resourcePlugin(options?: RspressPluginAlignImageOptions): RspressPlugin;
