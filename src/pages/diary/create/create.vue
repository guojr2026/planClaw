<template>
  <view class="page-container">
    <!-- 心情选择 -->
    <view class="mood-section">
      <view class="section-header">
        <text class="section-icon">😊</text>
        <text class="section-title">今天的心情</text>
      </view>
      <view class="mood-list">
        <view
          v-for="(mood, index) in moods"
          :key="index"
          :class="['mood-item', { active: selectedMood === mood.emoji }]"
          @click="selectMood(mood.emoji)"
        >
          <text class="mood-emoji">{{ mood.emoji }}</text>
          <text class="mood-label">{{ mood.label }}</text>
        </view>
      </view>
    </view>

    <!-- 内容输入 -->
    <view class="content-section">
      <view class="section-header">
        <text class="section-icon">✏️</text>
        <text class="section-title">写点什么吧</text>
      </view>
      <view class="input-wrap">
        <textarea
          v-model="content"
          class="content-input"
          placeholder="记录今天的玉芬时刻..."
          maxlength="500"
          :auto-height="true"
        />
        <view class="word-count">
          <text>{{ content.length }}/500</text>
        </view>
      </view>
    </view>

    <!-- 图片添加 -->
    <view class="image-section">
      <view class="section-header">
        <text class="section-icon">📷</text>
        <text class="section-title">添加图片</text>
        <text class="image-count">{{ images.length }}/9</text>
      </view>
      <view class="image-list">
        <view
          v-for="(img, index) in images"
          :key="index"
          class="image-item"
        >
          <image :src="img" class="preview-img" mode="aspectFill" />
          <view class="remove-btn" @click="removeImage(index)">×</view>
        </view>
        <view v-if="images.length < 9" class="add-image" @click="chooseImage">
          <text class="add-icon">+</text>
          <text class="add-text">添加图片</text>
        </view>
      </view>
    </view>

    <!-- 玉芬体转换 -->
    <view class="convert-section" v-if="content.trim()">
      <button class="convert-btn" @click="convertToXiufen">
        <text class="btn-icon">✨</text>
        <text>转换为玉芬体</text>
      </button>
    </view>

    <!-- 提交按钮 -->
    <view class="action-bar">
      <button class="cancel-btn" @click="cancel">取消</button>
      <button class="submit-btn" @click="submit">
        <text class="btn-icon">📝</text>
        <text>保存日记</text>
      </button>
    </view>
  </view>
</template>

<script>
import { diaryStorage } from '@/utils/storage.js'
import { toXiufenStyle } from '@/utils/quote-generator.js'

export default {
  data() {
    return {
      content: '',
      images: [],
      selectedMood: '😊',
      moods: [
        { emoji: '😊', label: '开心' },
        { emoji: '😌', label: '平静' },
        { emoji: '🤔', label: '思考' },
        { emoji: '😅', label: '尴尬' },
        { emoji: '😢', label: '难过' },
        { emoji: '😤', label: '生气' }
      ]
    }
  },
  methods: {
    selectMood(emoji) {
      this.selectedMood = emoji
    },

    chooseImage() {
      const remaining = 9 - this.images.length
      uni.chooseImage({
        count: remaining,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.images = [...this.images, ...res.tempFilePaths]
        }
      })
    },

    removeImage(index) {
      this.images.splice(index, 1)
    },

    convertToXiufen() {
      if (this.content.trim()) {
        this.content = toXiufenStyle(this.content)
        uni.showToast({ title: '已转换', icon: 'success' })
      } else {
        uni.showToast({ title: '请先输入内容', icon: 'none' })
      }
    },

    cancel() {
      uni.navigateBack()
    },

    submit() {
      if (!this.content.trim() && this.images.length === 0) {
        uni.showToast({ title: '请写点什么或添加图片', icon: 'none' })
        return
      }

      const diary = {
        content: this.content,
        images: this.images,
        mood: this.selectedMood
      }

      diaryStorage.save(diary)
      uni.showToast({ title: '保存成功', icon: 'success' })

      setTimeout(() => {
        uni.navigateBack()
      }, 1500)
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: #F5E6D3;
  padding-bottom: 160rpx;
}

// 心情区域
.mood-section {
  margin: 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #4A4A4A;
}

.image-count {
  margin-left: auto;
  font-size: 24rpx;
  color: #A0A0A0;
}

.mood-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.mood-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 24rpx;
  background: #F5E6D3;
  border-radius: 16rpx;
  border: 2rpx solid transparent;
  transition: all 0.3s ease;

  &.active {
    border-color: #C44536;
    background: linear-gradient(180deg, #FFF0ED 0%, #FFE8E4 100%);
    box-shadow: 0 4rpx 12rpx rgba(196, 69, 54, 0.2);
  }
}

.mood-emoji {
  font-size: 40rpx;
}

.mood-label {
  font-size: 22rpx;
  color: #4A4A4A;
  margin-top: 6rpx;
}

// 内容区域
.content-section {
  margin: 0 24rpx 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.input-wrap {
  position: relative;
}

.content-input {
  width: 100%;
  min-height: 200rpx;
  padding: 20rpx;
  background: #F5E6D3;
  border: 2rpx solid rgba(212, 165, 116, 0.3);
  border-radius: 16rpx;
  font-size: 28rpx;
  line-height: 1.8;
  color: #4A4A4A;
}

.word-count {
  text-align: right;
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 12rpx;
}

// 图片区域
.image-section {
  margin: 0 24rpx 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.image-item {
  position: relative;
  width: 180rpx;
  height: 180rpx;
}

.preview-img {
  width: 100%;
  height: 100%;
  border-radius: 16rpx;
}

.remove-btn {
  position: absolute;
  top: -12rpx;
  right: -12rpx;
  width: 40rpx;
  height: 40rpx;
  background: #C44536;
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: bold;
  box-shadow: 0 2rpx 8rpx rgba(196, 69, 54, 0.4);
}

.add-image {
  width: 180rpx;
  height: 180rpx;
  background: #F5E6D3;
  border: 2rpx dashed #D4A574;
  border-radius: 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  &:active {
    background: #EDE0D0;
  }
}

.add-icon {
  font-size: 48rpx;
  color: #D4A574;
  font-weight: bold;
}

.add-text {
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 8rpx;
}

// 转换按钮
.convert-section {
  margin: 0 24rpx 24rpx;
}

.convert-btn {
  width: 100%;
  background: linear-gradient(135deg, #D4A574 0%, #C4956A 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);

  &:active {
    transform: scale(0.98);
  }
}

.btn-icon {
  margin-right: 8rpx;
}

// 底部操作栏
.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #FFFFFF;
  padding: 20rpx 24rpx;
  display: flex;
  gap: 16rpx;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.08);
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.cancel-btn {
  flex: 0.4;
  background: #F5E6D3;
  color: #4A4A4A;
  border: none;
  border-radius: 16rpx;
  padding: 24rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.submit-btn {
  flex: 1;
  background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(196, 69, 54, 0.3);

  &:active {
    transform: scale(0.98);
  }
}
</style>
