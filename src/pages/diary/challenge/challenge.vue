<template>
  <view class="page-container">
    <!-- 今日挑战 -->
    <view class="today-challenge">
      <view class="challenge-header">
        <text class="challenge-label">今日挑战</text>
        <text class="challenge-date">{{ todayDate }}</text>
      </view>
      <view class="challenge-card">
        <text class="challenge-title">{{ todayChallenge.title }}</text>
        <text class="challenge-desc">{{ todayChallenge.desc }}</text>
        <view v-if="todayChallenge.completed" class="completed-badge">
          <text>✓ 已完成</text>
        </view>
      </view>
    </view>

    <!-- 参与挑战 -->
    <view v-if="!todayChallenge.completed" class="join-section">
      <text class="section-title">参与挑战</text>
      <textarea
        v-model="challengeContent"
        class="challenge-input"
        :placeholder="'#' + todayChallenge.title + '\n写下你的挑战内容...'"
        maxlength="300"
      />
      <view class="image-upload">
        <view
          v-for="(img, index) in challengeImages"
          :key="index"
          class="preview-item"
        >
          <image :src="img" class="preview-img" mode="aspectFill" />
          <view class="remove-btn" @click="removeChallengeImage(index)">×</view>
        </view>
        <view v-if="challengeImages.length < 3" class="upload-btn" @click="chooseChallengeImage">
          <text class="upload-icon">📷</text>
          <text class="upload-text">添加图片</text>
        </view>
      </view>
      <button class="submit-btn" @click="completeChallenge">完成挑战</button>
    </view>

    <!-- 完成记录 -->
    <view v-else class="completed-section">
      <view class="completed-card">
        <text class="completed-icon">🎉</text>
        <text class="completed-text">今日挑战已完成！</text>
        <text class="completed-content">{{ todayChallenge.completedContent }}</text>
      </view>
    </view>

    <!-- 历史挑战 -->
    <view class="history-section">
      <text class="section-title">历史挑战</text>
      <view class="history-list">
        <view
          v-for="(challenge, index) in historyChallenges"
          :key="index"
          class="history-item"
          :class="{ completed: challenge.isCompleted }"
        >
          <view class="history-info">
            <text class="history-title">{{ challenge.title }}</text>
            <text class="history-date">{{ challenge.date }}</text>
          </view>
          <view class="history-status">
            <text v-if="challenge.isCompleted" class="status-done">✓</text>
            <text v-else class="status-pending">○</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 挑战统计 -->
    <view class="stats-section">
      <view class="stats-card">
        <view class="stat-item">
          <text class="stat-num">{{ completedCount }}</text>
          <text class="stat-label">已完成</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ totalDays }}</text>
          <text class="stat-label">总天数</text>
        </view>
        <view class="stat-item">
          <text class="stat-num">{{ completionRate }}%</text>
          <text class="stat-label">完成率</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { challengeStorage, diaryStorage } from '@/utils/storage.js'

// 挑战题库
const CHALLENGE_LIBRARY = [
  { title: '今天最土的时刻', desc: '分享今天做过的最接地气的事情' },
  { title: '晒晒你的复古穿搭', desc: '展示你的怀旧风格装扮' },
  { title: '说说你的土味口头禅', desc: '你最常说的接地气的话是什么？' },
  { title: '分享一张老照片的故事', desc: '翻翻相册，讲讲那张老照片' },
  { title: '今天做了什么接地气的事', desc: '记录今天的朴实生活' },
  { title: '用玉芬体说一句话', desc: '用玉芬的风格表达心情' },
  { title: '拍一张有年代感的照片', desc: '用镜头捕捉怀旧氛围' },
  { title: '分享你的土味情话', desc: '说一句接地气的情话' },
  { title: '今天吃什么了？用玉芬体描述', desc: '描述你今天的美味' },
  { title: '模仿长辈说一句话', desc: '学学长辈的口头禅' },
  { title: '晒晒你的复古物件', desc: '分享你收藏的老物件' },
  { title: '今天的心情用表情包表达', desc: '用emoji描述今天' },
  { title: '分享一首怀旧老歌', desc: '哪首老歌让你印象深刻？' },
  { title: '说说你的童年回忆', desc: '分享小时候的故事' },
  { title: '今天的穿搭秀一下', desc: '展示今天的着装' }
]

export default {
  data() {
    return {
      todayChallenge: {
        title: '',
        desc: '',
        completed: false,
        completedContent: ''
      },
      challengeContent: '',
      challengeImages: [],
      historyChallenges: [],
      completedCount: 0,
      totalDays: 30
    }
  },
  computed: {
    todayDate() {
      const now = new Date()
      return `${now.getMonth() + 1}月${now.getDate()}日`
    },
    completionRate() {
      return Math.round((this.completedCount / this.totalDays) * 100)
    }
  },
  onLoad() {
    this.initTodayChallenge()
    this.loadHistoryChallenges()
    this.calculateStats()
  },
  methods: {
    initTodayChallenge() {
      const today = new Date()
      const dayIndex = today.getDate() % CHALLENGE_LIBRARY.length
      const challenge = CHALLENGE_LIBRARY[dayIndex]

      this.todayChallenge = {
        ...challenge,
        completed: false,
        completedContent: ''
      }

      // 检查今天是否已完成
      const todayStatus = challengeStorage.getTodayStatus()
      if (todayStatus) {
        this.todayChallenge.completed = true
        this.todayChallenge.completedContent = todayStatus.content
      }
    },

    loadHistoryChallenges() {
      const records = challengeStorage.getAll()
      const history = []

      for (let i = 1; i <= 7; i++) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        const dateKey = this.formatDateKey(date)
        const dayIndex = date.getDate() % CHALLENGE_LIBRARY.length
        const challenge = CHALLENGE_LIBRARY[dayIndex]

        history.push({
          title: challenge.title,
          date: `${date.getMonth() + 1}/${date.getDate()}`,
          isCompleted: !!records[dateKey]
        })
      }

      this.historyChallenges = history
    },

    formatDateKey(date) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    },

    calculateStats() {
      const records = challengeStorage.getAll()
      this.completedCount = Object.keys(records).length
    },

    chooseChallengeImage() {
      uni.chooseImage({
        count: 3 - this.challengeImages.length,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.challengeImages = [...this.challengeImages, ...res.tempFilePaths]
        }
      })
    },

    removeChallengeImage(index) {
      this.challengeImages.splice(index, 1)
    },

    completeChallenge() {
      if (!this.challengeContent.trim() && this.challengeImages.length === 0) {
        uni.showToast({ title: '请写下你的挑战内容', icon: 'none' })
        return
      }

      // 记录挑战完成
      challengeStorage.markTodayComplete(
        this.todayChallenge.title,
        this.challengeContent
      )

      // 同时保存为日记
      diaryStorage.save({
        content: `#${this.todayChallenge.title}\n${this.challengeContent}`,
        images: this.challengeImages,
        mood: '🎉',
        type: 'challenge'
      })

      this.todayChallenge.completed = true
      this.todayChallenge.completedContent = this.challengeContent

      uni.showToast({ title: '挑战完成！', icon: 'success' })
      this.calculateStats()
      this.loadHistoryChallenges()
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
}

.today-challenge {
  background: linear-gradient(135deg, $color-accent 0%, $color-accent-light 100%);
  padding: $spacing-lg $spacing-md;
  border-radius: 0 0 $radius-xl $radius-xl;
}

.challenge-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-sm;
}

.challenge-label {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.8);
  background-color: rgba(255, 255, 255, 0.2);
  padding: 4rpx 16rpx;
  border-radius: $radius-sm;
}

.challenge-date {
  font-size: $font-size-sm;
  color: rgba(255, 255, 255, 0.9);
}

.challenge-card {
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: $radius-lg;
  padding: $spacing-md;
  position: relative;
}

.challenge-title {
  font-size: $font-size-xl;
  font-weight: bold;
  color: $color-text;
  display: block;
}

.challenge-desc {
  font-size: $font-size-sm;
  color: $color-text-muted;
  margin-top: $spacing-xs;
  display: block;
}

.completed-badge {
  position: absolute;
  top: $spacing-sm;
  right: $spacing-sm;
  background-color: $color-secondary;
  color: $color-text-white;
  padding: 4rpx 16rpx;
  border-radius: $radius-sm;
  font-size: $font-size-xs;
}

.join-section,
.completed-section,
.history-section,
.stats-section {
  padding: $spacing-md;
}

.section-title {
  font-size: $font-size-base;
  font-weight: bold;
  color: $color-text;
  margin-bottom: $spacing-sm;
  display: block;
}

.challenge-input {
  width: 100%;
  min-height: 200rpx;
  padding: $spacing-md;
  background-color: $color-bg-card;
  border: 2rpx solid $color-border;
  border-radius: $radius-base;
  font-size: $font-size-base;
  line-height: 1.6;
}

.image-upload {
  display: flex;
  gap: $spacing-sm;
  margin-top: $spacing-sm;
}

.preview-item {
  position: relative;
  width: 160rpx;
  height: 160rpx;
}

.preview-img {
  width: 100%;
  height: 100%;
  border-radius: $radius-base;
}

.remove-btn {
  position: absolute;
  top: -12rpx;
  right: -12rpx;
  width: 36rpx;
  height: 36rpx;
  background-color: $color-accent;
  color: $color-text-white;
  border-radius: $radius-round;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
}

.upload-btn {
  width: 160rpx;
  height: 160rpx;
  background-color: $color-bg-card;
  border: 2rpx dashed $color-border;
  border-radius: $radius-base;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  font-size: 32rpx;
}

.upload-text {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-top: 4rpx;
}

.submit-btn {
  width: 100%;
  margin-top: $spacing-md;
  background-color: $color-accent;
  color: $color-text-white;
  border: none;
  border-radius: $radius-base;
  padding: $spacing-sm;
  font-size: $font-size-base;
}

.completed-card {
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  text-align: center;
}

.completed-icon {
  font-size: 64rpx;
  display: block;
}

.completed-text {
  font-size: $font-size-lg;
  font-weight: bold;
  color: $color-secondary;
  margin-top: $spacing-sm;
  display: block;
}

.completed-content {
  font-size: $font-size-base;
  color: $color-text;
  margin-top: $spacing-md;
  line-height: 1.6;
}

.history-list {
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  overflow: hidden;
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: $spacing-md;
  border-bottom: 2rpx solid $color-border-light;

  &:last-child {
    border-bottom: none;
  }

  &.completed {
    background-color: rgba($color-secondary, 0.05);
  }
}

.history-info {
  flex: 1;
}

.history-title {
  font-size: $font-size-base;
  color: $color-text;
  display: block;
}

.history-date {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-top: 4rpx;
  display: block;
}

.status-done {
  color: $color-secondary;
  font-size: 28rpx;
}

.status-pending {
  color: $color-text-muted;
  font-size: 28rpx;
}

.stats-card {
  display: flex;
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  padding: $spacing-md;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-num {
  font-size: $font-size-xxl;
  font-weight: bold;
  color: $color-accent;
  display: block;
}

.stat-label {
  font-size: $font-size-xs;
  color: $color-text-muted;
  margin-top: 4rpx;
  display: block;
}
</style>
