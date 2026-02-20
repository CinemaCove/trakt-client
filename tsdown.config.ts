import { defineConfig } from 'tsdown';
import { resolve } from 'node:path';

const isDebug = process.env.NODE_ENV !== 'production';

export default defineConfig({
    entry: {
        index: 'src/index.ts',
        core: 'src/core/index.ts',
        utils: 'src/utils/index.ts',
    },
    format: ['cjs', 'esm'],
    dts: true,
    sourcemap: true,
    clean: true,
    minify: !isDebug,
    external: ['axios'],
    resolve: {
        alias: {
            '#core': resolve('./src/core'),
            '#utils': resolve('./src/utils'),
        },
    },
});
