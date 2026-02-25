import type { RspressPlugin } from '@rspress/core';
export interface RspressPluginAlignImageOptions {
    containerClassNames?: string[];
    justify?: 'center' | 'left' | 'right';
    prefix?: string[];
    convertPrefix?: string;
}
export default function resourcePlugin(options?: RspressPluginAlignImageOptions): RspressPlugin;
