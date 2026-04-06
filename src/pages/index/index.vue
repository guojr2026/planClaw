<template>
  <view class="page">
    <!-- 音乐控制按钮 -->
      <view class="music-btn" @click="toggleMusic">
        <text class="music-icon">{{ isPlaying ? '🎵' : '🔇' }}</text>
      </view>

    <!-- 顶部用户区域 -->
    <view class="header-layer">
      <view class="header-bg"></view>
      <view class="header-content">
        <view class="user-row">
          <view class="avatar-box">
            <open-data type="userAvatarUrl" class="avatar"></open-data>
          </view>
          <view class="user-text">
            <view class="slogan-box">
              <text class="slogan-main">真实</text>
              <text class="slogan-highlight">比</text>
              <text class="slogan-main">不完美</text>
              <text class="slogan-main">更重要</text>
            </view>
          </view>
          <view class="date-box">
            <text class="date-day">{{ dateInfo.day }}</text>
            <text class="date-month">{{ dateInfo.month }}月</text>
            <view class="date-week-wrap">
              <text class="date-week">{{ dateInfo.weekday }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 主内容区 -->
    <view class="content-layer">
      <!-- 今日挑战 -->
      <view class="section challenge-layer" @click="navigateTo('/pages/diary/challenge/challenge')">
        <view class="challenge-header">
          <view class="challenge-badge">
            <text class="badge-icon">✨</text>
            <text class="badge-text">今日挑战</text>
          </view>
          <view class="challenge-action">
            <text class="action-text">去完成</text>
            <text class="action-arrow">›</text>
          </view>
        </view>
        <view class="challenge-body">
          <text class="challenge-title">{{ todayChallenge }}</text>
        </view>
        <view class="challenge-footer">
          <text class="challenge-tag"># 土味</text>
          <text class="challenge-tag"># 接地气</text>
        </view>
      </view>

      <!-- 玉芬生成器 -->
      <view class="section generator-layer">
        <view class="layer-header">
          <view class="layer-title-bar">
            <text class="layer-icon">✨</text>
            <text class="layer-title">玉芬生成器</text>
          </view>
          <text class="layer-desc">一键变身，土味满满</text>
        </view>
        <view class="func-grid">
          <view class="func-item func-pink" @click="navigateTo('/pages/generator/avatar/avatar')">
            <view class="func-icon-box">
              <view class="icon-avatar">
                <text class="icon-hat">👒</text>
                <text class="icon-face">😊</text>
              </view>
            </view>
            <view class="func-text">
              <text class="func-name">形象定制</text>
              <text class="func-label">变身村花</text>
            </view>
          </view>
          <view class="func-item func-blue" @click="navigateTo('/pages/generator/quote/quote')">
            <view class="func-icon-box">
              <view class="icon-quote">
                <text class="icon-bubble">💭</text>
                <text class="icon-spark">✨</text>
              </view>
            </view>
            <view class="func-text">
              <text class="func-name">语录生成</text>
              <text class="func-label">土味金句</text>
            </view>
          </view>
          <view class="func-item func-green" @click="navigateTo('/pages/generator/poster/poster')">
            <view class="func-icon-box">
              <view class="icon-poster">
                <text class="icon-frame">🖼️</text>
                <text class="icon-flower">🌸</text>
              </view>
            </view>
            <view class="func-text">
              <text class="func-name">海报制作</text>
              <text class="func-label">复古风</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 互动游戏 -->
      <view class="section game-layer">
        <view class="layer-header">
          <view class="layer-title-bar">
            <text class="layer-icon">🎮</text>
            <text class="layer-title">互动游戏</text>
          </view>
          <text class="layer-desc">放松一下，玩点有趣的</text>
        </view>
        <view class="game-grid">
          <view class="game-card" @click="navigateTo('/pages/game/dressup/dressup')">
            <view class="game-icon-wrap coral">
              <text class="game-icon">👗</text>
            </view>
            <view class="game-info">
              <text class="game-name">穿搭大赛</text>
              <text class="game-desc">搭配最玉芬造型</text>
            </view>
            <text class="game-arrow">›</text>
          </view>
          <view class="game-card" @click="navigateTo('/pages/game/quiz/quiz')">
            <view class="game-icon-wrap purple">
              <text class="game-icon">📚</text>
            </view>
            <view class="game-info">
              <text class="game-name">年代问答</text>
              <text class="game-desc">90年代记忆测试</text>
            </view>
            <text class="game-arrow">›</text>
          </view>
          <view class="game-card" @click="navigateTo('/pages/game/loveline/loveline')">
            <view class="game-icon-wrap rose">
              <text class="game-icon">💕</text>
            </view>
            <view class="game-info">
              <text class="game-name">土味情话</text>
              <text class="game-desc">撩人必备神器</text>
            </view>
            <text class="game-arrow">›</text>
          </view>
        </view>
      </view>

      <!-- 虚拟养成 -->
      <view class="section pet-layer" @click="navigateTo('/pages/pet/index/index')">
        <view class="pet-card">
          <view class="pet-left">
            <view class="pet-avatar">
              <text class="pet-emoji">👩‍🌾</text>
            </view>
            <view class="pet-info">
              <text class="pet-name">虚拟玉芬养成</text>
              <text class="pet-desc">领养专属玉芬，完成任务解锁装扮</text>
            </view>
          </view>
          <view class="pet-action">
            <text class="pet-btn">立即体验</text>
          </view>
        </view>
      </view>

      <!-- 热门话题 -->
      <view class="section topic-layer">
        <view class="layer-header">
          <view class="layer-title-bar">
            <text class="layer-icon">🔥</text>
            <text class="layer-title">热门话题</text>
          </view>
          <text class="layer-more" @click="navigateTo('/pages/community/square/square')">更多 ›</text>
        </view>
        <view class="topic-list">
          <view
            v-for="(topic, index) in hotTopics"
            :key="topic.id"
            class="topic-row"
            @click="navigateTo('/pages/community/topic/topic?id=' + topic.id)"
          >
            <view class="topic-rank" :class="getRankClass(index)">
              <text>{{ index + 1 }}</text>
            </view>
            <text class="topic-hash">#</text>
            <text class="topic-name">{{ topic.name }}</text>
            <text class="topic-count">{{ topic.count }}人参与</text>
          </view>
        </view>
      </view>

      <!-- 底部 -->
      <view class="footer-layer">
        <text class="footer-text">🌻 记录生活的烟火气 🌻</text>
      </view>
    </view>
  </view>
</template>

<script>
const CHALLENGES = [
  '今天做了什么接地气的事',
  '用玉芬体说一句话',
  '分享一张土味照片',
  '回忆一件童年趣事',
  '用表情包发个朋友圈',
  '讲个土味情话',
  '做个复古造型',
  '分享你的村花时刻',
  '记录今天的烟火气',
  '用方言说句话'
]

const HOT_TOPICS = [
  { id: 1, name: '玉芬的日常', count: 1234 },
  { id: 2, name: '土到极致就是潮', count: 892 },
  { id: 3, name: '那些年的回忆', count: 678 },
  { id: 4, name: '玉芬语录大赏', count: 556 }
]

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

export default {
  data() {
    return {
      todayChallenge: '',
      hotTopics: HOT_TOPICS,
      dateInfo: {
        month: 1,
        day: 1,
        weekday: '周一'
      },
      isPlaying: false,
      bgMusic: null
    }
  },
  onLoad() {
    this.initData()
    this.initMusic()
  },
  onUnload() {
    if (this.bgMusic) {
      this.bgMusic.destroy()
    }
  },
  methods: {
    initData() {
      const today = new Date()
      const dayIndex = today.getDate() % CHALLENGES.length
      this.todayChallenge = CHALLENGES[dayIndex]
      this.dateInfo = {
        month: today.getMonth() + 1,
        day: today.getDate(),
        weekday: WEEKDAYS[today.getDay()]
      }
    },
    initMusic() {
      this.bgMusic = uni.createInnerAudioContext()
      this.bgMusic.src = '/static/audio/yufen.mp3'
      this.bgMusic.loop = true
      this.bgMusic.volume = 0.5

      this.bgMusic.onCanplay(() => {
        this.bgMusic.play()
        this.isPlaying = true
      })

      this.bgMusic.onError((res) => {
        console.log('音乐播放失败', res)
        this.isPlaying = false
      })
    },
    toggleMusic() {
      if (!this.bgMusic) return

      if (this.isPlaying) {
        this.bgMusic.pause()
        this.isPlaying = false
      } else {
        this.bgMusic.play()
        this.isPlaying = true
      }
    },
    navigateTo(url) {
      uni.navigateTo({ url })
    },
    getRankClass(index) {
      if (index === 0) return 'gold'
      if (index === 1) return 'silver'
      if (index === 2) return 'bronze'
      return ''
    }
  }
}
</script>

<style scoped>
/* ========== 页面基础 ========== */
.page {
  min-height: 100vh;
  background: #F5F0E8;
}

/* ========== 音乐控制按钮 ========== */
.music-btn {
  position: fixed;
  top: 32rpx;
  right: 32rpx;
  width: 72rpx;
  height: 72rpx;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.15);
  z-index: 100;
  transition: transform 0.3s ease;
}

.music-btn:active {
  transform: scale(0.9);
}

.music-btn.playing {
  animation: musicRotate 3s linear infinite;
}

.music-icon {
  font-size: 36rpx;
}

@keyframes musicRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ========== 顶部用户层 ========== */
.header-layer {
  position: relative;
  height: 280rpx;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #D4A574 0%, #E8C9A8 50%, #F5E6D3 100%);
  border-radius: 0 0 60rpx 60rpx;
}

.header-content {
  position: relative;
  z-index: 1;
  padding: 80rpx 32rpx 32rpx;
}

.user-row {
  display: flex;
  align-items: center;
  gap: 20rpx;
}

.avatar-box {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  padding: 6rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.avatar-box .avatar {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
}

.user-text {
  flex: 1;
  padding: 0 20rpx;
}

.slogan-box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8rpx;
}

.slogan-main {
  font-size: 36rpx;
  font-weight: 800;
  color: #FFFFFF;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.5);
  letter-spacing: 2rpx;
}

.slogan-highlight {
  font-size: 28rpx;
  font-weight: 600;
  color: #FFE8D0;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.5);
}

.date-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(255, 255, 255, 0.95);
  padding: 16rpx 24rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.15);
  min-width: 100rpx;
}

.date-day {
  font-size: 48rpx;
  font-weight: 900;
  color: #C44536;
  line-height: 1;
}

.date-month {
  font-size: 22rpx;
  font-weight: 600;
  color: #D4A574;
  margin-top: 4rpx;
}

.date-week-wrap {
  margin-top: 8rpx;
  background: linear-gradient(135deg, #D4A574, #E8C9A8);
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
}

.date-week {
  font-size: 20rpx;
  font-weight: 600;
  color: #FFF;
}

/* ========== 内容层 ========== */
.content-layer {
  padding: 0 24rpx 32rpx;
  margin-top: -40rpx;
  position: relative;
  z-index: 2;
}

/* ========== 通用板块样式 ========== */
.section {
  background: #FFF;
  border-radius: 24rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 24rpx rgba(93, 78, 55, 0.08);
  overflow: hidden;
}

.layer-header {
  padding: 28rpx 24rpx 20rpx;
  border-bottom: 1rpx solid #F5F0E8;
}

.layer-title-bar {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.layer-icon {
  font-size: 28rpx;
}

.layer-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #4A4A4A;
}

.layer-desc {
  display: block;
  font-size: 24rpx;
  color: #A0A0A0;
  margin-top: 8rpx;
  margin-left: 36rpx;
}

.layer-more {
  position: absolute;
  right: 24rpx;
  top: 32rpx;
  font-size: 24rpx;
  color: #C44536;
}

/* ========== 今日挑战层 ========== */
.challenge-layer {
  background: #FFF;
  border-radius: 24rpx;
  overflow: hidden;
}

.challenge-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 24rpx 16rpx;
}

.challenge-badge {
  display: flex;
  align-items: center;
  gap: 8rpx;
  background: linear-gradient(135deg, #FFE8E0, #FFD8CC);
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
}

.badge-icon {
  font-size: 24rpx;
}

.badge-text {
  font-size: 26rpx;
  font-weight: 600;
  color: #C44536;
}

.challenge-action {
  display: flex;
  align-items: center;
  gap: 4rpx;
  background: #C44536;
  padding: 10rpx 24rpx;
  border-radius: 24rpx;
}

.action-text {
  font-size: 24rpx;
  font-weight: 600;
  color: #FFF;
}

.action-arrow {
  font-size: 28rpx;
  color: #FFF;
}

.challenge-body {
  padding: 0 24rpx 16rpx;
}

.challenge-title {
  display: block;
  font-size: 32rpx;
  font-weight: 600;
  color: #4A4A4A;
  line-height: 1.5;
}

.challenge-footer {
  display: flex;
  gap: 16rpx;
  padding: 0 24rpx 24rpx;
}

.challenge-tag {
  font-size: 22rpx;
  color: #8B7355;
  background: #F5F0E8;
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
}

/* ========== 玉芬生成器层 ========== */
.generator-layer {
  padding-bottom: 24rpx;
}

.func-grid {
  display: flex;
  flex-direction: row;
  padding: 8rpx 16rpx;
  gap: 12rpx;
}

.func-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 12rpx;
  border-radius: 16rpx;
  transition: transform 0.2s;
}

.func-item:active {
  transform: scale(0.96);
}

.func-pink {
  background: linear-gradient(135deg, #FFE8EC 0%, #FFD6DD 100%);
}

.func-blue {
  background: linear-gradient(135deg, #E8F4FC 0%, #D6ECF7 100%);
}

.func-green {
  background: linear-gradient(135deg, #E8F8EC 0%, #D6F4DC 100%);
}

.func-icon-box {
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  position: relative;
}

.icon-avatar {
  position: relative;
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-hat {
  position: absolute;
  top: -12rpx;
  font-size: 28rpx;
  transform: rotate(-15deg);
}

.icon-face {
  font-size: 36rpx;
}

.icon-quote {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-bubble {
  font-size: 40rpx;
}

.icon-spark {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  font-size: 18rpx;
}

.icon-poster {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-frame {
  font-size: 36rpx;
}

.icon-flower {
  position: absolute;
  bottom: -4rpx;
  right: -4rpx;
  font-size: 18rpx;
}

.func-text {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.func-name {
  font-size: 26rpx;
  font-weight: 700;
  color: #4A4A4A;
}

.func-label {
  font-size: 20rpx;
  color: #8B7355;
  margin-top: 4rpx;
}

.func-arrow {
  display: none;
}

/* ========== 互动游戏层 ========== */
.game-layer {
  padding-bottom: 8rpx;
}

.game-grid {
  padding: 8rpx 16rpx;
}

.game-card {
  display: flex;
  align-items: center;
  padding: 20rpx 16rpx;
  background: #FAF8F5;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
}

.game-card:active {
  background: #F5F0E8;
}

.game-card:last-child {
  margin-bottom: 16rpx;
}

.game-icon-wrap {
  width: 72rpx;
  height: 72rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
}

.game-icon-wrap.coral { background: linear-gradient(135deg, #FFE8E0, #FFD8CC); }
.game-icon-wrap.purple { background: linear-gradient(135deg, #F4E8FC, #ECD6F7); }
.game-icon-wrap.rose { background: linear-gradient(135deg, #FCE8F4, #F7D6EC); }

.game-icon {
  font-size: 36rpx;
}

.game-info {
  flex: 1;
}

.game-name {
  display: block;
  font-size: 28rpx;
  font-weight: 600;
  color: #4A4A4A;
}

.game-desc {
  display: block;
  font-size: 22rpx;
  color: #A0A0A0;
  margin-top: 4rpx;
}

.game-arrow {
  font-size: 32rpx;
  color: #D4A574;
  font-weight: 600;
}

/* ========== 虚拟养成层 ========== */
.pet-layer {
  padding: 0;
  background: linear-gradient(135deg, #7BA087 0%, #9CB8A5 100%);
}

.pet-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
}

.pet-left {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.pet-avatar {
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pet-emoji {
  font-size: 44rpx;
}

.pet-info {
  display: flex;
  flex-direction: column;
}

.pet-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #FFF;
}

.pet-desc {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 4rpx;
}

.pet-btn {
  font-size: 24rpx;
  font-weight: 600;
  color: #7BA087;
  background: #FFF;
  padding: 12rpx 28rpx;
  border-radius: 24rpx;
}

/* ========== 热门话题层 ========== */
.topic-layer {
  position: relative;
  padding-bottom: 8rpx;
}

.topic-list {
  padding: 8rpx 16rpx 16rpx;
}

.topic-row {
  display: flex;
  align-items: center;
  padding: 16rpx 12rpx;
  background: #FAF8F5;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
}

.topic-row:active {
  background: #F5F0E8;
}

.topic-rank {
  width: 40rpx;
  height: 40rpx;
  border-radius: 10rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12rpx;
  background: #E8E8E8;
}

.topic-rank text {
  font-size: 22rpx;
  font-weight: 700;
  color: #A0A0A0;
}

.topic-rank.gold { background: linear-gradient(135deg, #FFD700, #F0C000); }
.topic-rank.gold text { color: #FFF; }
.topic-rank.silver { background: linear-gradient(135deg, #C8C8C8, #B0B0B0); }
.topic-rank.silver text { color: #FFF; }
.topic-rank.bronze { background: linear-gradient(135deg, #D4A574, #C09060); }
.topic-rank.bronze text { color: #FFF; }

.topic-hash {
  font-size: 28rpx;
  font-weight: 700;
  color: #C44536;
  margin-right: 4rpx;
}

.topic-name {
  flex: 1;
  font-size: 28rpx;
  font-weight: 500;
  color: #4A4A4A;
}

.topic-count {
  font-size: 22rpx;
  color: #A0A0A0;
}

/* ========== 底部 ========== */
.footer-layer {
  text-align: center;
  padding: 40rpx 0 60rpx;
}

.footer-text {
  font-size: 24rpx;
  color: #A0A0A0;
  letter-spacing: 2rpx;
}
</style>
