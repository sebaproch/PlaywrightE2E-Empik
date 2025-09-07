import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

export default [
  {
    ignores: ['node_modules', 'dist'],
  },
  ...tseslint.configs.recommended,
  {
    name: 'prettier',
    ...prettier,
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
];
