import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  { settings: { next: { rootDir: 'apps/*/' } } },
  {
    files: ['packages/storefront/src/views/shop/**/*.tsx'],
    rules: { '@next/next/no-img-element': 'off' },
  },
  prettier,
  {
    files: ['**/*.{js,mjs,cjs,jsx,ts,tsx}'],
    rules: {
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'one-var': ['error', 'never'],
      curly: ['error', 'all'],
      'lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: ['directive', 'import'], next: '*' },
        { blankLine: 'any', prev: 'import', next: 'import' },
        { blankLine: 'always', prev: '*', next: ['return', 'block-like', 'export'] },
        { blankLine: 'always', prev: 'block-like', next: '*' },
      ],
    },
  },
  globalIgnores([
    '.husky/_/**',
    '**/.next/**',
    '**/.pages-build/**',
    '**/next-env.d.ts',
    'test-results/**',
    'playwright-report/**',
  ]),
]);
