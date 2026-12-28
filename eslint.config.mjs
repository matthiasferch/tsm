import typescript from 'typescript-eslint'

export default [
  ...typescript.configs.recommended,
  {
    files: ['src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-this-alias': ['error', { allowedNames: ['destination'] }]
    }
  }
]
