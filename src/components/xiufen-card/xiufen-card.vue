<template>
  <view class="xiufen-card" :class="{ 'no-shadow': noShadow }">
    <view v-if="showHeader" class="card-header">
      <view class="header-left">
        <image v-if="avatar" :src="avatar" class="card-avatar" mode="aspectFill" />
        <view class="header-info">
          <text class="card-title">{{ title }}</text>
          <text v-if="subtitle" class="card-subtitle">{{ subtitle }}</text>
        </view>
      </view>
      <view v-if="showMore" class="more-btn" @click="$emit('more')">
        <text class="more-text">更多 ></text>
      </view>
    </view>

    <view class="card-body">
      <slot></slot>
    </view>

    <view v-if="showFooter" class="card-footer">
      <slot name="footer"></slot>
    </view>

    <!-- 复古装饰角 -->
    <view class="corner corner-tl"></view>
    <view class="corner corner-tr"></view>
    <view class="corner corner-bl"></view>
    <view class="corner corner-br"></view>
  </view>
</template>

<script>
export default {
  name: 'XiufenCard',
  props: {
    title: {
      type: String,
      default: ''
    },
    subtitle: {
      type: String,
      default: ''
    },
    avatar: {
      type: String,
      default: ''
    },
    showHeader: {
      type: Boolean,
      default: false
    },
    showFooter: {
      type: Boolean,
      default: false
    },
    showMore: {
      type: Boolean,
      default: false
    },
    noShadow: {
      type: Boolean,
      default: false
    }
  }
}
</script>

<style lang="scss" scoped>
.xiufen-card {
  position: relative;
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  padding: $spacing-md;
  box-shadow: $shadow-base;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-sm;
  padding-bottom: $spacing-sm;
  border-bottom: 2rpx solid $color-border-light;
}

.header-left {
  display: flex;
  align-items: center;
}

.card-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: $radius-round;
  margin-right: $spacing-sm;
}

.header-info {
  display: flex;
  flex-direction: column;
}

.card-title {
  font-size: $font-size-base;
  font-weight: bold;
  color: $color-text;
}

.card-subtitle {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-top: 4rpx;
}

.more-btn {
  padding: $spacing-xs;
}

.more-text {
  font-size: $font-size-sm;
  color: $color-accent;
}

.card-body {
  // 内容区域
}

.card-footer {
  margin-top: $spacing-sm;
  padding-top: $spacing-sm;
  border-top: 2rpx solid $color-border-light;
}

// 复古装饰角
.corner {
  position: absolute;
  width: 20rpx;
  height: 20rpx;
  border-color: $color-primary;
  border-style: solid;
  border-width: 0;
}

.corner-tl {
  top: 0;
  left: 0;
  border-top-width: 4rpx;
  border-left-width: 4rpx;
}

.corner-tr {
  top: 0;
  right: 0;
  border-top-width: 4rpx;
  border-right-width: 4rpx;
}

.corner-bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 4rpx;
  border-left-width: 4rpx;
}

.corner-br {
  bottom: 0;
  right: 0;
  border-bottom-width: 4rpx;
  border-right-width: 4rpx;
}

.no-shadow {
  box-shadow: none;
}
</style>
