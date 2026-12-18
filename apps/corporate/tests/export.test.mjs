import test from 'node:test';
import { inspectExport } from '../scripts/check-export.mjs';

test('export corporate : routes, liens, illustrations, métadonnées et confidentialité locale', inspectExport);
