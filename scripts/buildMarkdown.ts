import { build } from 'vite';

// Tree-shake the unused math renderer and its KaTeX dependency.
await build({
    build: {
        emptyOutDir: false,
        lib: { entry: 'eslintConfig/markdownConfig.ts', fileName: 'markdownConfig', formats: ['es'] },
        license: { fileName: 'markdown.LICENSE.md' },
        outDir: 'dist/eslintConfig',
        rolldownOptions: { external: ['eslint/config', './formatting.js'] },
    },
    resolve: { conditions: ['node'] },
});
