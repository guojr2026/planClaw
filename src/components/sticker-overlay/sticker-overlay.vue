<template>
  <view class="sticker-overlay">
    <view
      v-for="(sticker, index) in stickers"
      :key="index"
      class="sticker-item"
      :class="{ active: activeIndex === index }"
      :style="getStickerStyle(sticker)"
      @touchstart="onTouchStart($event, index)"
      @touchmove="onTouchMove($event, index)"
      @touchend="onTouchEnd"
    >
      <image :src="sticker.path" class="sticker-image" mode="aspectFit" />
      <!-- 控制按钮 -->
      <view v-if="activeIndex === index" class="sticker-controls">
        <view class="control-btn delete" @click.stop="removeSticker(index)">×</view>
        <view class="control-btn resize" @touchstart.stop="onResizeStart($event, index)" @touchmove.stop="onResizeMove">↔</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'StickerOverlay',
  props: {
    stickers: {
      type: Array,
      default: () => []
    },
    bounds: {
      type: Object,
      default: () => ({ width: 300, height: 300 })
    }
  },
  data() {
    return {
      activeIndex: -1,
      touchStartPos: { x: 0, y: 0 },
      isResizing: false,
      resizeStartScale: 1
    }
  },
  methods: {
    getStickerStyle(sticker) {
      return {
        left: sticker.x + 'px',
        top: sticker.y + 'px',
        transform: `scale(${sticker.scale || 1}) rotate(${sticker.rotation || 0}deg)`
      }
    },

    onTouchStart(e, index) {
      this.activeIndex = index
      this.isResizing = false
      const touch = e.touches[0]
      this.touchStartPos = {
        x: touch.clientX - this.stickers[index].x,
        y: touch.clientY - this.stickers[index].y
      }
    },

    onTouchMove(e, index) {
      if (this.isResizing || this.activeIndex !== index) return

      const touch = e.touches[0]
      let newX = touch.clientX - this.touchStartPos.x
      let newY = touch.clientY - this.touchStartPos.y

      // 边界限制
      const sticker = this.stickers[index]
      const size = (sticker.size || 80) * (sticker.scale || 1)

      newX = Math.max(0, Math.min(this.bounds.width - size, newX))
      newY = Math.max(0, Math.min(this.bounds.height - size, newY))

      this.$emit('update', { index, sticker: { ...sticker, x: newX, y: newY } })
    },

    onTouchEnd() {
      this.isResizing = false
    },

    onResizeStart(e, index) {
      this.isResizing = true
      this.activeIndex = index
      this.resizeStartScale = this.stickers[index].scale || 1
      this.touchStartPos = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      }
    },

    onResizeMove(e) {
      if (!this.isResizing) return

      const touch = e.touches[0]
      const dx = touch.clientX - this.touchStartPos.x
      const newScale = Math.max(0.5, Math.min(2, this.resizeStartScale + dx / 100))

      const sticker = this.stickers[this.activeIndex]
      this.$emit('update', { index: this.activeIndex, sticker: { ...sticker, scale: newScale } })
    },

    removeSticker(index) {
      this.$emit('remove', index)
      this.activeIndex = -1
    }
  }
}
</script>

<style lang="scss" scoped>
.sticker-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.sticker-item {
  position: absolute;
  width: 160rpx;
  height: 160rpx;
  pointer-events: auto;
  touch-action: none;
  transition: box-shadow 0.2s;

  &.active {
    .sticker-image {
      border: 4rpx dashed $color-accent;
    }
  }
}

.sticker-image {
  width: 100%;
  height: 100%;
  border-radius: $radius-base;
  border: 4rpx solid transparent;
}

.sticker-controls {
  position: absolute;
  top: -40rpx;
  right: -40rpx;
  display: flex;
  gap: 8rpx;
}

.control-btn {
  width: 48rpx;
  height: 48rpx;
  border-radius: $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: $color-text-white;

  &.delete {
    background-color: $color-accent;
  }

  &.resize {
    background-color: $color-primary;
  }
}
</style>
