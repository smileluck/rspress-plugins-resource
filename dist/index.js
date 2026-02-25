import { unistVisit, } from 'rspress-plugin-devkit';
export default function resourcePlugin(options = {}) {
    return {
        name: 'rspress-plugin-resource',
        // config not needed for Rspress V2
        markdown: {
            rehypePlugins: [[rehypeAlignImage(), options]],
        },
    };
}
function rehypeAlignImage() {
    return (options) => {
        const { containerClassNames = [], justify = 'center', prefix = [], convertPrefix = "./", } = options;
        return (tree) => {
            unistVisit(tree, 'element', (node) => {
                var _a, _b, _c;
                var _d;
                if (node.tagName === 'p' &&
                    node.children.length === 1 &&
                    isImageElement(node.children[0])) {
                    node.tagName = 'div';
                    (_a = node.properties) !== null && _a !== void 0 ? _a : (node.properties = {});
                    node.properties.className = [
                        'my-4',
                        'flex',
                        'flex-row',
                        getJustifyClass(justify),
                        ...containerClassNames,
                    ];
                }
                else if (node.tagName === 'img') {
                    (_b = node.properties) !== null && _b !== void 0 ? _b : (node.properties = {});
                    (_c = (_d = node.properties).src) !== null && _c !== void 0 ? _c : (_d.src = "");
                    const srcParts = node.properties.src.toString().split("/");
                    if (prefix.some((item) => srcParts.includes(item))) {
                        node.properties.src = convertPrefix + node.properties.src;
                    }
                }
            });
        };
    };
}
function isImageElement(node) {
    return node.type === 'mdxJsxFlowElement' && node.name === 'img';
}
function getJustifyClass(justify) {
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
