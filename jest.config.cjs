/** @type {import('jest').Config} */
module.exports = {
  // jsdom gives us a browser-like environment: localStorage, document, etc.
  testEnvironment: 'jest-environment-jsdom',

  // ts-jest preset wires up the TypeScript transformer automatically.
  preset: 'ts-jest',

  // Pinia 3 ships as ESM-only. By default Jest skips transforming node_modules,
  // which breaks ESM imports at runtime. The negative lookahead below tells
  // Jest: "skip transform for everything in node_modules EXCEPT pinia".
  transformIgnorePatterns: ['/node_modules/(?!(pinia)/)'],

  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        // Override to CommonJS so Jest can require() compiled output without
        // the --experimental-vm-modules flag. ts-jest handles the downcompile.
        tsconfig: {
          module: 'CommonJS',
          moduleResolution: 'Node',
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
          lib: ['ES2022', 'DOM'],
          target: 'ES2022',
        },
        // Disable ts-jest's inline diagnostics — type-checking is handled by
        // vue-tsc in the `type-check` script, so we keep test runs fast.
        diagnostics: false,
      },
    ],
  },

  // Runs before every test file — patches crypto.randomUUID in the jsdom env.
  setupFiles: ['./jest.setup.cjs'],

  testMatch: ['**/src/__tests__/**/*.spec.ts'],
}
