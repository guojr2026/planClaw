const { defineConfig } = require('vite')
const uni = require('@dcloudio/vite-plugin-uni').default

module.exports = defineConfig({
  plugins: [uni({
    vueOptions: {
      script: {
        babelParserPlugins: ['typescript']
      }
    }
  })],
  css: {
    preprocessorOptions: {
      scss: {
        // 静默弃用警告
        silenceDeprecations: ['legacy-js-api', 'import'],
        // 使用新的 API
        api: 'modern-compiler'
      }
    }
  }
})
