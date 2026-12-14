import js from '@eslint/js';
import type { Linter } from 'eslint';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import astro from 'eslint-plugin-astro';
import importX from 'eslint-plugin-import-x';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['.astro', 'dist', 'node_modules'] },
  js.configs.recommended,
  tseslint.configs.strict,
  { rules: { '@typescript-eslint/no-explicit-any': 'error' } },
  ...astro.configs.recommended,
  // Accessibility in .astro templates: labels, roles, alt text, keyboard access.
  ...astro.configs['jsx-a11y-strict'],
  {
    /**
     * Modern JavaScript, enforced rather than remembered.
     *
     * Only the rules that say "the language has a better way to write this now" are on, one by one rather than through unicorn's recommended set, which also has opinions about naming and file names that are not ours to adopt.
     */
    plugins: { unicorn },
    rules: {
      'unicorn/prefer-string-replace-all': 'error',
      'unicorn/prefer-string-slice': 'error',
      'unicorn/prefer-at': 'error',
      'unicorn/prefer-node-protocol': 'error',
      'unicorn/prefer-number-properties': 'error',
      'unicorn/prefer-object-from-entries': 'error',
      'unicorn/prefer-array-flat-map': 'error',
      'unicorn/prefer-string-starts-ends-with': 'error',
      'unicorn/prefer-optional-catch-binding': 'error',
      'unicorn/prefer-logical-operator-over-ternary': 'error',
      'unicorn/no-array-push-push': 'error',
      'unicorn/no-useless-spread': 'error',
      'unicorn/throw-new-error': 'error'
    }
  },
  /**
   * SonarQube's own rules (SonarJS, by SonarSource), as code style: low cognitive complexity, no duplicated branches or strings,
   * no nested ternaries, no dead code, no hard-coded secrets. Findings are fixed in the code, not switched off.
   */
  // The plugin types its presets loosely (flat or legacy); this one is flat.
  sonarjs.configs?.recommended as Linter.Config,
  {
    /**
     * Imports in one order everywhere, fixed by `pnpm lint:fix`: Node's own, then packages, then relative paths,
     * each group A to Z with no blank lines between; the names inside braces A to Z too.
     */
    plugins: { 'import-x': importX },
    rules: {
      'import-x/order': [
        'error',
        {
          'groups': ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'never',
          'alphabetize': { order: 'asc', caseInsensitive: true }
        }
      ],
      'sort-imports': ['error', { ignoreCase: true, ignoreDeclarationSort: true }]
    }
  },
  // Prettier owns formatting, so this stays last: it only removes rules the blocks above may have switched on.
  prettier
);
