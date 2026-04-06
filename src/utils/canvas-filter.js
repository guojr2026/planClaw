/**
 * Canvas 滤镜处理工具
 * 实现复古、怀旧风格的图片处理效果
 */

/**
 * 滤镜预设配置
 */
export const FILTER_PRESETS = {
  'retro-warm': {
    name: '暖黄复古',
    sepia: 0.3,
    saturation: 0.8,
    hueRotate: 10,
    brightness: 1.05,
    contrast: 1.0
  },
  'retro-fade': {
    name: '褪色怀旧',
    sepia: 0.4,
    saturation: 0.6,
    hueRotate: 0,
    brightness: 1.1,
    contrast: 0.95
  },
  'retro-film': {
    name: '胶片质感',
    sepia: 0.2,
    saturation: 0.9,
    hueRotate: 5,
    brightness: 0.95,
    contrast: 1.1
  },
  'retro-cool': {
    name: '冷调复古',
    sepia: 0.15,
    saturation: 0.7,
    hueRotate: -15,
    brightness: 1.0,
    contrast: 1.05
  },
  'retro-vivid': {
    name: '鲜艳复古',
    sepia: 0.25,
    saturation: 1.2,
    hueRotate: 8,
    brightness: 1.0,
    contrast: 1.15
  }
}

/**
 * 应用滤镜到 Canvas
 * @param {CanvasContext} ctx - Canvas 2D 上下文
 * @param {ImageData} imageData - 原始图像数据
 * @param {string} filterName - 滤镜名称
 * @returns {ImageData} 处理后的图像数据
 */
export function applyFilter(ctx, imageData, filterName = 'retro-warm') {
  const filter = FILTER_PRESETS[filterName] || FILTER_PRESETS['retro-warm']
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i]
    let g = data[i + 1]
    let b = data[i + 2]

    // 1. 应用棕褐色效果 (Sepia)
    if (filter.sepia > 0) {
      const tr = 0.393 * r + 0.769 * g + 0.189 * b
      const tg = 0.349 * r + 0.686 * g + 0.168 * b
      const tb = 0.272 * r + 0.534 * g + 0.131 * b

      r = r + (tr - r) * filter.sepia
      g = g + (tg - g) * filter.sepia
      b = b + (tb - b) * filter.sepia
    }

    // 2. 调整饱和度
    if (filter.saturation !== 1) {
      const gray = 0.2989 * r + 0.5907 * g + 0.114 * b
      r = gray + (r - gray) * filter.saturation
      g = gray + (g - gray) * filter.saturation
      b = gray + (b - gray) * filter.saturation
    }

    // 3. 色相旋转 (简化版)
    if (filter.hueRotate !== 0) {
      const angle = (filter.hueRotate * Math.PI) / 180
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)

      const nr = r * (0.213 + cos * 0.787 - sin * 0.213) +
                 g * (0.715 - cos * 0.715 - sin * 0.715) +
                 b * (0.072 - cos * 0.072 + sin * 0.928)
      const ng = r * (0.213 - cos * 0.213 + sin * 0.143) +
                 g * (0.715 + cos * 0.285 + sin * 0.140) +
                 b * (0.072 - cos * 0.072 - sin * 0.283)
      const nb = r * (0.213 - cos * 0.213 - sin * 0.787) +
                 g * (0.715 - cos * 0.715 + sin * 0.715) +
                 b * (0.072 + cos * 0.928 + sin * 0.072)

      r = nr
      g = ng
      b = nb
    }

    // 4. 调整亮度
    if (filter.brightness !== 1) {
      r *= filter.brightness
      g *= filter.brightness
      b *= filter.brightness
    }

    // 5. 调整对比度
    if (filter.contrast !== 1) {
      const factor = (259 * (filter.contrast * 255 + 255)) / (255 * (259 - filter.contrast * 255))
      r = factor * (r - 128) + 128
      g = factor * (g - 128) + 128
      b = factor * (b - 128) + 128
    }

    // 限制值范围
    data[i] = Math.max(0, Math.min(255, r))
    data[i + 1] = Math.max(0, Math.min(255, g))
    data[i + 2] = Math.max(0, Math.min(255, b))
  }

  return imageData
}

/**
 * 添加胶片噪点效果
 * @param {ImageData} imageData - 图像数据
 * @param {number} intensity - 噪点强度 (0-1)
 * @returns {ImageData}
 */
export function addNoise(imageData, intensity = 0.1) {
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 255 * intensity
    data[i] += noise
    data[i + 1] += noise
    data[i + 2] += noise
  }

  return imageData
}

/**
 * 添加暗角效果
 * @param {number} width - 图像宽度
 * @param {number} height - 图像高度
 * @param {ImageData} imageData - 图像数据
 * @param {number} intensity - 暗角强度 (0-1)
 * @returns {ImageData}
 */
export function addVignette(width, height, imageData, intensity = 0.3) {
  const data = imageData.data
  const centerX = width / 2
  const centerY = height / 2
  const maxDist = Math.sqrt(centerX * centerX + centerY * centerY)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2)
      const factor = 1 - (dist / maxDist) * intensity

      data[i] *= factor
      data[i + 1] *= factor
      data[i + 2] *= factor
    }
  }

  return imageData
}

/**
 * 绘制贴纸到 Canvas
 * @param {CanvasContext} ctx - Canvas 上下文
 * @param {string} stickerPath - 贴纸图片路径
 * @param {Object} options - 贴纸配置
 */
export function drawSticker(ctx, stickerPath, options = {}) {
  const {
    x = 0,
    y = 0,
    width = 100,
    height = 100,
    rotation = 0,
    opacity = 1
  } = options

  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      ctx.save()
      ctx.globalAlpha = opacity
      ctx.translate(x + width / 2, y + height / 2)
      ctx.rotate((rotation * Math.PI) / 180)
      ctx.drawImage(img, -width / 2, -height / 2, width, height)
      ctx.restore()
      resolve()
    }
    img.onerror = reject
    img.src = stickerPath
  })
}

/**
 * 导出 Canvas 为图片
 * @param {HTMLCanvasElement} canvas - Canvas 元素
 * @param {string} fileType - 文件类型
 * @param {number} quality - 图片质量
 * @returns {Promise<string>} 图片临时路径
 */
export function exportCanvasToImage(canvas, fileType = 'png', quality = 1) {
  return new Promise((resolve, reject) => {
    try {
      const dataUrl = canvas.toDataURL(`image/${fileType}`, quality)
      // 小程序环境下需要转换为临时文件路径
      const filePath = `${wx.env.USER_DATA_PATH}/xiufen_${Date.now()}.${fileType}`

      const buffer = uni.base64ToArrayBuffer(dataUrl.split(',')[1])

      uni.getFileSystemManager().writeFile({
        filePath,
        data: buffer,
        encoding: 'binary',
        success: () => resolve(filePath),
        fail: reject
      })
    } catch (e) {
      reject(e)
    }
  })
}

/**
 * 保存图片到相册
 * @param {string} filePath - 图片路径
 * @returns {Promise}
 */
export function saveToAlbum(filePath) {
  return new Promise((resolve, reject) => {
    uni.saveImageToPhotosAlbum({
      filePath,
      success: resolve,
      fail: reject
    })
  })
}

export default {
  FILTER_PRESETS,
  applyFilter,
  addNoise,
  addVignette,
  drawSticker,
  exportCanvasToImage,
  saveToAlbum
}
