<template>
  <view class="page-container">
    <!-- 头部 -->
    <view class="header">
      <text class="title">土味情话生成器</text>
      <text class="subtitle">撩人必备，土到极致~</text>
    </view>

    <!-- 情话展示区 -->
    <view class="quote-display">
      <view class="quote-frame">
        <view class="quote-decor top-left">💕</view>
        <view class="quote-decor top-right">💕</view>
        <view class="quote-content">
          <text class="quote-text">{{ currentQuote }}</text>
          <text class="quote-author">— 玉芬</text>
        </view>
        <view class="quote-decor bottom-left">🌸</view>
        <view class="quote-decor bottom-right">🌸</view>
      </view>

      <!-- 风格选择 -->
      <view class="style-selector">
        <view
          v-for="style in styles"
          :key="style.id"
          class="style-item"
          :class="{ active: currentStyle === style.id }"
          @click="changeStyle(style.id)"
        >
          <text class="style-emoji">{{ style.emoji }}</text>
          <text class="style-name">{{ style.name }}</text>
        </view>
      </view>
    </view>

    <!-- 生成按钮 -->
    <view class="generate-area">
      <view class="btn-generate" @click="generateQuote">
        <text class="btn-icon">🎲</text>
        <text class="btn-text">随机生成</text>
      </view>
    </view>

    <!-- 自定义输入 -->
    <view class="custom-area">
      <view class="section-title">
        <text>✨ 自定义情话</text>
      </view>
      <view class="input-area">
        <input
          v-model="customKeyword"
          class="keyword-input"
          placeholder="输入关键词（如：星星、月亮、糖）"
          maxlength="20"
        />
        <view class="btn-custom" @click="generateCustom">
          <text>生成</text>
        </view>
      </view>
    </view>

    <!-- 收藏列表 -->
    <view class="favorite-area">
      <view class="section-title">
        <text>❤️ 我的收藏</text>
        <text class="count">{{ favorites.length }}条</text>
      </view>

      <view v-if="favorites.length === 0" class="empty-fav">
        <text class="empty-icon">💝</text>
        <text class="empty-text">还没有收藏的情话哦</text>
        <text class="empty-hint">点击情话卡片即可收藏</text>
      </view>

      <view v-else class="fav-list">
        <view
          v-for="(fav, index) in favorites"
          :key="index"
          class="fav-item"
          @click="useQuote(fav.text)"
        >
          <text class="fav-text">{{ fav.text }}</text>
          <view class="fav-action" @click.stop="removeFavorite(index)">
            <text>🗑️</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部操作 -->
    <view class="bottom-actions">
      <view class="action-btn" @click="copyQuote">
        <text class="action-icon">📋</text>
        <text class="action-text">复制</text>
      </view>
      <view class="action-btn" @click="toggleFavorite">
        <text class="action-icon">{{ isFavorited ? '❤️' : '🤍' }}</text>
        <text class="action-text">{{ isFavorited ? '已收藏' : '收藏' }}</text>
      </view>
      <view class="action-btn" @click="shareQuote">
        <text class="action-icon">📤</text>
        <text class="action-text">分享</text>
      </view>
    </view>

    <!-- 提示 -->
    <view class="toast" v-if="showToast">
      <text>{{ toastText }}</text>
    </view>
  </view>
</template>

<script>
const QUOTES_BY_STYLE = {
  classic: [
    '你知道你和星星的区别吗？星星在天上，你在我心里。',
    '我觉得你今天有点怪。怪好看的。',
    '你知道我最喜欢什么酒吗？和你的天长地久。',
    '你猜我喜欢什么制服？被你制服。',
    '你知道你和猴子的区别吗？猴子住在山洞里，你住在我心里。',
    '你累不累啊？你都在我脑海里跑了一天了。',
    '你知道我为什么感冒了吗？因为对你完全没有抵抗力。',
    '你猜我的心在哪边？左边。不对，在你那边。',
    '你知道你和月亮的区别吗？月亮照亮黑夜，你照亮我的心。',
    '我怀疑你是土。为什么？因为你是我的地心引力。'
  ],
  foodie: [
    '你是我的优乐美，这样我就可以把你捧在手心了。',
    '你知道你像什么吗？像我的下酒菜，越看越有味。',
    '你是方便面吗？怎么我一见到你就想泡。',
    '你是什么糖？我的喜糖。',
    '你知道我想吃什么面吗？你的心里面。',
    '你是热可可吗？让我心里暖暖的。',
    '你是奶茶吗？甜得让我上瘾。',
    '你是火锅吗？让我欲罢不能。',
    '你是一日三餐吗？因为我离不开你。',
    '你是冰淇淋吗？让我想舔一口。'
  ],
  punny: [
    '我身体很好，可以扛米袋，扛煤气，就是扛不住想你。',
    '你能不能走路看着点？非要撞在我心上。',
    '我房租到期了，可以住你心里吗？',
    '你知道我的缺点是什么吗？缺点你。',
    '你是什么血型？方形？不对，你是我的理想型。',
    '我这个人不做作的，就是喜欢你。',
    '你有没有闻到什么烧焦的味道？那是我的心在为你燃烧。',
    '你知道我为什么怕你吗？因为我怕老婆。',
    '你叫什么名字？我要记在户口本上。',
    '我对你的爱就像拖拉机上山，轰轰烈烈。'
  ],
  rural: [
    '咱们村花就是好看，比城里人还好看。',
    '我家的地，你随便踩，反正都是你的。',
    '你看那玉米棒子，没你甜。',
    '你比俺家的老母鸡还能让我高兴。',
    '我想和你一起种地，种到天荒地老。',
    '你是俺村的骄傲，俺心里的宝。',
    '我想牵着你的手，从村头走到村尾。',
    '俺没啥文化，就知道稀罕你。',
    '你就是俺的菜，俺的田，俺的全部。',
    '咱们一起过日子吧，我负责种地，你负责貌美如花。'
  ]
}

export default {
  data() {
    return {
      currentQuote: '点击下方按钮，生成你的专属土味情话~',
      currentStyle: 'classic',
      customKeyword: '',
      favorites: [],
      showToast: false,
      toastText: '',

      styles: [
        { id: 'classic', name: '经典', emoji: '💫' },
        { id: 'foodie', name: '吃货', emoji: '🍰' },
        { id: 'punny', name: '谐音', emoji: '🎭' },
        { id: 'rural', name: '乡村', emoji: '🌾' }
      ]
    }
  },
  computed: {
    isFavorited() {
      return this.favorites.some(f => f.text === this.currentQuote)
    }
  },
  onLoad() {
    this.loadFavorites()
  },
  methods: {
    generateQuote() {
      const quotes = QUOTES_BY_STYLE[this.currentStyle]
      const randomIndex = Math.floor(Math.random() * quotes.length)
      this.currentQuote = quotes[randomIndex]
    },

    changeStyle(styleId) {
      this.currentStyle = styleId
      this.generateQuote()
    },

    generateCustom() {
      if (!this.customKeyword.trim()) {
        this.showTips('请先输入关键词哦~')
        return
      }

      const templates = [
        `你知道${this.customKeyword}和你有什么关系吗？没有关系，我就是想借机跟你搭话。`,
        `你是${this.customKeyword}吗？因为你让我的世界都亮了。`,
        `我不要${this.customKeyword}，我只要你。`,
        `你比${this.customKeyword}还让我心动。`,
        `我对${this.customKeyword}没兴趣，我对你有兴趣。`,
        `你知道${this.customKeyword}代表什么吗？代表我对你的喜欢数不清。`,
        `${this.customKeyword}再好，也不如你。`,
        `我想和你一起看${this.customKeyword}，看一辈子。`
      ]

      const randomIndex = Math.floor(Math.random() * templates.length)
      this.currentQuote = templates[randomIndex]
    },

    useQuote(text) {
      this.currentQuote = text
      this.showTips('已选用这条情话')
    },

    copyQuote() {
      uni.setClipboardData({
        data: this.currentQuote,
        success: () => {
          this.showTips('已复制到剪贴板')
        }
      })
    },

    toggleFavorite() {
      const index = this.favorites.findIndex(f => f.text === this.currentQuote)
      if (index > -1) {
        this.favorites.splice(index, 1)
        this.showTips('已取消收藏')
      } else {
        this.favorites.unshift({
          text: this.currentQuote,
          time: Date.now()
        })
        this.showTips('收藏成功')
      }
      this.saveFavorites()
    },

    removeFavorite(index) {
      this.favorites.splice(index, 1)
      this.saveFavorites()
      this.showTips('已删除')
    },

    shareQuote() {
      uni.showToast({
        title: '分享功能开发中~',
        icon: 'none'
      })
    },

    loadFavorites() {
      const saved = uni.getStorageSync('loveQuotesFavorites')
      if (saved) {
        this.favorites = saved
      }
    },

    saveFavorites() {
      uni.setStorageSync('loveQuotesFavorites', this.favorites)
    },

    showTips(text) {
      this.toastText = text
      this.showToast = true
      setTimeout(() => {
        this.showToast = false
      }, 1500)
    }
  }
}
</script>

<style scoped>
.page-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF0F5 0%, #FFE4E1 100%);
  padding-bottom: 160rpx;
}

/* 头部 */
.header {
  padding: 40rpx 32rpx;
  text-align: center;
}

.title {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #C44536;
  letter-spacing: 4rpx;
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: #D4A574;
  margin-top: 8rpx;
}

/* 情话展示 */
.quote-display {
  padding: 0 32rpx;
}

.quote-frame {
  background: #FFF;
  border-radius: 24rpx;
  padding: 48rpx 32rpx;
  position: relative;
  box-shadow: 0 8rpx 32rpx rgba(196, 69, 54, 0.1);
  border: 3rpx solid #FFE4E1;
}

.quote-decor {
  position: absolute;
  font-size: 32rpx;
  opacity: 0.6;
}

.top-left { top: 20rpx; left: 20rpx; }
.top-right { top: 20rpx; right: 20rpx; }
.bottom-left { bottom: 20rpx; left: 20rpx; }
.bottom-right { bottom: 20rpx; right: 20rpx; }

.quote-content {
  text-align: center;
  padding: 20rpx;
}

.quote-text {
  display: block;
  font-size: 34rpx;
  color: #5D4E37;
  line-height: 1.8;
  font-weight: 500;
}

.quote-author {
  display: block;
  font-size: 26rpx;
  color: #D4A574;
  margin-top: 24rpx;
  font-style: italic;
}

/* 风格选择 */
.style-selector {
  display: flex;
  justify-content: center;
  gap: 16rpx;
  margin-top: 24rpx;
}

.style-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 24rpx;
  background: #FFF;
  border-radius: 16rpx;
  border: 2rpx solid #FFE4E1;
  transition: all 0.2s;
}

.style-item.active {
  background: #C44536;
  border-color: #C44536;
}

.style-item.active .style-emoji,
.style-item.active .style-name {
  color: #FFF;
}

.style-emoji {
  font-size: 32rpx;
}

.style-name {
  font-size: 22rpx;
  color: #5D4E37;
  margin-top: 4rpx;
}

/* 生成按钮 */
.generate-area {
  padding: 32rpx;
}

.btn-generate {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  background: linear-gradient(135deg, #C44536, #E8A598);
  padding: 28rpx;
  border-radius: 48rpx;
  box-shadow: 0 8rpx 24rpx rgba(196, 69, 54, 0.3);
}

.btn-generate:active {
  transform: scale(0.98);
}

.btn-icon {
  font-size: 36rpx;
}

.btn-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #FFF;
}

/* 自定义输入 */
.custom-area {
  padding: 0 32rpx;
  margin-bottom: 32rpx;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.section-title text {
  font-size: 30rpx;
  font-weight: 600;
  color: #5D4E37;
}

.count {
  font-size: 24rpx;
  color: #C44536;
}

.input-area {
  display: flex;
  gap: 16rpx;
}

.keyword-input {
  flex: 1;
  background: #FFF;
  border-radius: 16rpx;
  padding: 20rpx 24rpx;
  font-size: 28rpx;
  border: 2rpx solid #FFE4E1;
}

.btn-custom {
  background: #D4A574;
  padding: 0 32rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
}

.btn-custom text {
  font-size: 28rpx;
  font-weight: 600;
  color: #FFF;
}

/* 收藏列表 */
.favorite-area {
  padding: 0 32rpx;
}

.empty-fav {
  background: #FFF;
  border-radius: 20rpx;
  padding: 48rpx;
  text-align: center;
  border: 2rpx dashed #FFE4E1;
}

.empty-icon {
  display: block;
  font-size: 64rpx;
  margin-bottom: 16rpx;
}

.empty-text {
  display: block;
  font-size: 28rpx;
  color: #5D4E37;
}

.empty-hint {
  display: block;
  font-size: 24rpx;
  color: #A0A0A0;
  margin-top: 8rpx;
}

.fav-list {
  max-height: 400rpx;
  overflow-y: auto;
}

.fav-item {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 16rpx;
  padding: 20rpx 24rpx;
  margin-bottom: 12rpx;
  border: 2rpx solid #FFE4E1;
}

.fav-text {
  flex: 1;
  font-size: 26rpx;
  color: #5D4E37;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fav-action {
  padding: 8rpx 16rpx;
}

/* 底部操作 */
.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: #FFF;
  padding: 24rpx 32rpx;
  box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.05);
}

.action-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8rpx;
}

.action-icon {
  font-size: 40rpx;
}

.action-text {
  font-size: 24rpx;
  color: #5D4E37;
}

/* 提示 */
.toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(93, 78, 55, 0.85);
  padding: 24rpx 48rpx;
  border-radius: 40rpx;
  z-index: 100;
}

.toast text {
  font-size: 28rpx;
  color: #FFF;
}
</style>
