import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    ...nextVitals,
    ...nextTypescript,
    prettierRecommended,
    {
        rules: {
            '@typescript-eslint/no-unused-vars': 'warn',
            'prettier/prettier': 'error',
        },
    },
    globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', 'public/**', 'src/components/ui/**']),
])
