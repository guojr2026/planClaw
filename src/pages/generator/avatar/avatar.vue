<template>
  <view class="page-container">
    <!-- 图片编辑区域 -->
    <view class="editor-area">
      <canvas
        canvas-id="avatarCanvas"
        class="avatar-canvas"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
      ></canvas>

      <!-- 贴纸叠加层 -->
      <view
        v-for="(sticker, index) in stickers"
        :key="index"
        class="sticker-item"
        :style="{
          left: sticker.x + 'px',
          top: sticker.y + 'px',
          transform: `scale(${sticker.scale}) rotate(${sticker.rotation}deg)`
        }"
        @touchstart="onStickerTouchStart($event, index)"
        @touchmove="onStickerTouchMove($event, index)"
        @touchend="onStickerTouchEnd"
      >
        <image :src="sticker.path" class="sticker-image" mode="aspectFit" />
      </view>

      <!-- 空状态 -->
      <view v-if="!originalImage" class="empty-state" @click="chooseImage">
        <text class="empty-icon">📷</text>
        <text class="empty-text">点击上传照片</text>
        <text class="empty-hint">开始定制你的玉芬形象</text>
      </view>
    </view>

    <!-- 滤镜选择 -->
    <view class="filter-section">
      <text class="section-title">选择滤镜</text>
      <scroll-view scroll-x class="filter-list">
        <view
          v-for="(filter, key) in filterPresets"
          :key="key"
          :class="['filter-item', { active: currentFilter === key }]"
          @click="applyFilter(key)"
        >
          <view class="filter-preview" :style="{ filter: getFilterStyle(key) }"></view>
          <text class="filter-name">{{ filter.name }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 贴纸选择 -->
    <view class="sticker-section">
      <text class="section-title">添加装饰</text>
      <scroll-view scroll-x class="sticker-list">
        <view
          v-for="(sticker, index) in availableStickers"
          :key="index"
          class="sticker-btn"
          @click="addSticker(sticker)"
        >
          <image :src="sticker.path" class="sticker-icon" mode="aspectFit" />
        </view>
      </scroll-view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-bar">
      <button class="action-btn" @click="chooseImage">
        <text class="btn-icon">📷</text>
        <text>选择照片</text>
      </button>
      <button class="action-btn" @click="clearStickers">
        <text class="btn-icon">🗑️</text>
        <text>清除贴纸</text>
      </button>
      <button class="action-btn primary" @click="saveImage">
        <text class="btn-icon">💾</text>
        <text>保存作品</text>
      </button>
    </view>
  </view>
</template>

<script>
import { FILTER_PRESETS, applyFilter, addNoise, addVignette } from '@/utils/canvas-filter.js'
import { workStorage } from '@/utils/storage.js'

export default {
  data() {
    return {
      canvasWidth: 300,
      canvasHeight: 300,
      originalImage: '',
      currentFilter: 'retro-warm',
      filterPresets: FILTER_PRESETS,
      stickers: [],
      currentStickerIndex: -1,
      touchStartPos: { x: 0, y: 0 },
      availableStickers: [
        { id: 1, path: '/static/images/stickers/glasses1.png', name: '复古墨镜' },
        { id: 2, path: '/static/images/stickers/hat1.png', name: '草帽' },
        { id: 3, path: '/static/images/stickers/flower1.png', name: '大红花' },
        { id: 4, path: '/static/images/stickers/hair1.png', name: '复古发型' },
        { id: 5, path: '/static/images/stickers/shirt1.png', name: '花衬衫' }
      ],
      ctx: null
    }
  },
  onLoad() {
    this.initCanvas()
  },
  methods: {
    initCanvas() {
      // 获取屏幕宽度适配
      const systemInfo = uni.getSystemInfoSync()
      this.canvasWidth = systemInfo.windowWidth - 48
      this.canvasHeight = this.canvasWidth

      this.$nextTick(() => {
        this.ctx = uni.createCanvasContext('avatarCanvas', this)
      })
    },

    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.originalImage = res.tempFilePaths[0]
          this.drawImage()
        }
      })
    },

    drawImage() {
      if (!this.originalImage || !this.ctx) return

      const ctx = this.ctx
      ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight)

      // 绘制原图
      ctx.drawImage(this.originalImage, 0, 0, this.canvasWidth, this.canvasHeight)

      // 应用滤镜效果（使用 CSS filter 模拟）
      ctx.draw()
    },

    getFilterStyle(filterKey) {
      const filter = FILTER_PRESETS[filterKey]
      if (!filter) return ''

      return `sepia(${filter.sepia * 100}%) saturate(${filter.saturation * 100}%) hue-rotate(${filter.hueRotate}deg) brightness(${filter.brightness}) contrast(${filter.contrast})`
    },

    applyFilter(filterKey) {
      this.currentFilter = filterKey
      // 小程序中通过 CSS filter 实现
    },

    addSticker(sticker) {
      this.stickers.push({
        ...sticker,
        x: this.canvasWidth / 2 - 40,
        y: this.canvasHeight / 2 - 40,
        scale: 1,
        rotation: 0
      })
    },

    onStickerTouchStart(e, index) {
      this.currentStickerIndex = index
      const touch = e.touches[0]
      this.touchStartPos = {
        x: touch.clientX - this.stickers[index].x,
        y: touch.clientY - this.stickers[index].y
      }
    },

    onStickerTouchMove(e, index) {
      if (this.currentStickerIndex !== index) return

      const touch = e.touches[0]
      this.stickers[index].x = touch.clientX - this.touchStartPos.x
      this.stickers[index].y = touch.clientY - this.touchStartPos.y
    },

    onStickerTouchEnd() {
      this.currentStickerIndex = -1
    },

    clearStickers() {
      this.stickers = []
    },

    async saveImage() {
      if (!this.originalImage) {
        uni.showToast({ title: '请先选择照片', icon: 'none' })
        return
      }

      uni.showLoading({ title: '生成中...' })

      try {
        // 保存作品记录
        workStorage.save({
          type: 'avatar',
          filter: this.currentFilter,
          stickers: this.stickers,
          imagePath: this.originalImage
        })

        uni.hideLoading()
        uni.showToast({ title: '保存成功！', icon: 'success' })
      } catch (e) {
        uni.hideLoading()
        uni.showToast({ title: '保存失败', icon: 'none' })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
  padding-bottom: 200rpx;
}

.editor-area {
  margin: $spacing-md;
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  position: relative;
  overflow: hidden;
  box-shadow: $shadow-base;
}

.avatar-canvas {
  display: block;
  margin: 0 auto;
}

.empty-state {
  width: 100%;
  height: 600rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: $color-bg-light;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: $spacing-sm;
}

.empty-text {
  font-size: $font-size-md;
  color: $color-text;
  font-weight: bold;
}

.empty-hint {
  font-size: $font-size-sm;
  color: $color-text-muted;
  margin-top: $spacing-xs;
}

.sticker-item {
  position: absolute;
  width: 80px;
  height: 80px;
  touch-action: none;
}

.sticker-image {
  width: 100%;
  height: 100%;
}

.filter-section,
.sticker-section {
  padding: $spacing-md;
}

.section-title {
  font-size: $font-size-base;
  font-weight: bold;
  color: $color-text;
  margin-bottom: $spacing-sm;
  display: block;
}

.filter-list,
.sticker-list {
  white-space: nowrap;
}

.filter-item {
  display: inline-block;
  margin-right: $spacing-sm;
  text-align: center;
}

.filter-preview {
  width: 120rpx;
  height: 120rpx;
  border-radius: $radius-base;
  background: linear-gradient(135deg, $color-primary 0%, $color-secondary 100%);
  border: 4rpx solid transparent;
  transition: all $transition-base;

  &.active {
    border-color: $color-accent;
    transform: scale(1.05);
  }
}

.filter-name {
  font-size: $font-size-xs;
  color: $color-text;
  margin-top: $spacing-xs;
  display: block;
}

.sticker-btn {
  display: inline-block;
  width: 100rpx;
  height: 100rpx;
  margin-right: $spacing-sm;
  background-color: $color-bg-card;
  border-radius: $radius-base;
  border: 2rpx solid $color-border-light;
  padding: $spacing-xs;
  box-shadow: $shadow-sm;
}

.sticker-icon {
  width: 100%;
  height: 100%;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: $color-bg-card;
  padding: $spacing-md;
  display: flex;
  gap: $spacing-sm;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.1);
  safe-area-inset-bottom: env(safe-area-inset-bottom);
}

.action-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-sm;
  background-color: $color-bg-light;
  border: none;
  border-radius: $radius-base;
  font-size: $font-size-sm;
  color: $color-text;

  &.primary {
    background-color: $color-accent;
    color: $color-text-white;
  }
}

.btn-icon {
  font-size: 32rpx;
  margin-bottom: 4rpx;
}
</style>
