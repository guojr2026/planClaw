<template>
  <view v-if="visible" class="loading-retro">
    <view class="loading-content">
      <!-- 磁带动画 -->
      <view class="cassette">
        <view class="tape-body">
          <view class="tape-window">
            <view class="reel reel-left">
              <view class="reel-inner"></view>
            </view>
            <view class="reel reel-right">
              <view class="reel-inner"></view>
            </view>
          </view>
          <view class="tape-label">
            <text class="label-text">{{ text }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'LoadingRetro',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    text: {
      type: String,
      default: '加载中...'
    }
  }
}
</script>

<style lang="scss" scoped>
.loading-retro {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba($color-bg, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.loading-content {
  text-align: center;
}

.cassette {
  transform: scale(0.8);
}

.tape-body {
  width: 300rpx;
  height: 200rpx;
  background: linear-gradient(180deg, #4A4A4A 0%, #2A2A2A 100%);
  border-radius: 16rpx;
  padding: 20rpx;
  box-shadow: 8rpx 8rpx 0 rgba(0, 0, 0, 0.3);
}

.tape-window {
  display: flex;
  justify-content: space-between;
  padding: 0 20rpx;
  height: 80rpx;
  background-color: #1A1A1A;
  border-radius: 8rpx;
  overflow: hidden;
}

.reel {
  width: 60rpx;
  height: 60rpx;
  background-color: #333;
  border-radius: 50%;
  margin-top: 10rpx;
  position: relative;
  animation: rotate 2s linear infinite;
}

.reel-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 20rpx;
  height: 20rpx;
  background-color: #666;
  border-radius: 50%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background-color: #888;
    width: 8rpx;
    height: 8rpx;
    border-radius: 50%;
  }

  &::before {
    top: -16rpx;
    left: 50%;
    transform: translateX(-50%);
  }

  &::after {
    bottom: -16rpx;
    left: 50%;
    transform: translateX(-50%);
  }
}

.reel-left {
  animation-direction: normal;
}

.reel-right {
  animation-direction: reverse;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.tape-label {
  margin-top: 16rpx;
  background-color: $color-primary;
  padding: 8rpx 16rpx;
  border-radius: 4rpx;
  text-align: center;
}

.label-text {
  font-size: 24rpx;
  color: $color-text-white;
  font-weight: bold;
}
</style>
