/**
 * 主题样式工具测试
 */
const { THEMES, getCurrentTheme, applyTheme } = require('../../src/utils/theme.js')

describe('Theme Utils', () => {
  beforeEach(() => {
    uni.setStorageSync.mockClear()
    uni.getStorageSync.mockClear()
  })

  describe('THEMES', () => {
    it('should have default theme', () => {
      expect(THEMES).toHaveProperty('default')
    })

    it('should have green theme', () => {
      expect(THEMES).toHaveProperty('green')
    })

    it('default theme should have required colors', () => {
      const defaultTheme = THEMES.default
      expect(defaultTheme).toHaveProperty('name')
      expect(defaultTheme).toHaveProperty('primary')
      expect(defaultTheme).toHaveProperty('secondary')
      expect(defaultTheme).toHaveProperty('accent')
      expect(defaultTheme).toHaveProperty('bg')
      expect(defaultTheme).toHaveProperty('text')
    })

    it('green theme should have required colors', () => {
      const greenTheme = THEMES.green
      expect(greenTheme).toHaveProperty('name')
      expect(greenTheme).toHaveProperty('primary')
      expect(greenTheme).toHaveProperty('secondary')
    })
  })

  describe('getCurrentTheme', () => {
    it('should return default theme', () => {
      const theme = getCurrentTheme()
      expect(theme).toBe(THEMES.default)
    })
  })

  describe('applyTheme', () => {
    it('should apply theme to page', () => {
      const colors = applyTheme('green')
      expect(colors).toBeDefined()
      expect(colors.primary).toBe(THEMES.green.primary)
    })

    it('should apply default theme for unknown theme', () => {
      const colors = applyTheme('unknown')
      expect(colors.primary).toBe(THEMES.default.primary)
    })

    it('should apply default theme when no parameter', () => {
      const colors = applyTheme()
      expect(colors.primary).toBe(THEMES.default.primary)
    })
  })
})
