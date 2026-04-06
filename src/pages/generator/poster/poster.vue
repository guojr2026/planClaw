<template>
  <view class="page-container">
    <!-- 海报预览 -->
    <view class="poster-preview">
      <canvas
        canvas-id="posterCanvas"
        class="poster-canvas"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
      ></canvas>

      <!-- 模板预览层 -->
      <view v-if="!selectedImage" class="template-preview" @click="chooseImage">
        <view class="template-frame">
          <text class="template-icon">🖼️</text>
          <text class="template-text">点击添加照片</text>
        </view>
      </view>
    </view>

    <!-- 模板选择 -->
    <view class="template-section">
      <text class="section-title">选择模板</text>
      <scroll-view scroll-x class="template-list">
        <view
          v-for="(template, index) in templates"
          :key="index"
          :class="['template-item', { active: currentTemplate === index }]"
          @click="selectTemplate(index)"
        >
          <image :src="template.thumb" class="template-thumb" mode="aspectFill" />
          <text class="template-name">{{ template.name }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 文案输入 -->
    <view class="text-section">
      <text class="section-title">添加文案</text>
      <input
        v-model="titleText"
        class="text-input"
        placeholder="主标题（如：1988年）"
        maxlength="20"
      />
      <input
        v-model="subText"
        class="text-input"
        placeholder="副标题（如：那年夏天）"
        maxlength="30"
      />
      <textarea
        v-model="contentText"
        class="textarea-input"
        placeholder="想说的话..."
        maxlength="100"
      />
    </view>

    <!-- 装饰元素 -->
    <view class="decor-section">
      <text class="section-title">添加装饰</text>
      <scroll-view scroll-x class="decor-list">
        <view
          v-for="(decor, index) in decorations"
          :key="index"
          :class="['decor-item', { active: selectedDecorations.includes(index) }]"
          @click="toggleDecoration(index)"
        >
          <text class="decor-icon">{{ decor.icon }}</text>
          <text class="decor-name">{{ decor.name }}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-bar">
      <button class="action-btn" @click="chooseImage">
        <text class="btn-icon">📷</text>
        <text>选择照片</text>
      </button>
      <button class="action-btn primary" @click="generatePoster">
        <text class="btn-icon">✨</text>
        <text>生成海报</text>
      </button>
    </view>
  </view>
</template>

<script>
import { workStorage } from '@/utils/storage.js'

export default {
  data() {
    return {
      canvasWidth: 300,
      canvasHeight: 450,
      selectedImage: '',
      currentTemplate: 0,
      titleText: '',
      subText: '',
      contentText: '',
      selectedDecorations: [],
      ctx: null,
      templates: [
        { id: 1, name: '老电视', thumb: '/static/images/templates/tv-thumb.png', bg: '/static/images/templates/tv-bg.png' },
        { id: 2, name: '挂历风', thumb: '/static/images/templates/calendar-thumb.png', bg: '/static/images/templates/calendar-bg.png' },
        { id: 3, name: '磁带卡', thumb: '/static/images/templates/tape-thumb.png', bg: '/static/images/templates/tape-bg.png' },
        { id: 4, name: '邮票框', thumb: '/static/images/templates/stamp-thumb.png', bg: '/static/images/templates/stamp-bg.png' },
        { id: 5, name: '报纸风', thumb: '/static/images/templates/news-thumb.png', bg: '/static/images/templates/news-bg.png' }
      ],
      decorations: [
        { icon: '⭐', name: '星星' },
        { icon: '🌸', name: '花朵' },
        { icon: '🎵', name: '音符' },
        { icon: '✨', name: '闪光' },
        { icon: '💫', name: '光晕' }
      ]
    }
  },
  onLoad() {
    this.initCanvas()
  },
  methods: {
    initCanvas() {
      const systemInfo = uni.getSystemInfoSync()
      this.canvasWidth = systemInfo.windowWidth - 48
      this.canvasHeight = this.canvasWidth * 1.5

      this.$nextTick(() => {
        this.ctx = uni.createCanvasContext('posterCanvas', this)
        this.drawTemplate()
      })
    },

    drawTemplate() {
      if (!this.ctx) return

      const ctx = this.ctx
      const template = this.templates[this.currentTemplate]

      // 绘制背景
      ctx.fillStyle = '#F5E6D3'
      ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight)

      // 如果有选中的图片，绘制图片
      if (this.selectedImage) {
        const imgSize = this.canvasWidth * 0.8
        const imgX = (this.canvasWidth - imgSize) / 2
        const imgY = 40

        ctx.drawImage(this.selectedImage, imgX, imgY, imgSize, imgSize)
      }

      // 绘制标题
      if (this.titleText) {
        ctx.fillStyle = '#4A4A4A'
        ctx.font = 'bold 24px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(this.titleText, this.canvasWidth / 2, this.canvasHeight - 100)
      }

      // 绘制副标题
      if (this.subText) {
        ctx.fillStyle = '#7A7A7A'
        ctx.font = '16px sans-serif'
        ctx.fillText(this.subText, this.canvasWidth / 2, this.canvasHeight - 70)
      }

      ctx.draw()
    },

    chooseImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.selectedImage = res.tempFilePaths[0]
          this.drawTemplate()
        }
      })
    },

    selectTemplate(index) {
      this.currentTemplate = index
      this.drawTemplate()
    },

    toggleDecoration(index) {
      const idx = this.selectedDecorations.indexOf(index)
      if (idx > -1) {
        this.selectedDecorations.splice(idx, 1)
      } else {
        this.selectedDecorations.push(index)
      }
      this.drawTemplate()
    },

    generatePoster() {
      if (!this.selectedImage) {
        uni.showToast({ title: '请先选择照片', icon: 'none' })
        return
      }

      uni.showLoading({ title: '生成中...' })

      // 保存作品
      workStorage.save({
        type: 'poster',
        template: this.currentTemplate,
        title: this.titleText,
        subtitle: this.subText,
        content: this.contentText,
        decorations: this.selectedDecorations,
        imagePath: this.selectedImage
      })

      setTimeout(() => {
        uni.hideLoading()
        uni.showToast({ title: '生成成功！', icon: 'success' })
      }, 1000)
    }
  },

  watch: {
    titleText() {
      this.drawTemplate()
    },
    subText() {
      this.drawTemplate()
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
  padding-bottom: 160rpx;
}

.poster-preview {
  margin: $spacing-md;
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  overflow: hidden;
  box-shadow: $shadow-retro;
  position: relative;
}

.poster-canvas {
  display: block;
  margin: 0 auto;
}

.template-preview {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: $color-bg-light;
}

.template-frame {
  text-align: center;
  padding: $spacing-xl;
  border: 4rpx dashed $color-border;
  border-radius: $radius-lg;
}

.template-icon {
  font-size: 64rpx;
  display: block;
}

.template-text {
  font-size: $font-size-base;
  color: $color-text-muted;
  margin-top: $spacing-sm;
  display: block;
}

.template-section,
.text-section,
.decor-section {
  padding: $spacing-md;
}

.section-title {
  font-size: $font-size-base;
  font-weight: bold;
  color: $color-text;
  margin-bottom: $spacing-sm;
  display: block;
}

.template-list,
.decor-list {
  white-space: nowrap;
}

.template-item {
  display: inline-block;
  width: 160rpx;
  margin-right: $spacing-sm;
  text-align: center;
}

.template-thumb {
  width: 160rpx;
  height: 200rpx;
  border-radius: $radius-base;
  border: 4rpx solid transparent;
  transition: all $transition-base;

  .active & {
    border-color: $color-accent;
  }
}

.template-name {
  font-size: $font-size-xs;
  color: $color-text;
  margin-top: 4rpx;
  display: block;
}

.text-input {
  width: 100%;
  padding: $spacing-sm $spacing-md;
  background-color: $color-bg-card;
  border: 2rpx solid $color-border;
  border-radius: $radius-base;
  font-size: $font-size-base;
  margin-bottom: $spacing-sm;
}

.textarea-input {
  width: 100%;
  height: 160rpx;
  padding: $spacing-sm $spacing-md;
  background-color: $color-bg-card;
  border: 2rpx solid $color-border;
  border-radius: $radius-base;
  font-size: $font-size-base;
}

.decor-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  width: 100rpx;
  padding: $spacing-sm;
  margin-right: $spacing-sm;
  background-color: $color-bg-card;
  border-radius: $radius-base;
  border: 2rpx solid transparent;

  &.active {
    border-color: $color-accent;
    background-color: rgba($color-accent, 0.1);
  }
}

.decor-icon {
  font-size: 32rpx;
}

.decor-name {
  font-size: $font-size-xs;
  color: $color-text;
  margin-top: 4rpx;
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
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-sm;
  background-color: $color-bg-light;
  border: none;
  border-radius: $radius-base;
  font-size: $font-size-base;

  &.primary {
    background-color: $color-accent;
    color: $color-text-white;
  }
}

.btn-icon {
  margin-right: $spacing-xs;
}
</style>
