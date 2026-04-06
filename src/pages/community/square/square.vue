<template>
  <view class="page-container">
    <!-- 话题分类 -->
    <scroll-view scroll-x class="category-bar">
      <view class="category-list">
        <view
          v-for="(cat, index) in categories"
          :key="index"
          :class="['category-item', { active: currentCategory === cat.id }]"
          @click="selectCategory(cat.id)"
        >
          <text class="category-name">{{ cat.name }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 热门话题 -->
    <view class="hot-topics-section">
      <view class="section-header">
        <view class="title-wrap">
          <text class="title-icon">🔥</text>
          <text class="title-text">热门话题</text>
        </view>
      </view>
      <scroll-view scroll-x class="topic-scroll">
        <view class="topic-cards">
          <view
            v-for="(topic, index) in hotTopics"
            :key="index"
            class="topic-card"
            :style="{ background: topicGradients[index % topicGradients.length] }"
            @click="goToTopic(topic.id)"
          >
            <text class="topic-hash">#</text>
            <view class="topic-info">
              <text class="topic-name">{{ topic.name }}</text>
              <text class="topic-count">{{ topic.count }}人参与</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 内容列表 -->
    <view class="content-section">
      <view class="section-header">
        <view class="title-wrap">
          <text class="title-icon">📝</text>
          <text class="title-text">最新动态</text>
        </view>
      </view>

      <view class="content-list">
        <view
          v-for="(item, index) in contentList"
          :key="index"
          class="content-card"
        >
          <view class="card-header">
            <view class="user-info">
              <view class="avatar-wrap">
                <image :src="item.avatar" class="user-avatar" mode="aspectFill" />
              </view>
              <view class="user-meta">
                <text class="user-name">{{ item.userName }}</text>
                <text class="post-time">{{ item.time }}</text>
              </view>
            </view>
            <view class="topic-tag">
              <text>#{{ item.topic }}</text>
            </view>
          </view>

          <view class="card-content">
            <text class="content-text">{{ item.content }}</text>
            <view v-if="item.images && item.images.length > 0" class="content-images">
              <image
                v-for="(img, imgIndex) in item.images"
                :key="imgIndex"
                :src="img"
                class="content-img"
                mode="aspectFill"
                @click="previewImage(item.images, imgIndex)"
              />
            </view>
          </view>

          <view class="card-actions">
            <view class="action-item" @click="toggleLike(item)">
              <text :class="['action-icon', { liked: item.isLiked }]">{{ item.isLiked ? '❤️' : '🤍' }}</text>
              <text class="action-count">{{ item.likeCount }}</text>
            </view>
            <view class="action-item" @click="showComments(item)">
              <text class="action-icon">💬</text>
              <text class="action-count">{{ item.commentCount }}</text>
            </view>
            <view class="action-item" @click="shareContent(item)">
              <text class="action-icon">📤</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { likeStorage } from '@/utils/storage.js'

// 模拟数据
const MOCK_DATA = {
  categories: [
    { id: 'all', name: '全部' },
    { id: 'daily', name: '玉芬日常' },
    { id: 'retro', name: '土到极致' },
    { id: 'memory', name: '那些年' },
    { id: 'pickup', name: '土味情话' }
  ],
  hotTopics: [
    { id: 1, name: '玉芬的日常', count: 1234 },
    { id: 2, name: '土到极致就是潮', count: 892 },
    { id: 3, name: '那些年的回忆', count: 678 },
    { id: 4, name: '玉芬语录大赏', count: 543 }
  ],
  contents: [
    {
      id: 1,
      userName: '土味玉芬',
      avatar: '/static/images/avatars/default-1.png',
      time: '3分钟前',
      topic: '玉芬的日常',
      content: '今天也是充实的一天呢~虽然起晚了，但是吃了一顿美美的早餐，生活就该这样！',
      images: ['/static/images/samples/sample-1.png'],
      likeCount: 128,
      commentCount: 23,
      isLiked: false
    },
    {
      id: 2,
      userName: '复古少女',
      avatar: '/static/images/avatars/default-2.png',
      time: '15分钟前',
      topic: '土到极致就是潮',
      content: '这件花衬衫怎么样？我妈说特别有年代感，我觉得挺好看的呀~',
      images: ['/static/images/samples/sample-2.png', '/static/images/samples/sample-3.png'],
      likeCount: 256,
      commentCount: 45,
      isLiked: true
    },
    {
      id: 3,
      userName: '怀旧青年',
      avatar: '/static/images/avatars/default-3.png',
      time: '1小时前',
      topic: '那些年的回忆',
      content: '翻到一张小时候的照片，那时候的快乐真的很简单，一颗糖就能开心一整天。',
      images: [],
      likeCount: 89,
      commentCount: 12,
      isLiked: false
    }
  ]
}

export default {
  data() {
    return {
      categories: MOCK_DATA.categories,
      hotTopics: MOCK_DATA.hotTopics,
      contentList: MOCK_DATA.contents,
      currentCategory: 'all',
      topicGradients: [
        'linear-gradient(135deg, #FFE4C4 0%, #FFDAB9 100%)',
        'linear-gradient(135deg, #E6E6FA 0%, #DDA0DD 100%)',
        'linear-gradient(135deg, #E0FFE0 0%, #98FB98 100%)',
        'linear-gradient(135deg, #FFE4E1 0%, #FFC0CB 100%)'
      ]
    }
  },
  onShow() {
    this.checkLikes()
  },
  methods: {
    selectCategory(id) {
      this.currentCategory = id
    },

    checkLikes() {
      const likes = likeStorage.getAll()
      this.contentList.forEach(item => {
        item.isLiked = likes.includes(item.id)
      })
    },

    goToTopic(id) {
      uni.navigateTo({
        url: `/pages/community/topic/topic?id=${id}`
      })
    },

    toggleLike(item) {
      const result = likeStorage.toggle(item.id)
      item.isLiked = result.isLiked
      item.likeCount += result.isLiked ? 1 : -1
    },

    previewImage(images, index) {
      uni.previewImage({
        urls: images,
        current: index
      })
    },

    showComments(item) {
      uni.showToast({ title: '评论功能开发中', icon: 'none' })
    },

    shareContent(item) {
      uni.showActionSheet({
        itemList: ['分享到微信', '生成图片', '复制内容'],
        success: (res) => {
          switch (res.tapIndex) {
            case 0:
              uni.showToast({ title: '分享功能开发中', icon: 'none' })
              break
            case 1:
              uni.showToast({ title: '生成图片功能开发中', icon: 'none' })
              break
            case 2:
              uni.setClipboardData({
                data: item.content,
                success: () => {
                  uni.showToast({ title: '已复制', icon: 'success' })
                }
              })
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
  padding-bottom: 120rpx;
}

// 分类栏
.category-bar {
  background: #FFFFFF;
  padding: 16rpx 0;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
}

.category-list {
  display: flex;
  padding: 0 24rpx;
  white-space: nowrap;
}

.category-item {
  display: inline-block;
  padding: 12rpx 28rpx;
  margin-right: 16rpx;
  background: #F5E6D3;
  border-radius: 24rpx;
  transition: all 0.3s ease;

  &.active {
    background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);
    box-shadow: 0 4rpx 12rpx rgba(196, 69, 54, 0.3);

    .category-name {
      color: #FFFFFF;
    }
  }
}

.category-name {
  font-size: 26rpx;
  color: #4A4A4A;
  font-weight: 500;
}

// 热门话题
.hot-topics-section {
  padding: 24rpx 0;
}

.section-header {
  padding: 0 24rpx;
  margin-bottom: 16rpx;
}

.title-wrap {
  display: flex;
  align-items: center;
}

.title-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #4A4A4A;
}

.topic-scroll {
  padding-left: 24rpx;
}

.topic-cards {
  display: inline-flex;
  gap: 16rpx;
  padding-right: 24rpx;
}

.topic-card {
  display: inline-flex;
  align-items: center;
  width: 280rpx;
  padding: 24rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);

  &:active {
    transform: scale(0.96);
  }
}

.topic-hash {
  font-size: 36rpx;
  font-weight: bold;
  color: #C44536;
  margin-right: 12rpx;
}

.topic-info {
  display: flex;
  flex-direction: column;
}

.topic-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #4A4A4A;
  display: block;
}

.topic-count {
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 4rpx;
}

// 内容区域
.content-section {
  padding: 0 24rpx;
}

.content-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.content-card {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar-wrap {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFE4C4 0%, #FFDAB9 100%);
  padding: 4rpx;
  margin-right: 16rpx;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.user-meta {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #4A4A4A;
}

.post-time {
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 4rpx;
}

.topic-tag {
  background: linear-gradient(135deg, #FFF0ED 0%, #FFE8E4 100%);
  padding: 8rpx 16rpx;
  border-radius: 20rpx;

  text {
    font-size: 22rpx;
    color: #C44536;
  }
}

.card-content {
  margin-bottom: 16rpx;
}

.content-text {
  font-size: 28rpx;
  color: #4A4A4A;
  line-height: 1.6;
}

.content-images {
  display: flex;
  flex-wrap: wrap;
  gap: 8rpx;
  margin-top: 16rpx;
}

.content-img {
  width: 180rpx;
  height: 180rpx;
  border-radius: 12rpx;
}

.card-actions {
  display: flex;
  padding-top: 16rpx;
  border-top: 2rpx solid #F5E6D3;
}

.action-item {
  display: flex;
  align-items: center;
  padding: 8rpx 24rpx;
}

.action-icon {
  font-size: 32rpx;
  transition: transform 0.2s ease;

  &.liked {
    animation: heartBeat 0.3s ease;
  }
}

.action-count {
  font-size: 24rpx;
  color: #A0A0A0;
  margin-left: 6rpx;
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}
</style>
