<template>
  <view class="page-container">
    <!-- 统计头部 -->
    <view class="stats-header">
      <view class="header-bg"></view>
      <view class="stats-content">
        <view class="stat-item">
          <text class="stat-num">{{ diaries.length }}</text>
          <text class="stat-label">日记数</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">{{ streakDays }}</text>
          <text class="stat-label">连续天数</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">{{ challengeCompleted }}</text>
          <text class="stat-label">挑战完成</text>
        </view>
      </view>
    </view>

    <!-- 日记列表 -->
    <view class="diary-section">
      <view v-if="diaries.length === 0" class="empty-state">
        <view class="empty-icon-wrap">
          <text class="empty-icon">📝</text>
        </view>
        <text class="empty-title">还没有日记</text>
        <text class="empty-desc">开始记录你的玉芬生活吧~</text>
        <button class="create-btn" @click="navigateToCreate">
          <text class="btn-icon">✏️</text>
          <text>写第一篇日记</text>
        </button>
      </view>

      <view v-else class="diary-list">
        <view
          v-for="(diary, index) in diaries"
          :key="diary.id"
          class="diary-card"
          @click="viewDiary(diary)"
        >
          <view class="diary-date">
            <text class="date-day">{{ getDay(diary.createTime) }}</text>
            <text class="date-month">{{ getMonth(diary.createTime) }}</text>
          </view>
          <view class="diary-content">
            <text class="diary-text">{{ diary.content }}</text>
            <view v-if="diary.images && diary.images.length > 0" class="diary-images">
              <image
                v-for="(img, imgIndex) in diary.images.slice(0, 3)"
                :key="imgIndex"
                :src="img"
                class="diary-img"
                mode="aspectFill"
              />
            </view>
            <view class="diary-meta">
              <text class="diary-mood">{{ diary.mood || '😊' }}</text>
              <text class="diary-time">{{ formatTime(diary.createTime) }}</text>
            </view>
          </view>
          <view class="diary-actions">
            <text class="action-btn" @click.stop="deleteDiary(diary.id)">🗑️</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 浮动添加按钮 -->
    <view class="fab" @click="navigateToCreate">
      <text class="fab-icon">+</text>
    </view>
  </view>
</template>

<script>
import { diaryStorage, challengeStorage } from '@/utils/storage.js'

export default {
  data() {
    return {
      diaries: [],
      streakDays: 0,
      challengeCompleted: 0
    }
  },
  onShow() {
    this.loadDiaries()
    this.calculateStats()
  },
  methods: {
    loadDiaries() {
      this.diaries = diaryStorage.getAll()
    },

    calculateStats() {
      this.streakDays = this.calculateStreak()
      const records = challengeStorage.getAll()
      this.challengeCompleted = Object.keys(records).length
    },

    calculateStreak() {
      const diaries = this.diaries
      if (diaries.length === 0) return 0

      let streak = 0
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      for (let i = 0; i < 365; i++) {
        const checkDate = new Date(today)
        checkDate.setDate(checkDate.getDate() - i)
        const dateStr = this.formatDateKey(checkDate)

        const hasDiary = diaries.some(d => {
          const diaryDate = new Date(d.createTime)
          return this.formatDateKey(diaryDate) === dateStr
        })

        if (hasDiary) {
          streak++
        } else if (i > 0) {
          break
        }
      }

      return streak
    },

    formatDateKey(date) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    },

    getDay(timestamp) {
      return new Date(timestamp).getDate()
    },

    getMonth(timestamp) {
      const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
      return months[new Date(timestamp).getMonth()]
    },

    formatTime(timestamp) {
      const date = new Date(timestamp)
      return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    },

    navigateToCreate() {
      uni.navigateTo({
        url: '/pages/diary/create/create'
      })
    },

    viewDiary(diary) {
      uni.showModal({
        title: this.formatDateKey(new Date(diary.createTime)),
        content: diary.content,
        showCancel: false
      })
    },

    deleteDiary(id) {
      uni.showModal({
        title: '删除日记',
        content: '确定要删除这篇日记吗？',
        success: (res) => {
          if (res.confirm) {
            diaryStorage.delete(id)
            this.loadDiaries()
            uni.showToast({ title: '已删除', icon: 'success' })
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
  padding-bottom: 140rpx;
}

// 统计头部
.stats-header {
  position: relative;
  padding: 32rpx 24rpx;
  margin-bottom: 24rpx;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #D4A574 0%, #E8C9A8 100%);
  border-radius: 0 0 40rpx 40rpx;
}

.stats-content {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 24rpx;
  padding: 32rpx 16rpx;
}

.stat-item {
  text-align: center;
  flex: 1;
}

.stat-num {
  font-size: 48rpx;
  font-weight: bold;
  color: #FFFFFF;
  display: block;
  text-shadow: 2rpx 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 8rpx;
  display: block;
}

.stat-divider {
  width: 2rpx;
  height: 60rpx;
  background: rgba(255, 255, 255, 0.3);
}

// 日记区域
.diary-section {
  padding: 0 24rpx;
}

// 空状态
.empty-state {
  text-align: center;
  padding: 80rpx 32rpx;
  background: #FFFFFF;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.empty-icon-wrap {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #FFE4C4 0%, #FFDAB9 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24rpx;
}

.empty-icon {
  font-size: 60rpx;
}

.empty-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #4A4A4A;
  display: block;
}

.empty-desc {
  font-size: 28rpx;
  color: #A0A0A0;
  margin-top: 12rpx;
  display: block;
}

.create-btn {
  margin-top: 32rpx;
  background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 40rpx;
  padding: 24rpx 48rpx;
  display: inline-flex;
  align-items: center;
  box-shadow: 0 4rpx 12rpx rgba(196, 69, 54, 0.3);

  .btn-icon {
    margin-right: 8rpx;
  }
}

// 日记列表
.diary-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.diary-card {
  display: flex;
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  border-left: 6rpx solid #D4A574;

  &:active {
    background: #FAFAFA;
  }
}

.diary-date {
  width: 80rpx;
  text-align: center;
  padding-right: 20rpx;
  border-right: 2rpx solid #F0E6D8;
  margin-right: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.date-day {
  font-size: 48rpx;
  font-weight: bold;
  color: #D4A574;
  display: block;
  line-height: 1;
}

.date-month {
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 8rpx;
  display: block;
}

.diary-content {
  flex: 1;
  min-width: 0;
}

.diary-text {
  font-size: 28rpx;
  color: #4A4A4A;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.diary-images {
  display: flex;
  gap: 8rpx;
  margin-top: 16rpx;
}

.diary-img {
  width: 100rpx;
  height: 100rpx;
  border-radius: 12rpx;
}

.diary-meta {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
}

.diary-mood {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.diary-time {
  font-size: 24rpx;
  color: #A0A0A0;
}

.diary-actions {
  padding-left: 16rpx;
  display: flex;
  align-items: center;

  .action-btn {
    font-size: 32rpx;
    padding: 8rpx;
    opacity: 0.6;

    &:active {
      opacity: 1;
    }
  }
}

// 浮动按钮
.fab {
  position: fixed;
  right: 32rpx;
  bottom: 140rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(196, 69, 54, 0.4);
  z-index: 100;

  &:active {
    transform: scale(0.92);
  }
}

.fab-icon {
  font-size: 48rpx;
  color: #FFFFFF;
  font-weight: bold;
}
</style>
