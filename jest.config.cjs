module.exports = {
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['js', 'cjs', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.(js|cjs)$': 'babel-jest'
  },

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^uni-app$': '<rootDir>/tests/__mocks__/uni-app.cjs'
  },
  testMatch: [
    '**/tests/**/*.spec.cjs',
    '**/tests/**/*.test.cjs'
  ],
  collectCoverageFrom: [
    'src/utils/storage.js',
    'src/utils/canvas-filter.js',
    'src/utils/quote-generator.js',
    'src/utils/theme.js',
    '!**/node_modules/**'
  ],
  coverageThreshold: {
    global: {
      branches: 60,
      functions: 75,
      lines: 80,
      statements: 80
    }
  },
  setupFilesAfterEnv: ['<rootDir>/tests/setup.cjs'],
  transformIgnorePatterns: [
    'node_modules/(?!(@vue/test-utils|@vue/compiler-dom|@vue/server-renderer|vue-demi)/)'
  ]
}
