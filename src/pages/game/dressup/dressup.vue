<template>
  <view class="page-container">
    <!-- 头部 -->
    <view class="header">
      <text class="title">玉芬穿搭大赛</text>
      <text class="subtitle">搭配最玉芬的造型~</text>
    </view>

    <!-- 模特展示区 -->
    <view class="model-area">
      <view class="model-frame">
        <!-- 身体 -->
        <view class="model-body">
          <!-- 头部 -->
          <view class="model-head" :style="{ background: skinColors[currentSkin] }">
            <view class="hair" :style="{ background: hairColors[currentHair].color }"></view>
            <view class="face">
              <view class="eyes">
                <text class="eye">◕</text>
                <text class="eye">◕</text>
              </view>
              <view class="mouth">{{ currentMouth }}</view>
            </view>
            <view v-if="currentAccessory === 'glasses'" class="glasses">👓</view>
            <view v-if="currentAccessory === 'sunglasses'" class="sunglasses">🕶️</view>
          </view>
          <!-- 上衣 -->
          <view class="top" :style="{ background: topColors[currentTop] }">
            <view v-if="currentTop === 'floral'" class="pattern floral">🌸</view>
            <view v-if="currentTop === 'checkered'" class="pattern checkered">▓▓</view>
            <view v-if="currentTop === 'stripe'" class="pattern stripe">≡</view>
          </view>
          <!-- 下装 -->
          <view class="bottom" :style="{ background: bottomColors[currentBottom] }"></view>
          <!-- 鞋子 -->
          <view class="shoes">
            <view class="shoe left" :style="{ background: shoeColors[currentShoes] }"></view>
            <view class="shoe right" :style="{ background: shoeColors[currentShoes] }"></view>
          </view>
        </view>
      </view>

      <!-- 评分展示 -->
      <view class="score-display">
        <text class="score-label">玉芬指数</text>
        <view class="score-bar">
          <view class="score-fill" :style="{ width: yufenScore + '%' }"></view>
        </view>
        <text class="score-value">{{ yufenScore }}分</text>
      </view>
    </view>

    <!-- 搭配选择区 -->
    <view class="customize-area">
      <!-- 发型选择 -->
      <view class="option-section">
        <text class="option-title">💇 发型</text>
        <scroll-view scroll-x class="option-list">
          <view
            v-for="(hair, key) in hairColors"
            :key="key"
            class="option-item"
            :class="{ active: currentHair === key }"
            @click="currentHair = key"
          >
            <view class="hair-preview" :style="{ background: hair.color }"></view>
            <text class="option-name">{{ hair.name }}</text>
          </view>
        </scroll-view>
      </view>

      <!-- 上衣选择 -->
      <view class="option-section">
        <text class="option-title">👕 上衣</text>
        <scroll-view scroll-x class="option-list">
          <view
            v-for="(color, key) in topColors"
            :key="key"
            class="option-item"
            :class="{ active: currentTop === key }"
            @click="currentTop = key"
          >
            <view class="cloth-preview" :style="{ background: color }">
              <text v-if="key === 'floral'" class="preview-pattern">🌸</text>
              <text v-if="key === 'checkered'" class="preview-pattern">▦</text>
            </view>
            <text class="option-name">{{ topNames[key] }}</text>
          </view>
        </scroll-view>
      </view>

      <!-- 下装选择 -->
      <view class="option-section">
        <text class="option-title">👖 下装</text>
        <scroll-view scroll-x class="option-list">
          <view
            v-for="(color, key) in bottomColors"
            :key="key"
            class="option-item"
            :class="{ active: currentBottom === key }"
            @click="currentBottom = key"
          >
            <view class="cloth-preview" :style="{ background: color }"></view>
            <text class="option-name">{{ bottomNames[key] }}</text>
          </view>
        </scroll-view>
      </view>

      <!-- 配饰选择 -->
      <view class="option-section">
        <text class="option-title">🎀 配饰</text>
        <scroll-view scroll-x class="option-list">
          <view
            v-for="(acc, key) in accessories"
            :key="key"
            class="option-item"
            :class="{ active: currentAccessory === key }"
            @click="currentAccessory = key"
          >
            <text class="acc-icon">{{ acc.icon }}</text>
            <text class="option-name">{{ acc.name }}</text>
          </view>
        </scroll-view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-area">
      <view class="btn-random" @click="randomOutfit">
        <text>🎲 随机搭配</text>
      </view>
      <view class="btn-save" @click="saveOutfit">
        <text>📷 保存造型</text>
      </view>
    </view>

    <!-- 评语弹窗 -->
    <view v-if="showComment" class="comment-modal" @click="showComment = false">
      <view class="comment-content" @click.stop>
        <text class="comment-title">{{ commentTitle }}</text>
        <text class="comment-text">{{ commentText }}</text>
        <view class="comment-close">
          <text>点击任意处关闭</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      // 当前选择
      currentSkin: 'warm',
      currentHair: 'blackPerm',
      currentTop: 'floral',
      currentBottom: 'widePants',
      currentShoes: 'cloth',
      currentAccessory: 'none',
      currentMouth: '‿',

      // 肤色选项
      skinColors: {
        warm: '#FFE4C4',
        fair: '#FFF5EE',
        wheat: '#DEB887'
      },

      // 发型选项
      hairColors: {
        blackPerm: { color: '#2C1810', name: '黑色烫发' },
        brownWave: { color: '#8B4513', name: '棕色波浪' },
        redBun: { color: '#8B0000', name: '红色丸子头' },
        blondeStraight: { color: '#DAA520', name: '金色直发' },
        grayShort: { color: '#696969', name: '灰色短发' }
      },

      // 上衣选项
      topColors: {
        floral: '#FFB6C1',
        checkered: '#CD5C5C',
        stripe: '#4169E1',
        solid: '#228B22',
        retro: '#DAA520'
      },
      topNames: {
        floral: '碎花衬衫',
        checkered: '格子外套',
        stripe: '条纹T恤',
        solid: '纯色卫衣',
        retro: '复古针织'
      },

      // 下装选项
      bottomColors: {
        widePants: '#4A4A4A',
        jeans: '#1E90FF',
        skirt: '#FF69B4',
        shorts: '#F4A460',
        leggings: '#2F4F4F'
      },
      bottomNames: {
        widePants: '阔腿裤',
        jeans: '牛仔裤',
        skirt: '碎花裙',
        shorts: '工装短裤',
        leggings: '健美裤'
      },

      // 鞋子选项
      shoeColors: {
        cloth: '#FFFFFF',
        leather: '#8B4513',
        sneaker: '#FF6347',
        sandal: '#D2691E',
        boot: '#000000'
      },
      shoeNames: {
        cloth: '布鞋',
        leather: '皮鞋',
        sneaker: '运动鞋',
        sandal: '凉鞋',
        boot: '靴子'
      },

      // 配饰选项
      accessories: {
        none: { icon: '❌', name: '无' },
        glasses: { icon: '👓', name: '老花镜' },
        sunglasses: { icon: '🕶️', name: '墨镜' },
        headband: { icon: '🎀', name: '发箍' },
        earrings: { icon: '💎', name: '耳环' },
        scarf: { icon: '🧣', name: '丝巾' },
        watch: { icon: '⌚', name: '手表' }
      },

      // 评语
      showComment: false,
      commentTitle: '',
      commentText: ''
    }
  },
  computed: {
    yufenScore() {
      let score = 50 // 基础分

      // 发型加分项
      const hairBonus = {
        blackPerm: 15,
        brownWave: 10,
        redBun: 20,
        blondeStraight: 5,
        grayShort: 8
      }
      score += hairBonus[this.currentHair] || 0

      // 上衣加分项（碎花和格子最玉芬）
      const topBonus = {
        floral: 20,
        checkered: 18,
        stripe: 8,
        solid: 5,
        retro: 15
      }
      score += topBonus[this.currentTop] || 0

      // 下装加分项
      const bottomBonus = {
        widePants: 15,
        jeans: 8,
        skirt: 12,
        shorts: 5,
        leggings: 10
      }
      score += bottomBonus[this.currentBottom] || 0

      // 配饰加分
      const accBonus = {
        none: 0,
        glasses: 15,
        sunglasses: 8,
        headband: 12,
        earrings: 10,
        scarf: 18,
        watch: 5
      }
      score += accBonus[this.currentAccessory] || 0

      return Math.min(100, Math.max(0, score))
    }
  },
  methods: {
    randomOutfit() {
      const hairKeys = Object.keys(this.hairColors)
      const topKeys = Object.keys(this.topColors)
      const bottomKeys = Object.keys(this.bottomColors)
      const shoeKeys = Object.keys(this.shoeColors)
      const accKeys = Object.keys(this.accessories)

      this.currentHair = hairKeys[Math.floor(Math.random() * hairKeys.length)]
      this.currentTop = topKeys[Math.floor(Math.random() * topKeys.length)]
      this.currentBottom = bottomKeys[Math.floor(Math.random() * bottomKeys.length)]
      this.currentShoes = shoeKeys[Math.floor(Math.random() * shoeKeys.length)]
      this.currentAccessory = accKeys[Math.floor(Math.random() * accKeys.length)]

      this.showRandomComment()
    },

    showRandomComment() {
      const comments = [
        { title: '哎呀不错哦~', text: '这个搭配有点东西，村口大妈看了都说好！' },
        { title: '玉芬本芬！', text: '这不就是我们玉芬的日常穿搭嘛，太接地气了！' },
        { title: '时尚轮回~', text: '土到极致就是潮，你这个搭配很有年代感！' },
        { title: '还需要努力', text: '搭配还得再琢磨琢磨，离玉芬标准还差点意思~' },
        { title: '绝了绝了！', text: '这身打扮去赶集绝对是C位！' }
      ]
      const comment = comments[Math.floor(Math.random() * comments.length)]
      this.commentTitle = comment.title
      this.commentText = comment.text
      this.showComment = true
    },

    saveOutfit() {
      if (this.yufenScore >= 80) {
        this.commentTitle = '🏆 玉芬认证！'
        this.commentText = `恭喜你获得${this.yufenScore}分！这个造型太玉芬了，建议保存下来发朋友圈！`
      } else if (this.yufenScore >= 60) {
        this.commentTitle = '👍 还不错！'
        this.commentText = `获得${this.yufenScore}分，有点玉芬的味道了，继续努力！`
      } else {
        this.commentTitle = '💪 加油！'
        this.commentText = `当前${this.yufenScore}分，选点更接地气的搭配试试？`
      }
      this.showComment = true
    }
  }
}
</script>

<style scoped>
.page-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5E8 0%, #FFE4CC 100%);
  padding-bottom: 120rpx;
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
  color: #5D4E37;
  letter-spacing: 4rpx;
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: #8B7355;
  margin-top: 8rpx;
}

/* 模特展示区 */
.model-area {
  padding: 0 32rpx;
}

.model-frame {
  background: #FFF;
  border-radius: 24rpx;
  padding: 40rpx;
  display: flex;
  justify-content: center;
  box-shadow: 0 8rpx 32rpx rgba(93, 78, 55, 0.1);
  border: 3rpx dashed #D4A574;
}

.model-body {
  position: relative;
  width: 200rpx;
}

.model-head {
  width: 120rpx;
  height: 140rpx;
  border-radius: 60rpx 60rpx 50rpx 50rpx;
  margin: 0 auto;
  position: relative;
  border: 4rpx solid rgba(0,0,0,0.1);
}

.hair {
  position: absolute;
  top: -10rpx;
  left: -15rpx;
  right: -15rpx;
  height: 80rpx;
  border-radius: 70rpx 70rpx 0 0;
}

.face {
  position: absolute;
  top: 50rpx;
  left: 0;
  right: 0;
  text-align: center;
}

.eyes {
  display: flex;
  justify-content: center;
  gap: 30rpx;
  font-size: 28rpx;
}

.mouth {
  font-size: 32rpx;
  margin-top: 10rpx;
}

.glasses, .sunglasses {
  position: absolute;
  top: 55rpx;
  left: 50%;
  transform: translateX(-50%);
  font-size: 40rpx;
}

.model-body .top {
  width: 160rpx;
  height: 120rpx;
  margin: 10rpx auto 0;
  border-radius: 20rpx;
  position: relative;
  border: 3rpx solid rgba(0,0,0,0.1);
}

.pattern {
  position: absolute;
  font-size: 24rpx;
}

.floral {
  top: 20rpx;
  left: 20rpx;
}

.checkered, .stripe {
  top: 40rpx;
  left: 50%;
  transform: translateX(-50%);
  font-size: 32rpx;
  opacity: 0.5;
}

.model-body .bottom {
  width: 140rpx;
  height: 100rpx;
  margin: 5rpx auto 0;
  border-radius: 10rpx;
  border: 3rpx solid rgba(0,0,0,0.1);
}

.shoes {
  display: flex;
  justify-content: center;
  gap: 20rpx;
  margin-top: 5rpx;
}

.shoe {
  width: 40rpx;
  height: 25rpx;
  border-radius: 10rpx 10rpx 15rpx 15rpx;
  border: 2rpx solid rgba(0,0,0,0.1);
}

/* 评分展示 */
.score-display {
  margin-top: 24rpx;
  padding: 20rpx 32rpx;
  background: #FFF;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.score-label {
  font-size: 26rpx;
  color: #5D4E37;
  font-weight: 600;
  white-space: nowrap;
}

.score-bar {
  flex: 1;
  height: 16rpx;
  background: #F0E6D8;
  border-radius: 8rpx;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  background: linear-gradient(90deg, #C44536, #E8A598);
  border-radius: 8rpx;
  transition: width 0.3s ease;
}

.score-value {
  font-size: 28rpx;
  color: #C44536;
  font-weight: bold;
  min-width: 80rpx;
  text-align: right;
}

/* 选择区 */
.customize-area {
  padding: 32rpx;
}

.option-section {
  margin-bottom: 28rpx;
}

.option-title {
  display: block;
  font-size: 30rpx;
  font-weight: 600;
  color: #5D4E37;
  margin-bottom: 16rpx;
}

.option-list {
  white-space: nowrap;
}

.option-item {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  margin-right: 20rpx;
  padding: 16rpx;
  background: #FFF;
  border-radius: 16rpx;
  border: 3rpx solid transparent;
  transition: all 0.2s;
}

.option-item.active {
  border-color: #C44536;
  background: #FFF5F0;
}

.hair-preview {
  width: 60rpx;
  height: 40rpx;
  border-radius: 30rpx 30rpx 0 0;
  margin-bottom: 8rpx;
}

.cloth-preview {
  width: 60rpx;
  height: 60rpx;
  border-radius: 10rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8rpx;
}

.preview-pattern {
  font-size: 24rpx;
}

.acc-icon {
  font-size: 48rpx;
  margin-bottom: 8rpx;
}

.option-name {
  font-size: 22rpx;
  color: #5D4E37;
}

/* 操作按钮 */
.action-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24rpx 32rpx;
  background: #FFF;
  display: flex;
  gap: 20rpx;
  box-shadow: 0 -4rpx 20rpx rgba(0,0,0,0.05);
}

.btn-random, .btn-save {
  flex: 1;
  padding: 24rpx;
  border-radius: 40rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 600;
}

.btn-random {
  background: #F5E6D3;
  color: #5D4E37;
}

.btn-save {
  background: linear-gradient(135deg, #C44536, #E8A598);
  color: #FFF;
}

/* 评语弹窗 */
.comment-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.comment-content {
  background: #FFF;
  border-radius: 24rpx;
  padding: 48rpx;
  margin: 32rpx;
  text-align: center;
  border: 4rpx solid #D4A574;
}

.comment-title {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  color: #5D4E37;
  margin-bottom: 20rpx;
}

.comment-text {
  display: block;
  font-size: 28rpx;
  color: #8B7355;
  line-height: 1.6;
}

.comment-close {
  margin-top: 32rpx;
  font-size: 24rpx;
  color: #A0A0A0;
}
</style>
