import js from '@eslint/js'
import prettier from 'eslint-plugin-prettier'
import * as eslintConfigNext from 'eslint-config-next'

export default [
  js.configs.recommended,
  ...eslintConfigNext.configs.coreWebVitals,
  {
    plugins: {
      prettier: prettier,
    },
    rules: {
      'prettier/prettier': 'error',
    },
  },
]