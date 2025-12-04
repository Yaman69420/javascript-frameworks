import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
    base: './',
    root: resolve(__dirname, 'src'), // Defines 'src' as the root for index.html
    build: {
        outDir: '../dist', // Builds to a folder outside of src
        emptyOutDir: true,
        assetsDir: 'assets'
    },
    server: {
        port: 8080
    },
    css: {
        preprocessorOptions: {
            scss: {
                // Silences modern Sass deprecation warnings
                silenceDeprecations: ['import', 'mixed-decls', 'color-functions', 'global-builtin', 'legacy-js-api']
            }
        }
    }
})