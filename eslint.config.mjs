// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';
import prettier from 'eslint-plugin-prettier';

export default withNuxt(
    {
        // ignores: ['dist', 'node_modules'],
        // files: ['**/*.ts', '**/*.vue'],
        // plugins: [prettier],
        rules: {
            'vue/html-self-closing': 'off',
        },
    },
);
