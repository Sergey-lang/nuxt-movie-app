// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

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
