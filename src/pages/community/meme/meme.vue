<template>
  <view class="page-container">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <input
        v-model="searchKeyword"
        class="search-input"
        placeholder="搜索梗词..."
        @confirm="searchMeme"
      />
      <button class="search-btn" @click="searchMeme">搜索</button>
    </view>

    <!-- 分类标签 -->
    <scroll-view scroll-x class="category-bar">
      <view
        v-for="(cat, index) in categories"
        :key="index"
        :class="['category-item', { active: currentCategory === cat.id }]"
        @click="selectCategory(cat.id)"
      >
        <text class="category-name">{{ cat.name }}</text>
      </view>
    </scroll-view>

    <!-- 梗词列表 -->
    <view class="meme-list">
      <view
        v-for="(meme, index) in filteredMemes"
        :key="index"
        class="meme-card"
        @click="showMemeDetail(meme)"
      >
        <view class="meme-header">
          <text class="meme-name">{{ meme.name }}</text>
          <text class="meme-category">{{ meme.categoryName }}</text>
        </view>
        <text class="meme-desc">{{ meme.desc }}</text>
        <view class="meme-tags">
          <text
            v-for="(tag, tagIndex) in meme.tags"
            :key="tagIndex"
            class="tag-item"
          >{{ tag }}</text>
        </view>
      </view>
    </view>

    <!-- 梗词详情弹窗 -->
    <view v-if="showDetail" class="detail-modal" @click="closeDetail">
      <view class="detail-content" @click.stop>
        <view class="detail-header">
          <text class="detail-name">{{ currentMeme.name }}</text>
          <text class="close-btn" @click="closeDetail">×</text>
        </view>
        <view class="detail-section">
          <text class="section-label">释义</text>
          <text class="section-text">{{ currentMeme.meaning }}</text>
        </view>
        <view class="detail-section">
          <text class="section-label">来源</text>
          <text class="section-text">{{ currentMeme.origin }}</text>
        </view>
        <view v-if="currentMeme.usage" class="detail-section">
          <text class="section-label">用法</text>
          <text class="section-text">{{ currentMeme.usage }}</text>
        </view>
        <view v-if="currentMeme.examples" class="detail-section">
          <text class="section-label">示例</text>
          <view class="example-list">
            <text
              v-for="(example, index) in currentMeme.examples"
              :key="index"
              class="example-item"
            >{{ example }}</text>
          </view>
        </view>
        <button class="copy-btn" @click="copyMeme">复制梗词</button>
      </view>
    </view>
  </view>
</template>

<script>
// 梗词数据库
const MEME_DATABASE = [
  {
    id: 1,
    name: '玉芬',
    category: 'character',
    categoryName: '人物梗',
    desc: '接地气的普通人形象，代表真实不做作的生活态度',
    tags: ['人物', '网络热梗', '接地气'],
    meaning: '玉芬是一个网络热梗，代表接地气、真实、不造作的普通人形象。',
    origin: '源自网络短视频，一个叫玉芬的角色因其朴实无华的言行走红。',
    usage: '用于自嘲或形容接地气的言行',
    examples: ['咱们玉芬主打的就是一个真实~', '今天也是玉芬的一天呢']
  },
  {
    id: 2,
    name: '土到极致就是潮',
    category: 'fashion',
    categoryName: '时尚梗',
    desc: '形容土味风格到极致反而成为潮流',
    tags: ['时尚', '土味', '潮流'],
    meaning: '当一种风格"土"到极致时，反而会产生独特的审美效果，成为一种潮流。',
    origin: '网络流行语，用来调侃和欣赏复古土味风格。',
    usage: '形容穿搭或设计风格',
    examples: ['这件花衬衫，土到极致就是潮！', '复古风才是yyds']
  },
  {
    id: 3,
    name: 'YYDS',
    category: 'slang',
    categoryName: '网络用语',
    desc: '永远的神，表示崇拜或赞叹',
    tags: ['网络用语', '赞美'],
    meaning: '"永远的神"的拼音缩写，表示对某人或某事的极度崇拜和赞美。',
    origin: '电竞圈用语，后广泛流行于网络。',
    usage: '用于赞美或表达崇拜',
    examples: ['这首歌yyds！', '老板yyds！']
  },
  {
    id: 4,
    name: '绝绝子',
    category: 'slang',
    categoryName: '网络用语',
    desc: '表示非常厉害或非常糟糕',
    tags: ['网络用语', '感叹'],
    meaning: '表示程度极深，可以是褒义（绝了）也可以是贬义（绝了）。',
    origin: '网络流行语，用法灵活。',
    usage: '表达强烈的感叹',
    examples: ['这个味道绝绝子！', '今天的天气绝绝子']
  },
  {
    id: 5,
    name: '有一说一',
    category: 'slang',
    categoryName: '网络用语',
    desc: '表示实话实说，语气真诚',
    tags: ['口头禅', '真诚'],
    meaning: '表示要讲真话、实话，常用于引出自己的真实看法。',
    origin: '口语表达，网络流行后更加广泛使用。',
    usage: '引出真心话',
    examples: ['有一说一，这事儿确实挺靠谱', '有一说一，今天真的很累']
  },
  {
    id: 6,
    name: '破防',
    category: 'emotion',
    categoryName: '情绪梗',
    desc: '心理防线被突破，表示感动或崩溃',
    tags: ['情绪', '感动'],
    meaning: '原本的防御心态被打破，表示被感动、被戳中泪点或崩溃。',
    origin: '游戏术语"破防"，后引申为心理防线被突破。',
    usage: '形容情绪波动',
    examples: ['看到这段话直接破防了', '笑着笑着就破防了']
  },
  {
    id: 7,
    name: '摸鱼',
    category: 'work',
    categoryName: '职场梗',
    desc: '工作时间内偷懒',
    tags: ['职场', '偷懒'],
    meaning: '在工作时间内做与工作无关的事情，偷懒休息。',
    origin: '成语"浑水摸鱼"的简化，网络流行语。',
    usage: '形容工作状态',
    examples: ['今天也是摸鱼的一天', '摸鱼摸到手抽筋']
  },
  {
    id: 8,
    name: 'emo',
    category: 'emotion',
    categoryName: '情绪梗',
    desc: '情绪低落、抑郁状态',
    tags: ['情绪', '抑郁'],
    meaning: 'emotional的缩写，指情绪低落、抑郁、伤感的状态。',
    origin: '音乐流派emo，后演变为形容负面情绪的流行语。',
    usage: '形容心情状态',
    examples: ['深夜emo了', '别emo了，明天会更好']
  }
]

export default {
  data() {
    return {
      searchKeyword: '',
      currentCategory: 'all',
      categories: [
        { id: 'all', name: '全部' },
        { id: 'character', name: '人物梗' },
        { id: 'fashion', name: '时尚梗' },
        { id: 'slang', name: '网络用语' },
        { id: 'emotion', name: '情绪梗' },
        { id: 'work', name: '职场梗' }
      ],
      memes: MEME_DATABASE,
      showDetail: false,
      currentMeme: {}
    }
  },
  computed: {
    filteredMemes() {
      let result = this.memes

      // 分类筛选
      if (this.currentCategory !== 'all') {
        result = result.filter(m => m.category === this.currentCategory)
      }

      // 关键词搜索
      if (this.searchKeyword) {
        const keyword = this.searchKeyword.toLowerCase()
        result = result.filter(m =>
          m.name.toLowerCase().includes(keyword) ||
          m.desc.toLowerCase().includes(keyword) ||
          m.tags.some(t => t.toLowerCase().includes(keyword))
        )
      }

      return result
    }
  },
  methods: {
    selectCategory(id) {
      this.currentCategory = id
    },

    searchMeme() {
      // 搜索逻辑已通过 computed 实现
    },

    showMemeDetail(meme) {
      this.currentMeme = meme
      this.showDetail = true
    },

    closeDetail() {
      this.showDetail = false
    },

    copyMeme() {
      uni.setClipboardData({
        data: this.currentMeme.name,
        success: () => {
          uni.showToast({ title: '已复制', icon: 'success' })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: $color-bg;
}

.search-bar {
  display: flex;
  padding: $spacing-md;
  background-color: $color-bg-card;
  gap: $spacing-sm;
}

.search-input {
  flex: 1;
  padding: $spacing-sm $spacing-md;
  background-color: $color-bg-light;
  border: 2rpx solid $color-border;
  border-radius: $radius-xl;
  font-size: $font-size-base;
}

.search-btn {
  background-color: $color-accent;
  color: $color-text-white;
  border: none;
  border-radius: $radius-xl;
  padding: 0 $spacing-md;
  font-size: $font-size-base;
}

.category-bar {
  white-space: nowrap;
  padding: $spacing-sm $spacing-md;
  background-color: $color-bg-card;
  border-bottom: 2rpx solid $color-border-light;
}

.category-item {
  display: inline-block;
  padding: $spacing-xs $spacing-md;
  margin-right: $spacing-sm;
  background-color: $color-bg-light;
  border-radius: $radius-xl;
  transition: all $transition-base;

  &.active {
    background-color: $color-primary;
    color: $color-text-white;
  }
}

.category-name {
  font-size: $font-size-sm;
}

.meme-list {
  padding: $spacing-md;
}

.meme-card {
  background-color: $color-bg-card;
  border-radius: $radius-lg;
  padding: $spacing-md;
  margin-bottom: $spacing-sm;
  box-shadow: $shadow-sm;
  border-left: 6rpx solid $color-primary;
}

.meme-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-xs;
}

.meme-name {
  font-size: $font-size-lg;
  font-weight: bold;
  color: $color-text;
}

.meme-category {
  font-size: $font-size-xs;
  color: $color-text-white;
  background-color: $color-secondary;
  padding: 4rpx 12rpx;
  border-radius: $radius-sm;
}

.meme-desc {
  font-size: $font-size-base;
  color: $color-text-light;
  line-height: 1.5;
}

.meme-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacing-xs;
  margin-top: $spacing-sm;
}

.tag-item {
  font-size: $font-size-xs;
  color: $color-accent;
  background-color: rgba($color-accent, 0.1);
  padding: 4rpx 12rpx;
  border-radius: $radius-sm;
}

.detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  z-index: 1000;
}

.detail-content {
  width: 100%;
  max-height: 80vh;
  background-color: $color-bg-card;
  border-radius: $radius-xl $radius-xl 0 0;
  padding: $spacing-md;
  overflow-y: auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: $spacing-md;
}

.detail-name {
  font-size: $font-size-xl;
  font-weight: bold;
  color: $color-text;
}

.close-btn {
  font-size: 48rpx;
  color: $color-text-muted;
  padding: 0 $spacing-sm;
}

.detail-section {
  margin-bottom: $spacing-md;
}

.section-label {
  font-size: $font-size-sm;
  color: $color-text-muted;
  display: block;
  margin-bottom: $spacing-xs;
}

.section-text {
  font-size: $font-size-base;
  color: $color-text;
  line-height: 1.6;
}

.example-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;
}

.example-item {
  font-size: $font-size-base;
  color: $color-text-light;
  background-color: $color-bg-light;
  padding: $spacing-sm;
  border-radius: $radius-base;
  border-left: 4rpx solid $color-primary;
}

.copy-btn {
  width: 100%;
  margin-top: $spacing-md;
  background-color: $color-accent;
  color: $color-text-white;
  border: none;
  border-radius: $radius-base;
  padding: $spacing-sm;
  font-size: $font-size-base;
}
</style>
