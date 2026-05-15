import { defineWorkspace } from 'vitest/config';

export default defineWorkspace([
  'packages/*',
  'apps/web',
  {
    test: {
      name: 'services-unit',
      include: ['services/**/*.spec.ts', 'services/**/*.test.ts'],
      environment: 'node',
      globals: true,
    }
  },
  {
    test: {
      name: 'e2e',
      include: ['tests/e2e/**/*.test.ts'],
      environment: 'node',
      globals: true,
    }
  }
]);
