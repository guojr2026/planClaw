# 玉芬啊 小程序 API 文档

**文档版本**: V1.0  
**编写日期**: 2024年4月4日  
**项目名称**: 玉芬啊 - 轻社交娱乐小程序

---

## 1. 概述

### 1.1 文档说明
本文档描述"玉芬啊"小程序的内部 API 接口，包括工具函数、组件接口和页面接口。

### 1.2 API 分类
- **Storage API**: 本地存储操作接口
- **Canvas Filter API**: 图片滤镜处理接口
- **Quote Generator API**: 语录生成接口
- **Component API**: 组件接口定义
- **Page API**: 页面接口定义

---

## 2. Storage API

### 2.1 DiaryStorage

日记数据存储接口。

#### 2.1.1 getAll()

获取所有日记列表。

**语法**:
```javascript
import { diaryStorage } from '@/utils/storage.js'

const diaries = diaryStorage.getAll()
```

**参数**: 无

**返回值**:
| 类型 | 描述 |
|------|------|
| `Diary[]` | 日记对象数组 |

**返回数据结构**:
```typescript
interface Diary {
  id: string              // 唯一标识
  content: string         // 日记内容
  images: string[]        // 图片路径数组
  mood: string            // 心情emoji
  type: 'normal' | 'challenge'  // 日记类型
  createTime: number      // 创建时间戳
  updateTime: number      // 更新时间戳
}
```

**示例**:
```javascript
const diaries = diaryStorage.getAll()
// 返回: [{ id: 'diary_123', content: '今天...', ... }, ...]
```

---

#### 2.1.2 getById(id)

根据ID获取单个日记。

**语法**:
```javascript
const diary = diaryStorage.getById(id)
```

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| id | string | 是 | 日记ID |

**返回值**:
| 类型 | 描述 |
|------|------|
| `Diary \| null` | 日记对象，未找到返回null |

**示例**:
```javascript
const diary = diaryStorage.getById('diary_123')
if (diary) {
  console.log(diary.content)
}
```

---

#### 2.1.3 save(diary)

保存日记（新增或更新）。

**语法**:
```javascript
const success = diaryStorage.save(diary)
```

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| diary | Partial\<Diary\> | 是 | 日记数据 |

**参数说明**:
- 如果传入 `id`，则更新现有日记
- 如果不传 `id`，则创建新日记（自动生成ID和时间戳）

**返回值**:
| 类型 | 描述 |
|------|------|
| `boolean` | 保存是否成功 |

**示例**:
```javascript
// 创建新日记
diaryStorage.save({
  content: '今天的心情...',
  mood: '😊',
  images: ['/path/to/image.jpg']
})

// 更新日记
diaryStorage.save({
  id: 'diary_123',
  content: '更新后的内容'
})
```

---

#### 2.1.4 delete(id)

删除指定日记。

**语法**:
```javascript
const success = diaryStorage.delete(id)
```

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| id | string | 是 | 日记ID |

**返回值**:
| 类型 | 描述 |
|------|------|
| `boolean` | 删除是否成功 |

**示例**:
```javascript
diaryStorage.delete('diary_123')
```

---

### 2.2 WorkStorage

用户作品存储接口。

#### 2.2.1 getAll()

获取所有作品。

**语法**:
```javascript
import { workStorage } from '@/utils/storage.js'

const works = workStorage.getAll()
```

**返回值**:
| 类型 | 描述 |
|------|------|
| `Work[]` | 作品对象数组 |

**返回数据结构**:
```typescript
interface Work {
  id: string              // 唯一标识
  type: 'avatar' | 'quote' | 'poster'  // 作品类型
  imagePath: string       // 图片路径
  filter: string          // 滤镜类型
  stickers: Sticker[]     // 贴纸列表
  template: number        // 模板索引
  title: string           // 标题
  content: string         // 内容
  createTime: number      // 创建时间戳
}
```

---

#### 2.2.2 getByType(type)

根据类型获取作品。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| type | string | 是 | 作品类型：'avatar' \| 'quote' \| 'poster' |

**返回值**:
| 类型 | 描述 |
|------|------|
| `Work[]` | 指定类型的作品数组 |

**示例**:
```javascript
const avatars = workStorage.getByType('avatar')
```

---

### 2.3 LikeStorage

点赞数据存储接口。

#### 2.3.1 isLiked(targetId)

检查是否已点赞。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| targetId | string | 是 | 目标内容ID |

**返回值**:
| 类型 | 描述 |
|------|------|
| `boolean` | 是否已点赞 |

---

#### 2.3.2 toggle(targetId)

切换点赞状态。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| targetId | string | 是 | 目标内容ID |

**返回值**:
```typescript
{
  isLiked: boolean,    // 操作后的点赞状态
  success: boolean     // 操作是否成功
}
```

**示例**:
```javascript
const result = likeStorage.toggle('content_123')
if (result.isLiked) {
  console.log('已点赞')
} else {
  console.log('已取消点赞')
}
```

---

### 2.4 ChallengeStorage

挑战记录存储接口。

#### 2.4.1 getTodayStatus()

获取今日挑战完成状态。

**返回值**:
| 类型 | 描述 |
|------|------|
| `ChallengeRecord \| null` | 今日完成记录，未完成返回null |

**返回数据结构**:
```typescript
interface ChallengeRecord {
  challengeId: string     // 挑战ID
  content: string         // 完成内容
  completeTime: number    // 完成时间戳
}
```

---

#### 2.4.2 markTodayComplete(challengeId, content)

标记今日挑战完成。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| challengeId | string | 是 | 挑战ID |
| content | string | 是 | 完成内容 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `boolean` | 标记是否成功 |

---

## 3. Canvas Filter API

### 3.1 滤镜预设

**常量**: `FILTER_PRESETS`

**数据结构**:
```typescript
interface FilterPreset {
  name: string        // 滤镜名称
  sepia: number       // 棕褐色强度 (0-1)
  saturation: number  // 饱和度 (0-2)
  hueRotate: number   // 色相旋转 (-180 to 180)
  brightness: number  // 亮度 (0-2)
  contrast: number    // 对比度 (0-2)
}

const FILTER_PRESETS: Record<string, FilterPreset> = {
  'retro-warm': { name: '暖黄复古', sepia: 0.3, saturation: 0.8, ... },
  'retro-fade': { name: '褪色怀旧', sepia: 0.4, saturation: 0.6, ... },
  'retro-film': { name: '胶片质感', sepia: 0.2, saturation: 0.9, ... },
  'retro-cool': { name: '冷调复古', sepia: 0.15, saturation: 0.7, ... },
  'retro-vivid': { name: '鲜艳复古', sepia: 0.25, saturation: 1.2, ... }
}
```

---

### 3.2 applyFilter(ctx, imageData, filterName)

应用滤镜到图像数据。

**语法**:
```javascript
import { applyFilter } from '@/utils/canvas-filter.js'

const result = applyFilter(ctx, imageData, 'retro-warm')
```

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| ctx | CanvasRenderingContext2D | 是 | Canvas上下文 |
| imageData | ImageData | 是 | 原始图像数据 |
| filterName | string | 是 | 滤镜名称 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `ImageData` | 处理后的图像数据 |

**处理流程**:
1. 应用棕褐色效果 (Sepia)
2. 调整饱和度
3. 色相旋转
4. 调整亮度
5. 调整对比度

**示例**:
```javascript
const canvas = uni.createCanvasContext('myCanvas', this)
const imageData = ctx.getImageData(0, 0, width, height)
const filteredData = applyFilter(ctx, imageData, 'retro-warm')
ctx.putImageData(filteredData, 0, 0)
```

---

### 3.3 addNoise(imageData, intensity)

添加胶片噪点效果。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| imageData | ImageData | 是 | 图像数据 |
| intensity | number | 是 | 噪点强度 (0-1) |

**返回值**:
| 类型 | 描述 |
|------|------|
| `ImageData` | 添加噪点后的图像数据 |

---

### 3.4 addVignette(width, height, imageData, intensity)

添加暗角效果。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| width | number | 是 | 图像宽度 |
| height | number | 是 | 图像高度 |
| imageData | ImageData | 是 | 图像数据 |
| intensity | number | 是 | 暗角强度 (0-1) |

**返回值**:
| 类型 | 描述 |
|------|------|
| `ImageData` | 添加暗角后的图像数据 |

---

### 3.5 exportCanvasToImage(canvas, fileType, quality)

导出Canvas为图片。

**参数**:
| 参数名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| canvas | HTMLCanvasElement | 是 | - | Canvas元素 |
| fileType | string | 否 | 'png' | 文件类型： 'png' \| 'jpeg' |
| quality | number | 否 | 1 | 图片质量 (0-1) |

**返回值**:
| 类型 | 描述 |
|------|------|
| `Promise<string>` | 图片临时路径 |

---

### 3.6 saveToAlbum(filePath)

保存图片到相册。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| filePath | string | 是 | 图片路径 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `Promise<void>` | 无返回值，失败时抛出异常 |

---

## 4. Quote Generator API
### 4.1 语录模板

**常量**: `QUOTE_TEMPLATES`

**数据结构**:
```typescript
const QUOTE_TEMPLATES = {
  daily: [
    '今天也是{adj}的一天呢~',
    '虽然{hard}，但是{hope}！',
    '咱们玉芬主打的就是一个{keyword}~',
    ...
  ],
  emotion: [...],
  inspirational: [...],
  pickup: [...]
}
```

---

### 4.2 generateQuote(input, category)

生成单条语录。

**语法**:
```javascript
import { generateQuote } from '@/utils/quote-generator.js'

const quote = generateQuote('开心', 'daily')
```

**参数**:
| 参数名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| input | string | 否 | '' | 用户输入关键词 |
| category | string | 否 | 'daily' | 语录分类 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `string` | 生成的语录文本 |

**示例**:
```javascript
generateQuote('快乐', 'daily')
// 返回: '今天也是快乐的一天呢~'

generateQuote('喜欢你', 'pickup')
// 返回: '你是我今天见过的最可爱的人'
```

---

### 4.3 generateQuotes(input, count)

批量生成语录。

**参数**:
| 参数名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| input | string | 否 | '' | 用户输入关键词 |
| count | number | 否 | 5 | 生成数量 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `string[]` | 语录数组 |

---

### 4.4 toXiufenStyle(text)

转换为玉芬体风格。

**参数**:
| 参数名 | 类型 | 必填 | 描述 |
|--------|------|------|------|
| text | string | 是 | 原始文本 |

**返回值**:
| 类型 | 描述 |
|------|------|
| `string` | 玉芬体文本 |

**示例**:
```javascript
toXiufenStyle('今天天气不错')
// 返回: '有一说一，今天天气不错啊'

toXiufenStyle('')
// 返回: 随机生成的玉芬语录
```

---

## 5. Component API

### 5.1 RetroHeader

复古风格导航栏组件。

**Props**:
| 属性名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| title | string | 否 | '玉芬啊' | 主标题 |
| subtitle | string | 否 | '' | 副标题 |
| showBack | boolean | 否 | true | 是否显示返回按钮 |
| showAction | boolean | 否 | false | 是否显示操作按钮 |
| actionIcon | string | 否 | '⋯' | 操作按钮图标 |

**Events**:
| 事件名 | 参数 | 描述 |
|--------|------|------|
| action | - | 操作按钮点击 |

**Slots**: 无

**使用示例**:
```vue
<retro-header
  title="形象定制"
  subtitle="一键变身"
  :show-back="true"
  :show-action="true"
  action-icon="✓"
  @action="handleSave"
/>
```

---

### 5.2 XiufenCard

玉芬卡片组件。

**Props**:
| 属性名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| title | string | 否 | '' | 卡片标题 |
| subtitle | string | 否 | '' | 卡片副标题 |
| avatar | string | 否 | '' | 头像路径 |
| showHeader | boolean | 否 | false | 是否显示头部 |
| showFooter | boolean | 否 | false | 是否显示底部 |
| showMore | boolean | 否 | false | 是否显示更多按钮 |
| noShadow | boolean | 否 | false | 是否移除阴影 |

**Events**:
| 事件名 | 参数 | 描述 |
|--------|------|------|
| more | - | 更多按钮点击 |

**Slots**:
| 插槽名 | 描述 |
|--------|------|
| default | 卡片内容 |
| footer | 卡片底部 |

**使用示例**:
```vue
<xiufen-card
  title="今日挑战"
  subtitle="每日更新"
  :show-header="true"
  :show-more="true"
  @more="handleMore"
>
  <view>卡片内容</view>
  <template #footer>
    <view>底部内容</view>
  </template>
</xiufen-card>
```

---

### 5.3 FilterPicker

滤镜选择器组件。

**Props**:
| 属性名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| value | string | 否 | 'retro-warm' | 当前选中滤镜 |
| customFilters | object | 否 | null | 自定义滤镜配置 |

**Events**:
| 事件名 | 参数 | 描述 |
|--------|------|------|
| input | filterKey: string | 选中滤镜（v-model） |
| change | filterKey: string | 选中滤镜变化 |

**使用示例**:
```vue
<filter-picker
  v-model="currentFilter"
  @change="handleFilterChange"
/>
```

---

### 5.4 StickerOverlay

贴纸叠加层组件。

**Props**:
| 属性名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| stickers | Sticker[] | 否 | [] | 贴纸列表 |
| bounds | object | 否 | { width: 300, height: 300 } | 边界范围 |

**Sticker数据结构**:
```typescript
interface Sticker {
  path: string       // 贴纸图片路径
  x: number          // X坐标
  y: number          // Y坐标
  scale: number      // 缩放比例
  rotation: number   // 旋转角度
  size: number       // 原始尺寸
}
```

**Events**:
| 事件名 | 参数 | 描述 |
|--------|------|------|
| update | { index: number, sticker: Sticker } | 贴纸更新 |
| remove | index: number | 贴纸删除 |

**使用示例**:
```vue
<sticker-overlay
  :stickers="stickerList"
  :bounds="{ width: 300, height: 400 }"
  @update="handleStickerUpdate"
  @remove="handleStickerRemove"
/>
```

---

### 5.5 LoadingRetro

复古加载动画组件。

**Props**:
| 属性名 | 类型 | 必填 | 默认值 | 描述 |
|--------|------|------|--------|------|
| visible | boolean | 否 | false | 是否显示 |
| text | string | 否 | '加载中...' | 加载文字 |

**使用示例**:
```vue
<loading-retro :visible="loading" text="生成中..." />
```

---

## 6. Page API

### 6.1 页面路由

**页面列表**:
| 路由 | 页面 | 参数 |
|------|------|------|
| `/pages/index/index` | 首页 | - |
| `/pages/generator/avatar/avatar` | 形象定制 | - |
| `/pages/generator/quote/quote` | 语录生成 | - |
| `/pages/generator/poster/poster` | 海报制作 | - |
| `/pages/diary/list/list` | 日记列表 | - |
| `/pages/diary/create/create` | 创建日记 | topicId, topicName |
| `/pages/diary/challenge/challenge` | 每日挑战 | - |
| `/pages/community/square/square` | 话题广场 | - |
| `/pages/community/topic/topic` | 话题详情 | id |
| `/pages/community/meme/meme` | 梗百科 | - |

---

### 6.2 页面跳转示例

```javascript
// 跳转到形象定制
uni.navigateTo({
  url: '/pages/generator/avatar/avatar'
})

// 跳转到创建日记（带参数）
uni.navigateTo({
  url: '/pages/diary/create/create?topicId=123&topicName=玉芬日常'
})

// 跳转到话题详情
uni.navigateTo({
  url: '/pages/community/topic/topic?id=1'
})

// 切换到Tab页面
uni.switchTab({
  url: '/pages/diary/list/list'
})

// 返回上一页
uni.navigateBack()
```

---

## 7. 错误处理

### 7.1 错误码

| 错误码 | 描述 |
|--------|------|
| STORAGE_ERROR | 存储操作失败 |
| IMAGE_LOAD_ERROR | 图片加载失败 |
| CANVAS_ERROR | Canvas操作失败 |
| FILTER_ERROR | 滤镜处理失败 |
| NETWORK_ERROR | 网络请求失败 |

### 7.2 错误处理示例

```javascript
try {
  const result = diaryStorage.save(diary)
  if (!result) {
    throw new Error('STORAGE_ERROR')
  }
} catch (error) {
  uni.showToast({
    title: '保存失败，请重试',
    icon: 'none'
  })
  console.error('Save diary failed:', error)
}
```

---

## 8. 版本历史

| 版本 | 日期 | 变更内容 |
|------|------|----------|
| V1.0 | 2024-04-04 | 初始版本 |
| V1.1 | 2026-04-05 | UI组件样式更新，新增渐变背景、卡片样式规范 |

---

## 附录

### A. 类型定义汇总

```typescript
// 日记类型
interface Diary {
  id: string
  content: string
  images: string[]
  mood: string
  type: 'normal' | 'challenge'
  createTime: number
  updateTime: number
}

// 作品类型
interface Work {
  id: string
  type: 'avatar' | 'quote' | 'poster'
  imagePath: string
  filter: string
  stickers: Sticker[]
  template: number
  title: string
  content: string
  createTime: number
}

// 贴纸类型
interface Sticker {
  path: string
  x: number
  y: number
  scale: number
  rotation: number
  size: number
}

// 滤镜预设类型
interface FilterPreset {
  name: string
  sepia: number
  saturation: number
  hueRotate: number
  brightness: number
  contrast: number
}

// 挑战记录类型
interface ChallengeRecord {
  challengeId: string
  content: string
  completeTime: number
}
```

### B. 完整导入示例

```javascript
// 导入所有工具
import {
  diaryStorage,
  workStorage,
  likeStorage,
  challengeStorage
} from '@/utils/storage.js'

import {
  FILTER_PRESETS,
  applyFilter,
  addNoise,
  addVignette,
  exportCanvasToImage,
  saveToAlbum
} from '@/utils/canvas-filter.js'

import {
  QUOTE_TEMPLATES,
  generateQuote,
  generateQuotes,
  toXiufenStyle
} from '@/utils/quote-generator.js'

// 导入组件
import RetroHeader from '@/components/retro-header/retro-header.vue'
import XiufenCard from '@/components/xiufen-card/xiufen-card.vue'
import FilterPicker from '@/components/filter-picker/filter-picker.vue'
import StickerOverlay from '@/components/sticker-overlay/sticker-overlay.vue'
import LoadingRetro from '@/components/loading-retro/loading-retro.vue'
```
