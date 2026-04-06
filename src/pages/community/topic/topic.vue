<template>
  <view class="page-container">
    <!-- 话题头部 -->
    <view class="topic-header">
      <view class="topic-info">
        <text class="topic-hash">#</text>
        <text class="topic-title">{{ topicInfo.name }}</text>
        <text class="topic-desc">{{ topicInfo.desc }}</text>
        <view class="topic-stats">
          <text class="stat-item">{{ topicInfo.count }}人参与</text>
          <text class="stat-divider">|</text>
          <text class="stat-item">{{ topicInfo.postCount }}条内容</text>
        </view>
      </view>
      <button class="join-btn" @click="joinTopic">参与话题</button>
    </view>

    <!-- 内容列表 -->
    <view class="post-list">
      <view
        v-for="(post, index) in postList"
        :key="index"
        class="post-card"
      >
        <view class="post-header">
          <view class="user-info">
            <image :src="post.avatar" class="user-avatar" mode="aspectFill" />
            <text class="user-name">{{ post.userName }}</text>
          </view>
          <text class="post-time">{{ post.time }}</text>
        </view>

        <text class="post-content">{{ post.content }}</text>

        <view v-if="post.images && post.images.length > 0" class="post-images">
          <image
            v-for="(img, imgIndex) in post.images"
            :key="imgIndex"
            :src="img"
            class="post-img"
            mode="aspectFill"
          />
        </view>

        <view class="post-actions">
          <view class="action-btn" @click="toggleLike(post)">
            <text class="action-icon">{{ post.isLiked ? '❤️' : '🤍' }}</text>
            <text class="action-num">{{ post.likeCount }}</text>
          </view>
          <view class="action-btn">
            <text class="action-icon">💬</text>
            <text class="action-num">{{ post.commentCount }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 浮动发布按钮 -->
    <view class="fab" @click="createPost">
      <text class="fab-icon">✏️</text>
    </view>
  </view>
</template>

<script>
import { likeStorage } from '@/utils/storage.js'

// 模拟话题数据
const TOPIC_DATA = {
  1: {
    name: '玉芬的日常',
    desc: '分享你的接地气生活',
    count: 1234,
    postCount: 567
  },
  2: {
    name: '土到极致就是潮',
    desc: '土味穿搭、土味语录，土到极致就是潮！',
    count: 892,
    postCount: 345
  },
  3: {
    name: '那些年的回忆',
    desc: '回忆那些美好的旧时光',
    count: 678,
    postCount: 234
  },
  4: {
    name: '玉芬语录大赏',
    desc: '分享你听过或创作的玉芬语录',
    count: 543,
    postCount: 189
  }
}

const MOCK_POSTS = [
  {
    id: 1,
    userName: '土味达人',
    avatar: '/static/images/avatars/default-1.png',
    time: '刚刚',
    content: '今天去菜市场买菜，大妈说我长得特别像她年轻时候，我寻思这是夸我呢还是损我呢？',
    images: [],
    likeCount: 56,
    commentCount: 12,
    isLiked: false
  },
  {
    id: 2,
    userName: '复古控',
    avatar: '/static/images/avatars/default-2.png',
    time: '10分钟前',
    content: '在老房子翻出的磁带，满满的回忆啊！',
    images: ['/static/images/samples/tape.png'],
    likeCount: 89,
    commentCount: 23,
    isLiked: false
  },
  {
    id: 3,
    userName: '玉芬本芬',
    avatar: '/static/images/avatars/default-3.png',
    time: '半小时前',
    content: '有一说一，咱们玉芬主打的就是一个真实，不整那些花里胡哨的~',
    images: [],
    likeCount: 123,
    commentCount: 34,
    isLiked: true
  }
]

export default {
  data() {
    return {
      topicId: null,
      topicInfo: {
        name: '',
        desc: '',
        count: 0,
        postCount: 0
      },
      postList: []
    }
  },
  onLoad(options) {
    this.topicId = options.id
    this.loadTopicInfo()
    this.loadPosts()
  },
  methods: {
    loadTopicInfo() {
      const info = TOPIC_DATA[this.topicId] || TOPIC_DATA[1]
      this.topicInfo = info
      uni.setNavigationBarTitle({ title: '#' + info.name })
    },

    loadPosts() {
      this.postList = MOCK_POSTS
      this.checkLikes()
    },

    checkLikes() {
      const likes = likeStorage.getAll()
      this.postList.forEach(post => {
        post.isLiked = likes.includes(post.id)
      })
    },

    toggleLike(post) {
      const result = likeStorage.toggle(post.id)
      post.isLiked = result.isLiked
      post.likeCount += result.isLiked ? 1 : -1
    },

    joinTopic() {
      uni.navigateTo({
        url: `/pages/diary/create/create?topicId=${this.topicId}&topicName=${this.topicInfo.name}`
      })
    },

    createPost() {
      this.joinTopic()
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
  padding-bottom: 120rpx;
}

.topic-header {
  background: linear-gradient(135deg, $color-primary 0%, $color-secondary 100%);
  padding: $spacing-lg $spacing-md;
  border-radius: 0 0 $radius-xl $radius-xl;
}

.topic-info {
  text-align: center;
  margin-bottom: $spacing-md;
}

.topic-hash {
  font-size: $font-size-lg;
  color: $color-accent;
}

.topic-title {
  font-size: $font-size-xl;
  font-weight: bold;
  color: $color-text-white;
  display: block;
}

.topic-desc {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.8);
  margin-top: $spacing-xs;
  display: block;
}

.topic-stats {
  margin-top: $spacing-sm;
}

.stat-item {
  font-size: $font-size-xs;
  color: rgba(255, 255, 255, 0.9);
}

.stat-divider {
  color: rgba(255, 255, 255, 0.5);
  margin: 0 $spacing-xs;
}

.join-btn {
  background-color: $color-text-white;
  color: $color-primary;
  border: none;
  border-radius: $radius-xl;
  padding: $spacing-sm $spacing-xl;
  font-size: $font-size-base;
  font-weight: bold;
}

.post-list {
  padding: $spacing-md;
}

.post-card {
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  padding: $spacing-md;
  margin-bottom: $spacing-sm;
  box-shadow: $shadow-sm;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-sm;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: $radius-round;
  margin-right: $spacing-xs;
}

.user-name {
  font-size: $font-size-base;
  font-weight: bold;
  color: $color-text;
}

.post-time {
  font-size: $font-size-xs;
  color: $color-text-muted;
}

.post-content {
  font-size: $font-size-base;
  color: $color-text;
  line-height: 1.6;
}

.post-images {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
  margin-top: $spacing-sm;
}

.post-img {
  width: 200rpx;
  height: 200rpx;
  border-radius: $radius-base;
}

.post-actions {
  display: flex;
  margin-top: $spacing-sm;
  padding-top: $spacing-sm;
  border-top: 2rpx solid $color-border-light;
}

.action-btn {
  display: flex;
  align-items: center;
  padding: $spacing-xs $spacing-md;
}

.action-icon {
  font-size: 28rpx;
}

.action-num {
  font-size: $font-size-sm;
  color: $color-text-muted;
  margin-left: 4rpx;
}

.fab {
  position: fixed;
  right: 32rpx;
  bottom: 140rpx;
  width: 100rpx;
  height: 100rpx;
  background-color: $color-accent;
  border-radius: $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: $shadow-retro;
}

.fab-icon {
  font-size: 40rpx;
}
</style>
