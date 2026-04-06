<template>
  <view class="retro-header">
    <view class="header-bg"></view>
    <view class="header-content">
      <view v-if="showBack" class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <view class="title-area">
        <text class="main-title">{{ title }}</text>
        <text v-if="subtitle" class="sub-title">{{ subtitle }}</text>
      </view>
      <view v-if="showAction" class="action-btn" @click="$emit('action')">
        <text class="action-icon">{{ actionIcon }}</text>
      </view>
    </view>
    <!-- 复古装饰线 -->
    <view class="retro-line"></view>
  </view>
</template>

<script>
export default {
  name: 'RetroHeader',
  props: {
    title: {
      type: String,
      default: '玉芬啊'
    },
    subtitle: {
      type: String,
      default: ''
    },
    showBack: {
      type: Boolean,
      default: true
    },
    showAction: {
      type: Boolean,
      default: false
    },
    actionIcon: {
      type: String,
      default: '⋯'
    }
  },
  methods: {
    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({ url: '/pages/index/index' })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.retro-header {
  position: relative;
  background-color: $color-primary;
  padding-top: constant(safe-area-inset-top);
  padding-top: env(safe-area-inset-top);
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, $color-primary 0%, $color-primary-light 100%);
  opacity: 0.9;
}

.header-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-md;
  min-height: 88rpx;
}

.back-btn {
  position: absolute;
  left: $spacing-sm;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  font-size: 36rpx;
  color: $color-text-white;
  font-weight: bold;
}

.title-area {
  text-align: center;
}

.main-title {
  font-size: $font-size-lg;
  font-weight: bold;
  color: $color-text-white;
  display: block;
}

.sub-title {
  font-size: $font-size-xs;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 4rpx;
  display: block;
}

.action-btn {
  position: absolute;
  right: $spacing-sm;
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-icon {
  font-size: 32rpx;
  color: $color-text-white;
}

.retro-line {
  height: 4rpx;
  background: repeating-linear-gradient(
    90deg,
    $color-accent 0,
    $color-accent 20rpx,
    transparent 20rpx,
    transparent 40rpx
  );
}
</style>
