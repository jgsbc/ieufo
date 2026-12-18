import { defineConfig, globalIgnores } from 'eslint/config';
import core from 'eslint-config-next/core-web-vitals';
import types from 'eslint-config-next/typescript';

export default defineConfig([...core, ...types, globalIgnores(['.next/**', 'out/**', 'next-env.d.ts'])]);
