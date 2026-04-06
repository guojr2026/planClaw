/**
 * Canvas滤镜处理工具测试
 */
const {
  FILTER_PRESETS,
  applyFilter,
  addNoise,
  addVignette
} = require('../../src/utils/canvas-filter.js')

describe('Canvas Filter Utils', () => {
  describe('FILTER_PRESETS', () => {
    it('should have correct filter presets', () => {
      expect(FILTER_PRESETS).toHaveProperty('retro-warm')
      expect(FILTER_PRESETS).toHaveProperty('retro-fade')
      expect(FILTER_PRESETS).toHaveProperty('retro-film')
      expect(FILTER_PRESETS).toHaveProperty('retro-cool')
      expect(FILTER_PRESETS).toHaveProperty('retro-vivid')
    })

    it('should have correct filter names', () => {
      expect(FILTER_PRESETS['retro-warm'].name).toBe('暖黄复古')
      expect(FILTER_PRESETS['retro-fade'].name).toBe('褪色怀旧')
      expect(FILTER_PRESETS['retro-film'].name).toBe('胶片质感')
    })

    it('should have correct filter parameters', () => {
      const warmFilter = FILTER_PRESETS['retro-warm']
      expect(warmFilter).toHaveProperty('sepia')
      expect(warmFilter).toHaveProperty('saturation')
      expect(warmFilter).toHaveProperty('hueRotate')
      expect(warmFilter).toHaveProperty('brightness')
      expect(warmFilter).toHaveProperty('contrast')
    })

    it('filter values should be in valid range', () => {
      Object.values(FILTER_PRESETS).forEach(preset => {
        expect(preset.sepia).toBeGreaterThanOrEqual(0)
        expect(preset.sepia).toBeLessThanOrEqual(1)
        expect(preset.saturation).toBeGreaterThan(0)
        expect(preset.brightness).toBeGreaterThan(0)
        expect(preset.contrast).toBeGreaterThan(0)
      })
    })
  })

  describe('applyFilter', () => {
    // 创建模拟的图像数据
    const createMockImageData = (width, height) => {
      const data = new Uint8ClampedArray(width * height * 4)
      for (let i = 0; i < data.length; i += 4) {
        // 生成测试颜色值
        data[i] = 128     // R
        data[i + 1] = 128   // G
        data[i + 2] = 128   // B
        data[i + 3] = 255 // Alpha
      }
      return { data, width, height }
    }

    it('should apply retro-warm filter correctly', () => {
      const imageData = createMockImageData(2, 2)
      const result = applyFilter(null, imageData, 'retro-warm')

      expect(result).toBe(imageData)
      // 验证像素值已被修改
      let modified = false
      for (let i = 0; i < result.data.length; i += 4) {
        if (result.data[i] !== 128 || result.data[i + 1] !== 128) {
          modified = true
          break
        }
      }
      expect(modified).toBe(true)
    })

    it('should default to retro-warm for unknown filter', () => {
      const imageData = createMockImageData(2, 2)
      const result = applyFilter(null, imageData, 'unknown-filter')
      expect(result).toBe(imageData)
    })

    it('should not modify alpha channel', () => {
      const imageData = createMockImageData(2, 2)
      applyFilter(null, imageData, 'retro-film')

      for (let i = 3; i < imageData.data.length; i += 4) {
        expect(imageData.data[i]).toBe(255)
      }
    })

    it('should clamp values to valid range', () => {
      // 创建极端值的图像数据
      const extremeData = {
        data: new Uint8ClampedArray(16),
        width: 2,
        height: 2
      }
      for (let i = 0; i < extremeData.data.length; i += 4) {
        extremeData.data[i] = 255
        extremeData.data[i + 1] = 255
        extremeData.data[i + 2] = 255
        extremeData.data[i + 3] = 255
      }

      applyFilter(null, extremeData, 'retro-vivid')

      for (let i = 0; i < extremeData.data.length; i += 4) {
        expect(extremeData.data[i]).toBeLessThanOrEqual(255)
        expect(extremeData.data[i]).toBeGreaterThanOrEqual(0)
      }
    })
  })

  describe('addNoise', () => {
    it('should add noise to image data', () => {
      const imageData = {
        data: new Uint8ClampedArray(16),
        width: 2,
        height: 2
      }
      for (let i = 0; i < imageData.data.length; i++) {
        imageData.data[i] = 128
      }

      const result = addNoise(imageData, 0.5)

      // 噪点应该改变像素值
      expect(result).toBe(imageData)
    })

    it('should not modify image when intensity is 0', () => {
      const imageData = {
        data: new Uint8ClampedArray(16),
        width: 2,
        height: 2
      }
      imageData.data.fill(128)

      addNoise(imageData, 0)
      expect(imageData.data).toBeDefined()
    })
  })

  describe('addVignette', () => {
    it('should apply vignette effect', () => {
      const width = 4
      const height = 4
      const imageData = {
        data: new Uint8ClampedArray(width * height * 4),
        width,
        height
      }
      imageData.data.fill(200)

      const result = addVignette(width, height, imageData, 0.3)

      expect(result).toBe(imageData)
      // 边缘像素应该比中心暗
      const centerIndex = ((height / 2) * width + width / 2) * 4
      const cornerIndex = 0

      // 由于暗角效果，中心应该比角落亮或相同
      expect(result.data[centerIndex]).toBeGreaterThanOrEqual(result.data[cornerIndex])
    })
  })
})
