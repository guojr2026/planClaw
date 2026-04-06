<template>
  <view class="page-container">
    <!-- 头部 -->
    <view class="header">
      <text class="title">年代知识问答</text>
      <text class="subtitle">测试你的90年代记忆~</text>
    </view>

    <!-- 进度条 -->
    <view class="progress-area">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      </view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <!-- 分数显示 -->
    <view class="score-area">
      <text class="score-label">当前得分</text>
      <text class="score-value">{{ score }}</text>
    </view>

    <!-- 题目区域 -->
    <view v-if="!showResult" class="question-area">
      <view class="question-card">
        <view class="question-tag">
          <text>{{ currentQuestion.category }}</text>
        </view>
        <text class="question-text">{{ currentQuestion.question }}</text>
      </view>

      <!-- 选项 -->
      <view class="options-area">
        <view
          v-for="(option, index) in currentQuestion.options"
          :key="index"
          class="option-item"
          :class="{
            'selected': selectedIndex === index,
            'correct': showAnswer && index === currentQuestion.answer,
            'wrong': showAnswer && selectedIndex === index && index !== currentQuestion.answer
          }"
          @click="selectOption(index)"
        >
          <view class="option-letter">{{ ['A', 'B', 'C', 'D'][index] }}</view>
          <text class="option-text">{{ option }}</text>
          <view v-if="showAnswer && index === currentQuestion.answer" class="option-icon">✓</view>
          <view v-if="showAnswer && selectedIndex === index && index !== currentQuestion.answer" class="option-icon wrong">✗</view>
        </view>
      </view>

      <!-- 答案解释 -->
      <view v-if="showAnswer" class="explanation-area">
        <view class="explanation-header">
          <text class="explanation-title">{{ isCorrect ? '🎉 回答正确！' : '😅 答错了~' }}</text>
        </view>
        <text class="explanation-text">{{ currentQuestion.explanation }}</text>
        <view class="next-btn" @click="nextQuestion">
          <text>{{ currentIndex < questions.length - 1 ? '下一题 →' : '查看结果 →' }}</text>
        </view>
      </view>
    </view>

    <!-- 结果页面 -->
    <view v-else class="result-area">
      <view class="result-card">
        <text class="result-score">{{ score }}</text>
        <text class="result-label">总得分</text>
        <view class="result-rank">
          <text class="rank-emoji">{{ resultEmoji }}</text>
          <text class="rank-title">{{ resultTitle }}</text>
        </view>
        <text class="result-desc">{{ resultDesc }}</text>
      </view>

      <!-- 统计 -->
      <view class="stats-area">
        <view class="stat-item">
          <text class="stat-value">{{ correctCount }}</text>
          <text class="stat-label">正确</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ questions.length - correctCount }}</text>
          <text class="stat-label">错误</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-value">{{ accuracy }}%</text>
          <text class="stat-label">正确率</text>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-btns">
        <view class="btn-retry" @click="restartQuiz">
          <text>🔄 再来一次</text>
        </view>
        <view class="btn-share" @click="shareResult">
          <text>📤 分享成绩</text>
        </view>
      </view>
    </view>

    <!-- 底部装饰 -->
    <view class="footer-decor">
      <text>📼</text>
      <text>📺</text>
      <text>📻</text>
    </view>
  </view>
</template>

<script>
const QUESTIONS = [
  {
    category: '生活用品',
    question: '90年代最受欢迎的"三大件"不包括以下哪个？',
    options: ['电视机', '电冰箱', '空调', '洗衣机'],
    answer: 2,
    explanation: '90年代的"三大件"是电视机、电冰箱、洗衣机。空调在当时还是奢侈品，不是普通家庭能拥有的。'
  },
  {
    category: '零食记忆',
    question: '以下哪个不是90年代常见的零食？',
    options: ['大大泡泡糖', '跳跳糖', '奥利奥', '无花果丝'],
    answer: 2,
    explanation: '奥利奥是后来才在中国流行的，90年代孩子们更熟悉大大泡泡糖、跳跳糖和无花果丝这些经典零食。'
  },
  {
    category: '影视记忆',
    question: '电视剧《还珠格格》是在哪一年首播的？',
    options: ['1996年', '1997年', '1998年', '1999年'],
    answer: 2,
    explanation: '《还珠格格》于1998年在台湾首播，随后风靡全国，成为一代人的青春回忆。'
  },
  {
    category: '玩具回忆',
    question: '以下哪个不是90年代流行的玩具？',
    options: ['悠悠球', '四驱车', '指尖陀螺', '弹珠'],
    answer: 2,
    explanation: '指尖陀螺是2017年左右才流行起来的，90年代孩子们玩的是悠悠球、四驱车和弹珠。'
  },
  {
    category: '音乐记忆',
    question: '"小虎队"是90年代非常火的组合，以下哪位不是成员？',
    options: ['吴奇隆', '苏有朋', '陈志朋', '林志颖'],
    answer: 3,
    explanation: '小虎队的成员是吴奇隆（霹雳虎）、苏有朋（乖乖虎）和陈志朋（小帅虎）。林志颖是当时的"小旋风"，但不是小虎队成员。'
  },
  {
    category: '生活用品',
    question: '90年代打长途电话需要去哪里？',
    options: ['电信局', '邮局', '银行', '派出所'],
    answer: 0,
    explanation: '90年代家庭电话打长途很贵，很多人会去电信局打长途电话，按分钟计费，还经常要排队。'
  },
  {
    category: '校园记忆',
    question: '90年代小学生常用的"修正液"又叫什么？',
    options: ['涂改液', '修正带', '改正液', '纠错液'],
    answer: 0,
    explanation: '修正液在90年代很常用，也叫"涂改液"，后来才出现了更方便的修正带。'
  },
  {
    category: '游戏记忆',
    question: '90年代流行的"小霸王"是用来做什么的？',
    options: ['听音乐', '玩游戏', '看视频', '打电话'],
    answer: 1,
    explanation: '小霸王是90年代非常流行的游戏机，"小霸王其乐无穷啊"这句广告词至今令人印象深刻。'
  },
  {
    category: '食品记忆',
    question: '90年代早餐常见的"油条"通常搭配什么喝？',
    options: ['咖啡', '豆浆', '牛奶', '果汁'],
    answer: 1,
    explanation: '油条配豆浆是90年代最经典的早餐搭配，那时候咖啡和牛奶还是比较洋气的饮品。'
  },
  {
    category: '交通记忆',
    question: '90年代最常见的个人交通工具是什么？',
    options: ['小汽车', '摩托车', '自行车', '电动车'],
    answer: 2,
    explanation: '90年代中国是"自行车王国"，自行车是最普遍的交通工具，小汽车还是非常稀罕的。'
  }
]

export default {
  data() {
    return {
      questions: [...QUESTIONS],
      currentIndex: 0,
      selectedIndex: -1,
      showAnswer: false,
      score: 0,
      correctCount: 0,
      showResult: false
    }
  },
  computed: {
    currentQuestion() {
      return this.questions[this.currentIndex]
    },
    progressPercent() {
      return ((this.currentIndex + 1) / this.questions.length) * 100
    },
    isCorrect() {
      return this.selectedIndex === this.currentQuestion.answer
    },
    accuracy() {
      return Math.round((this.correctCount / this.questions.length) * 100)
    },
    resultEmoji() {
      if (this.score >= 90) return '🏆'
      if (this.score >= 70) return '🥈'
      if (this.score >= 50) return '🥉'
      return '📚'
    },
    resultTitle() {
      if (this.score >= 90) return '90年代通'
      if (this.score >= 70) return '怀旧达人'
      if (this.score >= 50) return '记忆复苏'
      return '年轻小伙'
    },
    resultDesc() {
      if (this.score >= 90) return '你绝对是90年代的亲历者，这些记忆已经刻在DNA里了！'
      if (this.score >= 70) return '你对90年代的记忆还不错，继续保持这份怀旧情怀~'
      if (this.score >= 50) return '有些记忆模糊了，建议多和长辈聊聊那个年代的故事~'
      return '看来你是00后吧？90年代的世界等你来探索~'
    }
  },
  methods: {
    selectOption(index) {
      if (this.showAnswer) return
      this.selectedIndex = index
      this.showAnswer = true

      if (index === this.currentQuestion.answer) {
        this.score += 10
        this.correctCount++
      }
    },
    nextQuestion() {
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++
        this.selectedIndex = -1
        this.showAnswer = false
      } else {
        this.showResult = true
      }
    },
    restartQuiz() {
      this.currentIndex = 0
      this.selectedIndex = -1
      this.showAnswer = false
      this.score = 0
      this.correctCount = 0
      this.showResult = false
      // 随机打乱题目顺序
      this.questions = [...QUESTIONS].sort(() => Math.random() - 0.5)
    },
    shareResult() {
      uni.showToast({
        title: '分享功能开发中~',
        icon: 'none'
      })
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

/* 进度条 */
.progress-area {
  padding: 0 32rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.progress-bar {
  flex: 1;
  height: 12rpx;
  background: #F0E6D8;
  border-radius: 6rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #7BA087, #9CB8A5);
  border-radius: 6rpx;
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 24rpx;
  color: #8B7355;
  min-width: 80rpx;
  text-align: right;
}

/* 分数 */
.score-area {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 12rpx;
  padding: 24rpx 32rpx;
}

.score-label {
  font-size: 26rpx;
  color: #8B7355;
}

.score-value {
  font-size: 48rpx;
  font-weight: bold;
  color: #C44536;
}

/* 题目卡片 */
.question-card {
  background: #FFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin: 0 32rpx;
  box-shadow: 0 8rpx 32rpx rgba(93, 78, 55, 0.1);
  border: 3rpx solid #E8D8C8;
}

.question-tag {
  display: inline-block;
  background: linear-gradient(135deg, #D4A574, #E8C9A8);
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  margin-bottom: 20rpx;
}

.question-tag text {
  font-size: 22rpx;
  color: #FFF;
  font-weight: 600;
}

.question-text {
  display: block;
  font-size: 34rpx;
  font-weight: 600;
  color: #5D4E37;
  line-height: 1.6;
}

/* 选项 */
.options-area {
  padding: 24rpx 32rpx;
}

.option-item {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
  border: 3rpx solid #E8D8C8;
  transition: all 0.2s;
}

.option-item.selected {
  border-color: #D4A574;
  background: #FFF9F0;
}

.option-item.correct {
  border-color: #7BA087;
  background: #F0FFF0;
}

.option-item.wrong {
  border-color: #C44536;
  background: #FFF0F0;
}

.option-letter {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background: #F5E6D3;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  font-weight: 600;
  color: #5D4E37;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.option-item.correct .option-letter {
  background: #7BA087;
  color: #FFF;
}

.option-item.wrong .option-letter {
  background: #C44536;
  color: #FFF;
}

.option-text {
  flex: 1;
  font-size: 28rpx;
  color: #5D4E37;
}

.option-icon {
  font-size: 32rpx;
  color: #7BA087;
  font-weight: bold;
}

.option-icon.wrong {
  color: #C44536;
}

/* 解释区域 */
.explanation-area {
  background: #FFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin: 0 32rpx;
  border: 3rpx dashed #D4A574;
}

.explanation-header {
  margin-bottom: 16rpx;
}

.explanation-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #5D4E37;
}

.explanation-text {
  display: block;
  font-size: 26rpx;
  color: #8B7355;
  line-height: 1.6;
}

.next-btn {
  margin-top: 24rpx;
  padding: 20rpx 32rpx;
  background: linear-gradient(135deg, #C44536, #E8A598);
  border-radius: 40rpx;
  text-align: center;
}

.next-btn text {
  font-size: 28rpx;
  font-weight: 600;
  color: #FFF;
}

/* 结果页面 */
.result-area {
  padding: 0 32rpx;
}

.result-card {
  background: #FFF;
  border-radius: 24rpx;
  padding: 48rpx;
  text-align: center;
  box-shadow: 0 8rpx 32rpx rgba(93, 78, 55, 0.15);
  border: 4rpx solid #D4A574;
}

.result-score {
  display: block;
  font-size: 96rpx;
  font-weight: bold;
  color: #C44536;
  line-height: 1;
}

.result-label {
  display: block;
  font-size: 28rpx;
  color: #8B7355;
  margin-top: 8rpx;
}

.result-rank {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  margin-top: 24rpx;
  padding: 16rpx 32rpx;
  background: #FFF9F0;
  border-radius: 40rpx;
  display: inline-flex;
}

.rank-emoji {
  font-size: 40rpx;
}

.rank-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #5D4E37;
}

.result-desc {
  display: block;
  font-size: 26rpx;
  color: #8B7355;
  margin-top: 24rpx;
  line-height: 1.6;
}

/* 统计 */
.stats-area {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #FFF;
  border-radius: 20rpx;
  padding: 24rpx 32rpx;
  margin-top: 24rpx;
}

.stat-item {
  text-align: center;
  padding: 0 24rpx;
}

.stat-value {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #5D4E37;
}

.stat-label {
  display: block;
  font-size: 22rpx;
  color: #8B7355;
  margin-top: 4rpx;
}

.stat-divider {
  width: 2rpx;
  height: 48rpx;
  background: #E8D8C8;
}

/* 操作按钮 */
.action-btns {
  display: flex;
  gap: 20rpx;
  margin-top: 32rpx;
}

.btn-retry, .btn-share {
  flex: 1;
  padding: 24rpx;
  border-radius: 40rpx;
  text-align: center;
  font-size: 28rpx;
  font-weight: 600;
}

.btn-retry {
  background: #F5E6D3;
  color: #5D4E37;
}

.btn-share {
  background: linear-gradient(135deg, #7BA087, #9CB8A5);
  color: #FFF;
}

/* 底部装饰 */
.footer-decor {
  position: fixed;
  bottom: 32rpx;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  gap: 24rpx;
  opacity: 0.3;
  font-size: 32rpx;
}
</style>
