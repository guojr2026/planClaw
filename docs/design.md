# 玉芬啊 小程序概要设计文档

**文档版本**: V1.0  
**编写日期**: 2024年4月4日  
**项目名称**: 玉芬啊 - 轻社交娱乐小程序

---

## 1. 引言

### 1.1 编写目的
本文档描述"玉芬啊"小程序的系统架构设计、模块设计、数据设计和接口设计，为详细设计和编码实现提供技术指导。

### 1.2 适用范围
本文档适用于"玉芬啊"小程序的设计人员、开发人员和测试人员。

### 1.3 术语定义
| 术语 | 定义 |
|------|------|
| Uni-app | 基于 Vue.js 的跨平台开发框架 |
| Vuex | Vue.js 状态管理库 |
| Canvas | HTML5 画布元素，用于图形处理 |
| Storage | 小程序本地存储 API |

---

## 2. 系统架构设计

### 2.1 整体架构

```
┌─────────────────────────────────────────────────────────────┐
│                     微信小程序运行环境                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Uni-app 应用层                          │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │            页面层 (Pages)                     │    │   │
│  │  │  - 首页       - 生成器    - 日记    - 社区   │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │            组件层 (Components)               │    │   │
│  │  │  - retro-header   - xiufen-card             │    │   │
│  │  │  - filter-picker  - sticker-overlay          │    │   │
│  │  │  - loading-retro                              │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │            状态管理层 (Vuex Store)           │    │   │
│  │  │  - userInfo      - currentFilter            │    │   │
│  │  │  - stickers      - theme                   │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │            工具层 (Utils)                   │    │   │
│  │  │  - canvas-filter  - quote-generator        │    │   │
│  │  │  - storage        - theme                  │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              本地存储层 (Storage)                   │   │
│  │  - diaries    - works    - likes    - settings     │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 技术选型

| 技术领域 | 选型方案 | 版本要求 | 选型理由 |
|----------|----------|----------|----------|
| 开发框架 | Uni-app | 3.x | 跨平台支持，Vue语法，生态完善 |
| 开发语言 | JavaScript/TypeScript | ES6+ | 原生支持，性能优良 |
| 状态管理 | Vuex | 4.x | 官方推荐，状态共享 |
| 图片处理 | Canvas API | 2D Context | 原生支持，性能好 |
| 本地存储 | uni.Storage | - | 小程序原生API |
| 样式方案 | SCSS | - | 嵌套语法，变量支持 |
| 构建工具 | Vite | 4.x | 快速构建，HMR支持 |

### 2.3 目录结构

```
planClaw/
├── components/                  # 公共组件
│   ├── retro-header/            # 复古标题栏组件
│   │   └── retro-header.vue
│   ├── xiufen-card/             # 玉芬卡片组件
│   │   └── xiufen-card.vue
│   ├── filter-picker/           # 滤镜选择器组件
│   │   └── filter-picker.vue
│   ├── sticker-overlay/         # 贴纸叠加层组件
│   │   └── sticker-overlay.vue
│   └── loading-retro/            # 复古加载动画组件
│       └── loading-retro.vue
│
├── pages/                      # 页面
│   ├── index/                  # 首页
│   │   └── index.vue
│   ├── generator/              # 生成器模块
│   │   ├── avatar/             # 形象定制
│   │   │   └── avatar.vue
│   │   ├── quote/              # 语录生成
│   │   │   └── quote.vue
│   │   └── poster/             # 海报制作
│   │       └── poster.vue
│   ├── diary/                  # 日记模块
│   │   ├── list/               # 日记列表
│   │   │   └── list.vue
│   │   ├── create/             # 创建日记
│   │   │   └── create.vue
│   │   └── challenge/          # 每日挑战
│   │       └── challenge.vue
│   └── community/              # 社区模块
│       ├── square/             # 话题广场
│       │   └── square.vue
│       ├── topic/              # 话题详情
│       │   └── topic.vue
│       └── meme/               # 梗百科
│           └── meme.vue
│
├── static/                    # 静态资源
│   ├── images/                # 图片资源
│   │   ├── stickers/          # 贴纸素材
│   │   ├── backgrounds/       # 背景图
│   │   ├── templates/         # 模板图
│   │   ├── frames/            # 相框素材
│   │   ├── tabbar/            # 导航图标
│   │   └── avatars/           # 默认头像
│   └── fonts/                 # 字体文件
│
├── store/                    # Vuex状态管理
│   └── index.js              # Store入口文件
│
├── utils/                    # 工具函数
│   ├── canvas-filter.js      # Canvas滤镜处理
│   ├── quote-generator.js    # 语录生成器
│   ├── storage.js            # 本地存储封装
│   └── theme.js              # 主题样式
│
├── tests/                   # 测试文件
│   ├── unit/                # 单元测试
│   │   ├── storage.spec.js
│   │   ├── canvas-filter.spec.js
│   │   ├── quote-generator.spec.js
│   │   └── components.spec.js
│   ├── e2e/                 # E2E测试
│   │   ├── index.spec.js
│   │   ├── generator.spec.js
│   │   ├── diary.spec.js
│   │   └── community.spec.js
│   └── __mocks__/            # Mock文件
│       └── uni-app.js
│
├── docs/                     # 文档
│   ├── requirements.md       # 需求文档
│   ├── design.md             # 设计文档
│   ├── api.md                # API文档
│   └── deployment.md         # 部署文档
│
├── App.vue                   # 应用入口组件
├── main.js                   # 应用入口文件
├── manifest.json             # 应用配置
├── pages.json                # 页面路由配置
├── uni.scss                  # 全局样式变量
├── package.json              # 项目配置
├── vite.config.js            # Vite配置
├── jest.config.js            # Jest配置
└── README.md                 # 项目说明
```

---

## 3. 模块详细设计

### 3.1 玉芬生成器模块

#### 3.1.1 形象定制子模块

**类图**:
```
┌────────────────┐
│  AvatarPage    │
├────────────────┤
│ - canvas        │
│ - ctx           │
│ - originalImage│
│ - currentFilter│
│ - stickers     │
├────────────────┤
│ + chooseImage() │
│ + applyFilter() │
│ + addSticker()  │
│ + clearStickers()│
│ + saveImage()   │
└────────────────┘
         │
         ▼
┌────────────────┐
│ CanvasFilter    │
├────────────────┤
│ - FILTER_PRESETS│
├────────────────┤
│ + applyFilter() │
│ + addNoise()    │
│ + addVignette() │
│ + exportImage() │
└────────────────┘
```

**处理流程**:
1. 用户选择/拍摄照片 → 图片加载到Canvas
2. 选择滤镜 → 应用滤镜算法处理像素
3. 添加贴纸 → 贴纸叠加到Canvas
4. 保存 → 导出Canvas为图片，保存到本地

**滤镜算法设计**:
```javascript
// 滤镜处理流程
function applyFilter(imageData, filterName) {
  const filter = FILTER_PRESETS[filterName]
  
  // 1. 应用棕褐色效果 (Sepia)
  applySepia(imageData, filter.sepia)
  
  // 2. 调整饱和度
  adjustSaturation(imageData, filter.saturation)
  
  // 3. 色相旋转
  rotateHue(imageData, filter.hueRotate)
  
  // 4. 调整亮度
  adjustBrightness(imageData, filter.brightness)
  
  // 5. 调整对比度
  adjustContrast(imageData, filter.contrast)
  
  // 6. 可选：添加噪点
  addNoise(imageData, noiseLevel)
  
  // 7. 可选：添加暗角
  addVignette(imageData, vignetteIntensity)
  
  return imageData
}
```

#### 3.1.2 语录生成子模块

**类图**:
```
┌────────────────────┐
│   QuotePage         │
├────────────────────┤
│ - currentQuote     │
│ - currentCategory  │
│ - currentBg        │
│ - keyword          │
├────────────────────┤
│ + generateQuote()  │
│ + selectCategory() │
│ + selectBg()       │
│ + saveQuote()      │
│ + shareQuote()     │
└────────────────────┘
         │
         ▼
┌────────────────────┐
│  QuoteGenerator    │
├────────────────────┤
│ - QUOTE_TEMPLATES  │
│ - ADJECTIVES       │
│ - PHRASES          │
├────────────────────┤
│ + generateQuote()  │
│ + generateQuotes() │
│ + toXiufenStyle()  │
└────────────────────┘
```

**语录生成算法**:
```javascript
// 语录生成流程
function generateQuote(input, category) {
  // 1. 获取该分类的模板列表
  const templates = QUOTE_TEMPLATES[category]
  
  // 2. 随机选择一个模板
  const template = randomPick(templates)
  
  // 3. 替换模板中的占位符
  let quote = template
  quote = quote.replace(/{adj}/g, randomPick(ADJECTIVES))
  quote = quote.replace(/{keyword}/g, input || '实在')
  // ... 其他占位符替换
  
  // 4. 返回生成的语录
  return quote
}
```

#### 3.1.3 海报制作子模块

**海报合成流程**:
```
┌──────────────────────────────────────────────────────┐
│                     海报生成流程                       │
├──────────────────────────────────────────────────────┤
│                                                       │
│  1. 加载模板背景                                       │
│         ↓                                             │
│  2. 绘制用户照片（应用滤镜）                            │
│         ↓                                             │
│  3. 绘制标题文字                                       │
│         ↓                                             │
│  4. 绘制副标题文字                                     │
│         ↓                                             │
│  5. 绘制正文内容                                       │
│         ↓                                             │
│  6. 添加装饰元素                                       │
│         ↓                                             │
│  7. 导出Canvas为图片                                   │
│                                                       │
└──────────────────────────────────────────────────────┘
```

### 3.2 玉芬日记模块

#### 3.2.1 数据模型

**日记实体**:
```typescript
interface Diary {
  id: string              // 唯一标识，格式：diary_时间戳
  content: string         // 日记内容
  images: string[]        // 图片路径数组
  mood: string            // 心情emoji
  type: 'normal' | 'challenge'  // 日记类型
  createTime: number      // 创建时间戳
  updateTime: number      // 更新时间戳
}
```

**挑战记录实体**:
```typescript
interface ChallengeRecord {
  [dateKey: string]: {
    challengeId: string     // 挑战ID
    content: string         // 完成内容
    completeTime: number    // 完成时间戳
  }
}
```

#### 3.2.2 存储管理类设计

```javascript
class DiaryStorage {
  // 获取所有日记
  getAll(): Diary[]
  
  // 根据ID获取日记
  getById(id: string): Diary | null
  
  // 保存日记（新增或更新）
  save(diary: Diary): boolean
  
  // 删除日记
  delete(id: string): boolean
  
  // 获取指定日期的日记
  getByDate(date: Date): Diary[]
}
```

### 3.3 玉芬茶馆模块

#### 3.3.1 模拟数据设计

**话题数据**:
```typescript
interface Topic {
  id: number
  name: string          // 话题名称
  desc: string          // 话题描述
  count: number         // 参与人数
  postCount: number     // 内容数量
}
```

**内容数据**:
```typescript
interface Content {
  id: number
  userName: string      // 用户名
  avatar: string         // 头像
  time: string           // 发布时间
  topic: string          // 所属话题
  content: string        // 内容文本
  images: string[]       // 图片数组
  likeCount: number      // 点赞数
  commentCount: number   // 评论数
  isLiked: boolean       // 当前用户是否点赞
}
```

**梗词数据**:
```typescript
interface Meme {
  id: number
  name: string          // 梗词名称
  category: string       // 分类
  categoryName: string   // 分类名称
  desc: string           // 简要描述
  tags: string[]         // 标签
  meaning: string         // 详细释义
  origin: string          // 来源
  usage: string          // 用法说明
  examples: string[]     // 示例
}
```

---

## 4. 接口设计

### 4.1 工具模块接口

#### 4.1.1 Storage 接口

```typescript
// storage.js

/**
 * 日记存储接口
 */
export interface DiaryStorageAPI {
  getAll(): Diary[]
  getById(id: string): Diary | null
  save(diary: Partial<Diary>): boolean
  delete(id: string): boolean
}

/**
 * 作品存储接口
 */
export interface WorkStorageAPI {
  getAll(): Work[]
  getByType(type: string): Work[]
  save(work: Partial<Work>): boolean
  delete(id: string): boolean
}

/**
 * 点赞存储接口
 */
export interface LikeStorageAPI {
  getAll(): string[]
  isLiked(targetId: string): boolean
  toggle(targetId: string): { isLiked: boolean, success: boolean }
}

/**
 * 挑战存储接口
 */
export interface ChallengeStorageAPI {
  getAll(): Record<string, ChallengeRecord>
  getTodayStatus(): ChallengeRecord | null
  markTodayComplete(challengeId: string, content: string): boolean
  getTodayKey(): string
}
```

#### 4.1.2 Canvas Filter 接口

```typescript
// canvas-filter.js

/**
 * 滤镜预设
 */
export interface FilterPreset {
  name: string
  sepia: number       // 0-1
  saturation: number  // 0-2
  hueRotate: number   // -180 to 180
  brightness: number  // 0-2
  contrast: number    // 0-2
}

/**
 * 滤镜处理接口
 */
export interface CanvasFilterAPI {
  FILTER_PRESETS: Record<string, FilterPreset>
  applyFilter(ctx: CanvasContext, imageData: ImageData, filterName: string): ImageData
  addNoise(imageData: ImageData, intensity: number): ImageData
  addVignette(width: number, height: number, imageData: ImageData, intensity: number): ImageData
  drawSticker(ctx: CanvasContext, stickerPath: string, options: StickerOptions): Promise<void>
  exportCanvasToImage(canvas: HTMLCanvasElement, fileType?: string, quality?: number): Promise<string>
  saveToAlbum(filePath: string): Promise<void>
}
```

#### 4.1.3 Quote Generator 接口

```typescript
// quote-generator.js

/**
 * 语录生成器接口
 */
export interface QuoteGeneratorAPI {
  QUOTE_TEMPLATES: Record<string, string[]>
  generateQuote(input: string, category: string): string
  generateQuotes(input: string, count: number): string[]
  toXiufenStyle(text: string): string
}
```

### 4.2 组件接口

#### 4.2.1 RetroHeader 组件

```vue
<template>
  <view class="retro-header">
    <view v-if="showBack" class="back-btn" @click="goBack">
    <text class="back-icon">←</text>
    </view>
    <view class="title-area">
      <text class="main-title">{{ title }}</text>
      <text v-if="subtitle" class="sub-title">{{ subtitle }}</text>
    </view>
    <view v-if="showAction" class="action-btn" @click="$emit('action')">
      <text class="action-icon">{{ actionIcon }}</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'RetroHeader',
  props: {
    title: { type: String, default: '玉芬啊' },
    subtitle: { type: String, default: '' },
    showBack: { type: Boolean, default: true },
    showAction: { type: Boolean, default: false },
    actionIcon: { type: String, default: '⋯' }
  },
  methods: {
    goBack() {
    uni.navigateBack({
      fail: () => uni.switchTab({ url: '/pages/index/index' })
    })
  }
}
}
</script>
```

#### 4.2.2 FilterPicker 组件

```vue
<script>
export default {
  name: 'FilterPicker',
  props: {
    value: { type: String, default: 'retro-warm' },
    customFilters: { type: Object, default: null }
  },
  data() {
    return {
      currentValue: this.value,
      filters: this.customFilters || FILTER_PRESETS
    }
  },
  methods: {
    getFilterStyle(filterKey: string): string {
      const filter = this.filters[filterKey]
      return `sepia(${filter.sepia * 100}%) saturate(${filter.saturation * 100}%) ...`
    },
    selectFilter(key: string): void {
      this.currentValue = key
      this.$emit('input', key)
      this.$emit('change', key)
    }
  }
}
</script>
```

### 4.3 页面接口

#### 4.3.1 页面生命周期

```javascript
// 页面通用生命周期
export default {
  onLoad(options) {
    // 页面加载时初始化
  },
  onShow() {
    // 页面显示时刷新数据
  },
  onReady() {
    // 页面渲染完成
  },
  onHide() {
    // 页面隐藏
  },
  onUnload() {
    // 页面卸载
  }
}
```

#### 4.3.2 页面间通信

```javascript
// 页面跳转参数传递
uni.navigateTo({
  url: '/pages/diary/create/create?topicId=123&topicName=玉芬日常'
})

// 目标页面接收参数
onLoad(options) {
  const topicId = options.topicId
  const topicName = options.topicName
}

// 页面返回结果
// 使用 eventChannel
const eventChannel = this.getOpenerEventChannel()
eventChannel.emit('diarySaved', { id: 'diary_123' })
```

---

## 5. 状态管理设计

### 5.1 Vuex Store 结构

```javascript
// store/index.js
import { createStore } from 'vuex'

const store = createStore({
  state: {
    // 用户信息
    userInfo: null,
    
    // 当前选择的滤镜
    currentFilter: 'retro-warm',
    
    // 当前编辑的贴纸列表
    stickers: [],
    
    // 主题配置
    theme: {
      primary: '#D4A574',
      secondary: '#7BA087',
      accent: '#C44536'
    }
  },

  getters: {
    userInfo: state => state.userInfo,
    currentFilter: state => state.currentFilter,
    stickers: state => state.stickers,
    theme: state => state.theme
  },

  mutations: {
    SET_USER_INFO(state, userInfo) {
      state.userInfo = userInfo
    },

    SET_CURRENT_FILTER(state, filter) {
      state.currentFilter = filter
    },

    ADD_STICKER(state, sticker) {
      state.stickers.push(sticker)
    },

    UPDATE_STICKER(state, { index, sticker }) {
      if (index >= 0 && index < state.stickers.length) {
        state.stickers[index] = sticker
      }
    },

    REMOVE_STICKER(state, index) {
      state.stickers.splice(index, 1)
    },

    CLEAR_STICKERS(state) {
      state.stickers = []
    }
  },

  actions: {
    setUserInfo({ commit }, userInfo) {
      commit('SET_USER_INFO', userInfo)
    },

    setCurrentFilter({ commit }, filter) {
      commit('SET_CURRENT_FILTER', filter)
    },

    addSticker({ commit }, sticker) {
      commit('ADD_STICKER', sticker)
    },

    updateSticker({ commit }, payload) {
      commit('UPDATE_STICKER', payload)
    },

    removeSticker({ commit }, index) {
      commit('REMOVE_STICKER', index)
    },

    clearStickers({ commit }) {
      commit('CLEAR_STICKERS')
    }
  }
})

export default store
```

### 5.2 状态使用规范

```javascript
// 在组件中使用 Vuex
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapState(['currentFilter', 'stickers']),
    ...mapGetters(['theme'])
  },
  methods: {
    ...mapActions(['setCurrentFilter', 'addSticker', 'clearStickers'])
  }
}
```

---

## 6. 视觉设计规范

### 6.1 色彩体系

```scss
// uni.scss

// 主色调
$color-primary: #D4A574;       // 暖黄色
$color-primary-light: #E8C9A8;
$color-primary-dark: #B8956A;

// 辅助色
$color-secondary: #7BA087;     // 复古绿
$color-secondary-light: #9CB8A5;
$color-secondary-dark: #5D7D68;

// 强调色
$color-accent: #C44536;        // 砖红色
$color-accent-light: #D66B5E;
$color-accent-dark: #A33A2D;

// 背景色
$color-bg: #F5E6D3;            // 米黄背景
$color-bg-light: #FAF3EB;
$color-bg-card: #FFF8F0;

// 文字色
$color-text: #4A4A4A;
$color-text-light: #7A7A7A;
$color-text-muted: #A0A0A0;
$color-text-white: #FFFFFF;

// 边框色
$color-border: #E0D0C0;
$color-border-light: #EDE4D8;
```

### 6.5 UI组件规范（V1.1更新）

#### 6.5.1 渐变背景

```scss
// 头部渐变
background: linear-gradient(135deg, #D4A574 0%, #E8C9A8 100%);

// 挑战卡片渐变
background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);

// 按钮渐变
background: linear-gradient(135deg, #D4A574 0%, #C4956A 100%);
```

#### 6.5.2 卡片样式

```scss
// 通用卡片
.card {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

// 左边框强调卡片
.diary-card {
  border-left: 6rpx solid #D4A574;
}
```

#### 6.5.3 按钮样式

```scss
// 主要按钮
.btn-primary {
  background: linear-gradient(135deg, #C44536 0%, #E85A4F 100%);
  color: #FFFFFF;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(196, 69, 54, 0.3);
}

// 次要按钮
.btn-secondary {
  background: linear-gradient(135deg, #D4A574 0%, #C4956A 100%);
  color: #FFFFFF;
}
```

#### 6.5.4 动画效果

```scss
// 点击缩放
&:active {
  transform: scale(0.96);
}

// 心跳动画
@keyframes heartBeat {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}
```

### 6.2 字体规范

```scss
// 字体家族
$font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif;

// 字号
$font-size-xs: 20rpx;
$font-size-sm: 24rpx;
$font-size-base: 28rpx;
$font-size-md: 32rpx;
$font-size-lg: 36rpx;
$font-size-xl: 40rpx;
$font-size-xxl: 48rpx;
```

### 6.3 间距规范

```scss
$spacing-xs: 8rpx;
$spacing-sm: 16rpx;
$spacing-base: 24rpx;
$spacing-md: 32rpx;
$spacing-lg: 48rpx;
$spacing-xl: 64rpx;
```

### 6.4 圆角规范

```scss
$radius-sm: 8rpx;
$radius-base: 12rpx;
$radius-md: 16rpx;
$radius-lg: 24rpx;
$radius-xl: 32rpx;
$radius-round: 50%;
```

---

## 7. 安全设计

### 7.1 数据安全
- 所有用户数据仅存储在本地设备
- 不收集、不上传任何用户隐私信息
- 图片处理完全在本地完成

### 7.2 内容安全
- 对用户输入内容进行敏感词过滤
- 图片内容需符合平台规范
- 社区互动内容需审核

### 7.3 代码安全
- 避免XSS攻击：对用户输入进行转义
- 避免注入攻击：不执行动态代码
- 代码混淆：发布版本进行代码混淆

---

## 8. 性能设计

### 8.1 加载优化
- 图片懒加载
- 组件按需加载
- 静态资源CDN

### 8.2 渲染优化
- 虚拟列表（长列表场景）
- 图片压缩
- Canvas离屏渲染

### 8.3 存储优化
- 数据分片存储
- 缓存策略
- 定期清理过期数据

---

## 9. 测试设计

### 9.1 测试策略
- 单元测试：工具函数、组件
- E2E测试：页面流程
- 覆盖率目标：90%+

### 9.2 测试用例
详见 `tests/` 目录下的测试文件

---

## 附录

### A. 修订历史
| 版本 | 日期 | 修订内容 | 作者 |
|------|------|----------|------|
| V1.0 | 2024-04-04 | 初始版本 | Claude |
| V1.1 | 2026-04-05 | UI优化更新：首页、语录生成、日记、社区页面样式优化 | Claude |

### B. 参考文档
- Uni-app 官方文档
- Vue 3 官方文档
- 微信小程序开发文档
