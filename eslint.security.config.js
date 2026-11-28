import security from 'eslint-plugin-security'
import globals from 'globals'

// SAST dedicado: analisa a árvore sintática, sem executar a aplicação.
export default [
  {
    files: ['src/**/*.{js,jsx}', 'scripts/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { security },
    rules: {
      ...security.configs.recommended.rules,
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message: 'Evite HTML direto no React. Renderize conteúdo como texto ou componentes.',
        },
        {
          selector: "AssignmentExpression[left.type='MemberExpression'][left.property.name=/^(innerHTML|outerHTML)$/]",
          message: 'Evite injetar HTML no DOM. Use textContent ou componentes React.',
        },
        {
          selector: "AssignmentExpression[left.type='MemberExpression'][left.computed=true][left.property.value=/^(innerHTML|outerHTML)$/]",
          message: 'Evite injetar HTML no DOM. Use textContent ou componentes React.',
        },
        {
          selector: "CallExpression[callee.type='MemberExpression'][callee.property.name='insertAdjacentHTML']",
          message: 'Evite injetar HTML no DOM. Use textContent ou componentes React.',
        },
      ],
    },
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },
]
