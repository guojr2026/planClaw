/**
 * 主题样式工具
 */

// 主题配置
export const THEMES = {
  default: {
    name: '复古暖黄',
    primary: '#D4A574',
    secondary: '#7BA087',
    accent: '#C44536',
    bg: '#F5E6D3',
    text: '#4A4A4A'
  },
  green: {
    name: '怀旧绿',
    primary: '#7BA087',
    secondary: '#D4A574',
    accent: '#5D7D68',
    bg: '#E8F0EA',
    text: '#3D5A47'
  },
  red: {
    name: '砖红复古',
    primary: '#C44536',
    secondary: '#D4A574',
    accent: '#8B2E23',
    bg: '#F5E6E4',
    text: '#4A3A3A'
  }
}

/**
 * 获取当前主题
 */
export function getCurrentTheme() {
  return THEMES.default
}

/**
 * 应用主题到页面
 */
export function applyTheme(theme) {
  // 小程序环境下通过 CSS 变量或直接设置样式
  const colors = THEMES[theme] || THEMES.default
  return colors
}

export default {
  THEMES,
  getCurrentTheme,
  applyTheme
}
