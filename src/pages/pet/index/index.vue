<template>
  <view class="page-container">
    <!-- 头部信息 -->
    <view class="header">
      <view class="pet-info">
        <text class="pet-name">{{ pet.name }}</text>
        <view class="pet-level">
          <text class="level-badge">Lv.{{ pet.level }}</text>
          <text class="level-title">{{ levelTitle }}</text>
        </view>
      </view>
      <view class="coin-display">
        <text class="coin-icon">🪙</text>
        <text class="coin-value">{{ pet.coins }}</text>
      </view>
    </view>

    <!-- 角色展示区 -->
    <view class="pet-stage">
      <view class="stage-bg">
        <view class="scene-decor" :style="{ background: currentScene.color }"></view>
        <text class="scene-name">{{ currentScene.name }}</text>
      </view>

      <!-- 虚拟角色 -->
      <view class="pet-avatar" :class="{ happy: isHappy, eating: isEating }" @click="petAction">
        <view class="avatar-body">
          <!-- 根据心情和状态变化 -->
          <view class="pet-face">
            <text class="pet-eyes">{{ petMood.eyes }}</text>
            <text class="pet-mouth">{{ petMood.mouth }}</text>
          </view>
          <view class="pet-hair" :style="{ background: currentOutfit.hairColor }"></view>
          <view class="pet-clothes" :style="{ background: currentOutfit.clothesColor }">
            <text v-if="currentOutfit.pattern" class="clothes-pattern">{{ currentOutfit.pattern }}</text>
          </view>
        </view>
        <view class="pet-shadow"></view>
      </view>

      <!-- 状态条 -->
      <view class="status-bars">
        <view class="status-item">
          <text class="status-icon">❤️</text>
          <view class="status-bar">
            <view class="status-fill" :style="{ width: pet.happiness + '%', background: '#E8A598' }"></view>
          </view>
          <text class="status-value">{{ pet.happiness }}</text>
        </view>
        <view class="status-item">
          <text class="status-icon">🍎</text>
          <view class="status-bar">
            <view class="status-fill" :style="{ width: pet.hunger + '%', background: '#D4A574' }"></view>
          </view>
          <text class="status-value">{{ pet.hunger }}</text>
        </view>
        <view class="status-item">
          <text class="status-icon">✨</text>
          <view class="status-bar">
            <view class="status-fill" :style="{ width: pet.energy + '%', background: '#7BA087' }"></view>
          </view>
          <text class="status-value">{{ pet.energy }}</text>
        </view>
      </view>
    </view>

    <!-- 互动按钮 -->
    <view class="interaction-area">
      <view class="action-grid">
        <view class="action-item" @click="feedPet">
          <text class="action-icon">🍽️</text>
          <text class="action-name">喂食</text>
          <text class="action-cost">-10🪙</text>
        </view>
        <view class="action-item" @click="playWithPet">
          <text class="action-icon">🎮</text>
          <text class="action-name">玩耍</text>
          <text class="action-cost">-5🪙</text>
        </view>
        <view class="action-item" @click="dressUp">
          <text class="action-icon">👗</text>
          <text class="action-name">换装</text>
          <text class="action-cost">免费</text>
        </view>
        <view class="action-item" @click="changeScene">
          <text class="action-icon">🏠</text>
          <text class="action-name">场景</text>
          <text class="action-cost">免费</text>
        </view>
      </view>
    </view>

    <!-- 每日任务 -->
    <view class="daily-tasks">
      <view class="section-header">
        <text class="section-title">📋 每日任务</text>
        <text class="task-progress">{{ completedTasks }}/{{ dailyTasks.length }}</text>
      </view>

      <view class="task-list">
        <view
          v-for="task in dailyTasks"
          :key="task.id"
          class="task-item"
          :class="{ completed: task.completed }"
          @click="doTask(task)"
        >
          <view class="task-icon">{{ task.icon }}</view>
          <view class="task-info">
            <text class="task-name">{{ task.name }}</text>
            <text class="task-desc">{{ task.desc }}</text>
          </view>
          <view class="task-reward">
            <text>+{{ task.reward }}🪙</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 换装弹窗 -->
    <view v-if="showDressUp" class="modal" @click="showDressUp = false">
      <view class="modal-content" @click.stop>
        <text class="modal-title">👗 换装</text>
        <view class="outfit-list">
          <view
            v-for="outfit in outfits"
            :key="outfit.id"
            class="outfit-item"
            :class="{ active: currentOutfitId === outfit.id, locked: !outfit.unlocked }"
            @click="selectOutfit(outfit)"
          >
            <view class="outfit-preview" :style="{ background: outfit.clothesColor }">
              <text v-if="outfit.pattern" class="preview-pattern">{{ outfit.pattern }}</text>
            </view>
            <text class="outfit-name">{{ outfit.name }}</text>
            <text v-if="!outfit.unlocked" class="outfit-lock">🔒</text>
          </view>
        </view>
        <view class="modal-close" @click="showDressUp = false">
          <text>关闭</text>
        </view>
      </view>
    </view>

    <!-- 场景弹窗 -->
    <view v-if="showSceneSelect" class="modal" @click="showSceneSelect = false">
      <view class="modal-content" @click.stop>
        <text class="modal-title">🏠 选择场景</text>
        <view class="scene-list">
          <view
            v-for="scene in scenes"
            :key="scene.id"
            class="scene-item"
            :class="{ active: currentSceneId === scene.id, locked: !scene.unlocked }"
            @click="selectScene(scene)"
          >
            <view class="scene-preview" :style="{ background: scene.color }"></view>
            <text class="scene-name">{{ scene.name }}</text>
            <text v-if="!scene.unlocked" class="scene-lock">🔒</text>
          </view>
        </view>
        <view class="modal-close" @click="showSceneSelect = false">
          <text>关闭</text>
        </view>
      </view>
    </view>

    <!-- 提示 -->
    <view v-if="showToast" class="toast">
      <text>{{ toastText }}</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      pet: {
        name: '玉芬',
        level: 1,
        exp: 0,
        coins: 100,
        happiness: 80,
        hunger: 70,
        energy: 90
      },

      isHappy: false,
      isEating: false,
      showDressUp: false,
      showSceneSelect: false,
      showToast: false,
      toastText: '',

      currentOutfitId: 'default',
      currentSceneId: 'home',

      outfits: [
        { id: 'default', name: '碎花衬衫', clothesColor: '#FFB6C1', hairColor: '#2C1810', pattern: '🌸', unlocked: true },
        { id: 'checkered', name: '格子外套', clothesColor: '#CD5C5C', hairColor: '#2C1810', pattern: '▦', unlocked: true },
        { id: 'retro', name: '复古针织', clothesColor: '#DAA520', hairColor: '#8B4513', pattern: '', unlocked: false, unlockLevel: 3 },
        { id: 'denim', name: '牛仔套装', clothesColor: '#1E90FF', hairColor: '#2C1810', pattern: '', unlocked: false, unlockLevel: 5 },
        { id: 'wedding', name: '婚纱', clothesColor: '#FFF5EE', hairColor: '#2C1810', pattern: '💕', unlocked: false, unlockLevel: 10 }
      ],

      scenes: [
        { id: 'home', name: '温馨小屋', color: '#FFF5E8', unlocked: true },
        { id: 'yard', name: '农家小院', color: '#E8F4E8', unlocked: true },
        { id: 'market', name: '赶集日', color: '#FFE4CC', unlocked: false, unlockLevel: 3 },
        { id: 'school', name: '老教室', color: '#E8ECF0', unlocked: false, unlockLevel: 5 },
        { id: 'field', name: '田野间', color: '#D4E8C8', unlocked: false, unlockLevel: 8 }
      ],

      dailyTasks: [
        { id: 1, name: '签到', desc: '每日登录奖励', icon: '📅', reward: 20, completed: false },
        { id: 2, name: '喂食3次', desc: '照顾好玉芬', icon: '🍽️', reward: 15, completed: false, progress: 0, target: 3 },
        { id: 3, name: '玩耍2次', desc: '陪玉芬玩耍', icon: '🎮', reward: 15, completed: false, progress: 0, target: 2 },
        { id: 4, name: '分享日记', desc: '记录玉芬生活', icon: '📝', reward: 30, completed: false }
      ]
    }
  },
  computed: {
    levelTitle() {
      const titles = ['小村花', '村花', '镇花', '县花', '市花', '省花', '国花', '玉芬本芬']
      return titles[Math.min(this.pet.level - 1, titles.length - 1)]
    },
    petMood() {
      if (this.pet.happiness >= 80) {
        return { eyes: '◕‿◕', mouth: '‿' }
      } else if (this.pet.happiness >= 50) {
        return { eyes: '◕‿◕', mouth: 'ー' }
      } else {
        return { eyes: '◕︵◕', mouth: '﹏' }
      }
    },
    currentOutfit() {
      return this.outfits.find(o => o.id === this.currentOutfitId) || this.outfits[0]
    },
    currentScene() {
      return this.scenes.find(s => s.id === this.currentSceneId) || this.scenes[0]
    },
    completedTasks() {
      return this.dailyTasks.filter(t => t.completed).length
    }
  },
  onLoad() {
    this.loadPetData()
    this.checkDailyReset()
  },
  onShow() {
    // 每分钟减少状态
    this.startStatusDecay()
  },
  methods: {
    loadPetData() {
      const saved = uni.getStorageSync('virtualPet')
      if (saved) {
        this.pet = { ...this.pet, ...saved }
      }
    },

    savePetData() {
      uni.setStorageSync('virtualPet', this.pet)
    },

    checkDailyReset() {
      const lastDate = uni.getStorageSync('lastTaskDate')
      const today = new Date().toDateString()
      if (lastDate !== today) {
        this.dailyTasks.forEach(t => {
          t.completed = false
          if (t.progress !== undefined) t.progress = 0
        })
        uni.setStorageSync('lastTaskDate', today)
      }
    },

    startStatusDecay() {
      // 每30秒状态下降一点
      setInterval(() => {
        this.pet.happiness = Math.max(0, this.pet.happiness - 1)
        this.pet.hunger = Math.max(0, this.pet.hunger - 2)
        this.pet.energy = Math.max(0, this.pet.energy - 0.5)
        this.savePetData()
      }, 30000)
    },

    petAction() {
      this.isHappy = true
      this.pet.happiness = Math.min(100, this.pet.happiness + 5)
      setTimeout(() => {
        this.isHappy = false
      }, 500)
      this.showTips('玉芬很开心~')
      this.savePetData()
    },

    feedPet() {
      if (this.pet.coins < 10) {
        this.showTips('金币不足哦~')
        return
      }
      if (this.pet.hunger >= 100) {
        this.showTips('玉芬吃饱啦~')
        return
      }

      this.pet.coins -= 10
      this.pet.hunger = Math.min(100, this.pet.hunger + 30)
      this.pet.happiness = Math.min(100, this.pet.happiness + 10)

      this.isEating = true
      setTimeout(() => {
        this.isEating = false
      }, 1000)

      this.showTips('玉芬吃得很开心~')
      this.addExp(5)
      this.updateTaskProgress(2)
      this.savePetData()
    },

    playWithPet() {
      if (this.pet.coins < 5) {
        this.showTips('金币不足哦~')
        return
      }
      if (this.pet.energy < 20) {
        this.showTips('玉芬太累了，让它休息一下吧~')
        return
      }

      this.pet.coins -= 5
      this.pet.happiness = Math.min(100, this.pet.happiness + 20)
      this.pet.energy = Math.max(0, this.pet.energy - 15)

      this.isHappy = true
      setTimeout(() => {
        this.isHappy = false
      }, 800)

      this.showTips('玩得很开心~')
      this.addExp(10)
      this.updateTaskProgress(3)
      this.savePetData()
    },

    dressUp() {
      this.showDressUp = true
    },

    selectOutfit(outfit) {
      if (!outfit.unlocked) {
        this.showTips(`需要达到${outfit.unlockLevel}级解锁`)
        return
      }
      this.currentOutfitId = outfit.id
      this.showTips(`已更换为${outfit.name}`)
    },

    changeScene() {
      this.showSceneSelect = true
    },

    selectScene(scene) {
      if (!scene.unlocked) {
        this.showTips(`需要达到${scene.unlockLevel}级解锁`)
        return
      }
      this.currentSceneId = scene.id
      this.showTips(`已切换到${scene.name}`)
    },

    doTask(task) {
      if (task.completed) {
        this.showTips('任务已完成')
        return
      }

      if (task.id === 1) {
        task.completed = true
        this.pet.coins += task.reward
        this.showTips(`签到成功！+${task.reward}金币`)
      } else if (task.id === 4) {
        task.completed = true
        this.pet.coins += task.reward
        this.addExp(20)
        this.showTips(`分享成功！+${task.reward}金币`)
      } else {
        this.showTips('完成对应操作即可自动完成')
      }

      this.savePetData()
    },

    updateTaskProgress(taskId) {
      const task = this.dailyTasks.find(t => t.id === taskId)
      if (task && !task.completed && task.progress !== undefined) {
        task.progress++
        if (task.progress >= task.target) {
          task.completed = true
          this.pet.coins += task.reward
          this.showTips(`任务完成！+${task.reward}金币`)
        }
      }
    },

    addExp(amount) {
      this.pet.exp += amount
      const expNeeded = this.pet.level * 100
      if (this.pet.exp >= expNeeded) {
        this.pet.exp -= expNeeded
        this.pet.level++
        this.showTips(`升级啦！现在是${this.levelTitle}`)
        this.checkUnlocks()
      }
    },

    checkUnlocks() {
      this.outfits.forEach(outfit => {
        if (!outfit.unlocked && this.pet.level >= outfit.unlockLevel) {
          outfit.unlocked = true
          this.showTips(`解锁新服装：${outfit.name}`)
        }
      })
      this.scenes.forEach(scene => {
        if (!scene.unlocked && this.pet.level >= scene.unlockLevel) {
          scene.unlocked = true
          this.showTips(`解锁新场景：${scene.name}`)
        }
      })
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
  background: linear-gradient(180deg, #FFF5E8 0%, #FFE4CC 100%);
  padding-bottom: 40rpx;
}

/* 头部 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32rpx;
}

.pet-info {
  display: flex;
  flex-direction: column;
}

.pet-name {
  font-size: 40rpx;
  font-weight: bold;
  color: #5D4E37;
}

.pet-level {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-top: 8rpx;
}

.level-badge {
  background: linear-gradient(135deg, #C44536, #E8A598);
  color: #FFF;
  font-size: 22rpx;
  font-weight: 600;
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
}

.level-title {
  font-size: 24rpx;
  color: #8B7355;
}

.coin-display {
  display: flex;
  align-items: center;
  gap: 8rpx;
  background: #FFF;
  padding: 12rpx 24rpx;
  border-radius: 32rpx;
  box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.08);
}

.coin-icon {
  font-size: 32rpx;
}

.coin-value {
  font-size: 28rpx;
  font-weight: bold;
  color: #D4A574;
}

/* 角色展示 */
.pet-stage {
  padding: 0 32rpx;
}

.stage-bg {
  background: #FFF;
  border-radius: 24rpx;
  padding: 48rpx;
  position: relative;
  overflow: hidden;
  min-height: 400rpx;
}

.scene-decor {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  opacity: 0.3;
}

.scene-name {
  position: absolute;
  top: 16rpx;
  right: 20rpx;
  font-size: 22rpx;
  color: #8B7355;
  opacity: 0.6;
}

.pet-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.avatar-body {
  position: relative;
  width: 200rpx;
  height: 280rpx;
}

.pet-face {
  position: absolute;
  top: 40rpx;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
  z-index: 3;
}

.pet-eyes {
  display: block;
  font-size: 36rpx;
}

.pet-mouth {
  display: block;
  font-size: 32rpx;
  margin-top: 4rpx;
}

.pet-hair {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 120rpx;
  height: 60rpx;
  border-radius: 60rpx 60rpx 0 0;
  z-index: 2;
}

.pet-clothes {
  position: absolute;
  top: 120rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 140rpx;
  height: 160rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3rpx solid rgba(0,0,0,0.1);
}

.clothes-pattern {
  font-size: 40rpx;
  opacity: 0.6;
}

.pet-shadow {
  width: 100rpx;
  height: 20rpx;
  background: rgba(0,0,0,0.1);
  border-radius: 50%;
  margin-top: 16rpx;
}

.pet-avatar.happy {
  animation: bounce 0.3s ease;
}

.pet-avatar.eating {
  animation: shake 0.2s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20rpx); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10rpx); }
  75% { transform: translateX(10rpx); }
}

/* 状态条 */
.status-bars {
  margin-top: 24rpx;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 12rpx;
}

.status-icon {
  font-size: 28rpx;
  width: 40rpx;
  text-align: center;
}

.status-bar {
  flex: 1;
  height: 16rpx;
  background: #F0E6D8;
  border-radius: 8rpx;
  overflow: hidden;
}

.status-fill {
  height: 100%;
  border-radius: 8rpx;
  transition: width 0.3s ease;
}

.status-value {
  font-size: 22rpx;
  color: #8B7355;
  min-width: 48rpx;
  text-align: right;
}

/* 互动区域 */
.interaction-area {
  padding: 32rpx;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
}

.action-item {
  background: #FFF;
  border-radius: 20rpx;
  padding: 24rpx 12rpx;
  text-align: center;
  box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.05);
}

.action-icon {
  display: block;
  font-size: 48rpx;
  margin-bottom: 8rpx;
}

.action-name {
  display: block;
  font-size: 26rpx;
  color: #5D4E37;
  font-weight: 600;
}

.action-cost {
  display: block;
  font-size: 20rpx;
  color: #C44536;
  margin-top: 4rpx;
}

/* 每日任务 */
.daily-tasks {
  padding: 0 32rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #5D4E37;
}

.task-progress {
  font-size: 24rpx;
  color: #C44536;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.task-item {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 16rpx;
  padding: 20rpx 24rpx;
  border: 2rpx solid #E8D8C8;
}

.task-item.completed {
  opacity: 0.6;
  background: #F5F5F5;
}

.task-icon {
  font-size: 40rpx;
  margin-right: 16rpx;
}

.task-info {
  flex: 1;
}

.task-name {
  display: block;
  font-size: 28rpx;
  color: #5D4E37;
  font-weight: 600;
}

.task-desc {
  display: block;
  font-size: 22rpx;
  color: #8B7355;
  margin-top: 4rpx;
}

.task-reward text {
  font-size: 24rpx;
  color: #D4A574;
  font-weight: 600;
}

/* 弹窗 */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: flex-end;
  z-index: 100;
}

.modal-content {
  background: #FFF;
  border-radius: 32rpx 32rpx 0 0;
  padding: 32rpx;
  width: 100%;
  max-height: 70vh;
  overflow-y: auto;
}

.modal-title {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #5D4E37;
  text-align: center;
  margin-bottom: 24rpx;
}

.outfit-list, .scene-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.outfit-item, .scene-item {
  background: #FFF5F0;
  border-radius: 16rpx;
  padding: 20rpx;
  text-align: center;
  border: 3rpx solid transparent;
  position: relative;
}

.outfit-item.active, .scene-item.active {
  border-color: #C44536;
}

.outfit-item.locked, .scene-item.locked {
  opacity: 0.5;
}

.outfit-preview, .scene-preview {
  width: 80rpx;
  height: 80rpx;
  border-radius: 12rpx;
  margin: 0 auto 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-pattern {
  font-size: 32rpx;
}

.outfit-name, .scene-name {
  display: block;
  font-size: 24rpx;
  color: #5D4E37;
}

.outfit-lock, .scene-lock {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  font-size: 24rpx;
}

.modal-close {
  margin-top: 24rpx;
  padding: 24rpx;
  background: #F5E6D3;
  border-radius: 40rpx;
  text-align: center;
}

.modal-close text {
  font-size: 28rpx;
  color: #5D4E37;
  font-weight: 600;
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
  z-index: 200;
}

.toast text {
  font-size: 28rpx;
  color: #FFF;
}
</style>
