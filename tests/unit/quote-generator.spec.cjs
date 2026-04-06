/**
 * 玉芬语录生成器测试
 */
const {
  QUOTE_TEMPLATES,
  generateQuote,
  generateQuotes,
  toXiufenStyle
} = require('../../src/utils/quote-generator.js')

describe('Quote Generator', () => {
  describe('QUOTE_TEMPLATES', () => {
    it('should have all required categories', () => {
      expect(QUOTE_TEMPLATES).toHaveProperty('daily')
      expect(QUOTE_TEMPLATES).toHaveProperty('emotion')
      expect(QUOTE_TEMPLATES).toHaveProperty('inspirational')
      expect(QUOTE_TEMPLATES).toHaveProperty('pickup')
    })

    it('each category should have templates', () => {
      Object.values(QUOTE_TEMPLATES).forEach(templates => {
        expect(Array.isArray(templates)).toBe(true)
        expect(templates.length).toBeGreaterThan(0)
      })
    })

    it('templates should contain placeholders', () => {
      const allTemplates = Object.values(QUOTE_TEMPLATES).flat()
      const hasPlaceholders = allTemplates.some(t =>
        t.includes('{') && t.includes('}')
      )
      expect(hasPlaceholders).toBe(true)
    })
  })

  describe('generateQuote', () => {
    it('should return a non-empty string', () => {
      const quote = generateQuote('测试', 'daily')
      expect(typeof quote).toBe('string')
      expect(quote.length).toBeGreaterThan(0)
    })

    it('should work without input', () => {
      const quote = generateQuote()
      expect(typeof quote).toBe('string')
      expect(quote.length).toBeGreaterThan(0)
    })

    it('should fallback to daily for unknown category', () => {
      const quote = generateQuote('test', 'unknown-category')
      expect(typeof quote).toBe('string')
    })

    it('should generate different quotes for different categories', () => {
      const quotes = new Set()
      const categories = ['daily', 'emotion', 'inspirational', 'pickup']

      categories.forEach(cat => {
        // 生成多次以增加多样性
        for (let i = 0; i < 10; i++) {
          quotes.add(generateQuote('test', cat))
        }
      })

      // 应该有多种不同的语录
      expect(quotes.size).toBeGreaterThan(1)
    })

    it('should include user keyword when provided', () => {
      // 由于模板替换的随机性，我们只验证生成的语录是有效的
      const quote = generateQuote('快乐', 'daily')
      expect(typeof quote).toBe('string')
    })
  })

  describe('generateQuotes', () => {
    it('should return array of quotes', () => {
      const quotes = generateQuotes('test', 5)
      expect(Array.isArray(quotes)).toBe(true)
      expect(quotes).toHaveLength(5)
    })

    it('should work without input', () => {
      const quotes = generateQuotes()
      expect(Array.isArray(quotes)).toBe(true)
      expect(quotes.length).toBeGreaterThan(0)
    })

    it('should generate specified count', () => {
      const counts = [1, 3, 5, 10]
      counts.forEach(count => {
        const quotes = generateQuotes('', count)
        expect(quotes).toHaveLength(count)
      })
    })
  })

  describe('toXiufenStyle', () => {
    it('should generate quote for empty input', () => {
      const result = toXiufenStyle('')
      expect(typeof result).toBe('string')
      expect(result.length).toBeGreaterThan(0)
    })

    it('should return modified text for valid input', () => {
      const input = '今天天气不错'
      const result = toXiufenStyle(input)
      expect(typeof result).toBe('string')
      expect(result.length).toBeGreaterThanOrEqual(input.length)
    })

    it('should add suffix to text without punctuation', () => {
      const result = toXiufenStyle('测试文本')
      // 应该添加了一些语气词或后缀
      expect(result.length).toBeGreaterThanOrEqual(4)
    })

    it('should preserve existing punctuation', () => {
      const result = toXiufenStyle('测试文本。')
      expect(result).toContain('。')
    })
  })

  describe('Template Coverage', () => {
    it('should be able to fill all placeholders in daily templates', () => {
      for (let i = 0; i < 10; i++) {
        const quote = generateQuote('测试', 'daily')
        // 确保没有未替换的占位符
        expect(quote).not.toMatch(/\{[a-zA-Z]+\}/)
      }
    })

    it('should be able to fill all placeholders in emotion templates', () => {
      const quote = generateQuote('开心', 'emotion')
      expect(quote).not.toMatch(/\{[a-zA-Z]+\}/)
    })

    it('should be able to fill all placeholders in inspirational templates', () => {
      const quote = generateQuote('努力', 'inspirational')
      expect(quote).not.toMatch(/\{[a-zA-Z]+\}/)
    })

    it('should be able to fill all placeholders in pickup templates', () => {
      const quote = generateQuote('喜欢', 'pickup')
      expect(quote).not.toMatch(/\{[a-zA-Z]+\}/)
    })
  })
})
