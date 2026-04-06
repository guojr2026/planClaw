<template>
  <view class="page-container">
    <!-- 语录预览卡片 -->
    <view class="quote-preview">
      <view class="quote-card">
        <view class="quote-decoration">
          <text class="deco-text">❝</text>
        </view>
        <text class="quote-text">{{ currentQuote }}</text>
        <view class="quote-footer">
          <view class="author-line"></view>
          <text class="quote-author">— 玉芬</text>
        </view>
      </view>
    </view>

    <!-- 输入区域 -->
    <view class="input-section">
      <view class="section-header">
        <text class="section-icon">✏️</text>
        <text class="section-title">输入关键词</text>
      </view>
      <view class="input-wrap">
        <input
          v-model="keyword"
          class="keyword-input"
          placeholder="输入关键词，如：今天、快乐、生活"
          @confirm="generateNewQuote"
        />
        <button class="generate-btn" @click="generateNewQuote">
          <text class="btn-icon">✨</text>
          <text>生成</text>
        </button>
      </view>
    </view>

    <!-- 分类选择 -->
    <view class="category-section">
      <view class="section-header">
        <text class="section-icon">🎨</text>
        <text class="section-title">语录风格</text>
      </view>
      <view class="category-list">
        <view
          v-for="(cat, key) in categories"
          :key="key"
          :class="['category-item', { active: currentCategory === key }]"
          @click="selectCategory(key)"
        >
          <text class="category-icon">{{ cat.icon }}</text>
          <text class="category-name">{{ cat.name }}</text>
        </view>
      </view>
    </view>

    <!-- 更多语录 -->
    <view class="more-quotes">
      <view class="section-header">
        <text class="section-icon">📝</text>
        <text class="section-title">更多语录</text>
        <text class="refresh-btn" @click="generateMoreQuotes">换一批</text>
      </view>
      <view class="quote-list">
        <view
          v-for="(quote, index) in moreQuotes"
          :key="index"
          class="quote-item"
          @click="useQuote(quote)"
        >
          <view class="quote-index">{{ index + 1 }}</view>
          <text class="quote-content">{{ quote }}</text>
          <text class="quote-arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="action-bar">
      <button class="action-btn save-btn" @click="saveQuote">
        <text class="btn-icon">💾</text>
        <text>保存图片</text>
      </button>
      <button class="action-btn share-btn" @click="shareQuote">
        <text class="btn-icon">📤</text>
        <text>分享</text>
      </button>
    </view>
  </view>
</template>

<script>
import { generateQuote, generateQuotes } from '@/utils/quote-generator.js'
import { workStorage } from '@/utils/storage.js'

export default {
  data() {
    return {
      keyword: '',
      currentQuote: '今天也是充实的一天呢~',
      currentCategory: 'daily',
      moreQuotes: [],
      categories: {
        daily: { name: '日常', icon: '☀️' },
        emotion: { name: '情感', icon: '💭' },
        inspirational: { name: '励志', icon: '💪' },
        pickup: { name: '土味情话', icon: '💕' }
      }
    }
  },
  onLoad() {
    this.generateMoreQuotes()
  },
  methods: {
    generateNewQuote() {
      this.currentQuote = generateQuote(this.keyword, this.currentCategory)
      this.generateMoreQuotes()
    },

    generateMoreQuotes() {
      this.moreQuotes = generateQuotes(this.keyword, 5)
    },

    selectCategory(key) {
      this.currentCategory = key
      this.generateNewQuote()
    },

    useQuote(quote) {
      this.currentQuote = quote
    },

    saveQuote() {
      workStorage.save({
        type: 'quote',
        content: this.currentQuote,
        category: this.currentCategory
      })
      uni.showToast({ title: '保存成功！', icon: 'success' })
    },

    shareQuote() {
      uni.showActionSheet({
        itemList: ['分享到微信好友', '分享到朋友圈', '保存图片'],
        success: (res) => {
          switch (res.tapIndex) {
            case 0:
              break
            case 1:
              break
            case 2:
              this.saveQuote()
              break
          }
        }
      })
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

// 语录预览卡片
.quote-preview {
  padding: 32rpx 24rpx;
}

.quote-card {
  background: linear-gradient(180deg, #FFF8F0 0%, #FFFFFF 100%);
  border-radius: 24rpx;
  padding: 48rpx 32rpx;
  min-height: 360rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  border: 3rpx solid rgba(212, 165, 116, 0.3);
  position: relative;
}

.quote-decoration {
  position: absolute;
  top: 24rpx;
  left: 32rpx;

  .deco-text {
    font-size: 80rpx;
    color: #D4A574;
    opacity: 0.3;
    font-family: Georgia, serif;
  }
}

.quote-text {
  font-size: 40rpx;
  color: #4A4A4A;
  text-align: center;
  line-height: 1.8;
  font-weight: 600;
  letter-spacing: 2rpx;
}

.quote-footer {
  display: flex;
  align-items: center;
  margin-top: 32rpx;
}

.author-line {
  width: 60rpx;
  height: 3rpx;
  background: linear-gradient(90deg, transparent, #D4A574);
  margin-right: 16rpx;
}

.quote-author {
  font-size: 28rpx;
  color: #A0A0A0;
  font-style: italic;
}

// 输入区域
.input-section {
  margin: 0 24rpx 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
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

.input-wrap {
  display: flex;
  gap: 16rpx;
}

.keyword-input {
  flex: 1;
  padding: 20rpx 24rpx;
  background: #F5E6D3;
  border: 2rpx solid rgba(212, 165, 116, 0.3);
  border-radius: 16rpx;
  font-size: 28rpx;
}

.generate-btn {
  background: linear-gradient(135deg, #D4A574 0%, #C4956A 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 16rpx;
  padding: 0 32rpx;
  display: flex;
  align-items: center;
  font-size: 28rpx;
  font-weight: bold;
  box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);

  &:active {
    transform: scale(0.96);
  }
}

.btn-icon {
  margin-right: 8rpx;
}

// 分类选择
.category-section {
  margin: 0 24rpx 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.category-list {
  display: flex;
  gap: 12rpx;
}

.category-item {
  flex: 1;
  background: #F5E6D3;
  padding: 20rpx 12rpx;
  border-radius: 16rpx;
  text-align: center;
  border: 2rpx solid transparent;
  transition: all 0.3s ease;

  &.active {
    border-color: #C44536;
    background: linear-gradient(180deg, #FFF0ED 0%, #FFE8E4 100%);

    .category-icon {
      transform: scale(1.1);
    }
  }
}

.category-icon {
  font-size: 36rpx;
  display: block;
  transition: transform 0.3s ease;
}

.category-name {
  font-size: 24rpx;
  color: #4A4A4A;
  margin-top: 8rpx;
  display: block;
  font-weight: 500;
}

// 更多语录
.more-quotes {
  margin: 0 24rpx;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.refresh-btn {
  margin-left: auto;
  font-size: 24rpx;
  color: #C44536;
  padding: 8rpx 16rpx;
  background: #FFF0ED;
  border-radius: 20rpx;
}

.quote-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
  margin-top: 16rpx;
}

.quote-item {
  display: flex;
  align-items: center;
  background: #F5E6D3;
  padding: 20rpx 24rpx;
  border-radius: 16rpx;
  border-left: 6rpx solid #D4A574;

  &:active {
    background: #EDE0D0;
  }
}

.quote-index {
  width: 40rpx;
  height: 40rpx;
  background: #D4A574;
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  font-weight: bold;
  margin-right: 16rpx;
}

.quote-content {
  flex: 1;
  font-size: 28rpx;
  color: #4A4A4A;
  line-height: 1.5;
}

.quote-arrow {
  font-size: 32rpx;
  color: #A0A0A0;
  margin-left: 12rpx;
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

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24rpx;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-weight: bold;
  border: none;

  &:active {
    transform: scale(0.96);
  }
}

.save-btn {
  background: linear-gradient(135deg, #D4A574 0%, #C4956A 100%);
  color: #FFFFFF;
  box-shadow: 0 4rpx 12rpx rgba(212, 165, 116, 0.3);
}

.share-btn {
  background: linear-gradient(135deg, #7BA087 0%, #5D7D68 100%);
  color: #FFFFFF;
  box-shadow: 0 4rpx 12rpx rgba(123, 160, 135, 0.3);
}
</style>
