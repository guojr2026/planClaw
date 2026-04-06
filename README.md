# 玉芬啊 - 微信小程序

接地气的轻社交娱乐小程序，主打怀旧复古风格。

## 项目简介

"玉芬啊"是基于"玉芬"网络热梗开发的轻社交娱乐小程序，打造接地气、有共鸣的年轻化内容社区。

### 核心功能

1. **玉芬生成器**
   - 形象定制：上传照片，一键生成玉芬风格形象
   - 语录生成：输入文字，自动转化为玉芬体表达
   - 海报制作：生成90年代风格的个人海报

2. **玉芬日记**
   - 接地气生活记录
   - 每日土味挑战
   - 怀旧相册风格展示

3. **玉芬茶馆**
   - 话题广场
   - 梗百科
   - 社区互动

## 技术栈

- **框架**: Uni-app (Vue 3)
- **UI风格**: 复古怀旧风
- **图片处理**: Canvas API
- **状态管理**: Vuex 4
- **数据存储**: 本地存储（无后端版本）

## 项目结构

```
planClaw/
├── components/          # 公共组件
│   ├── retro-header/    # 复古标题栏
│   ├── xiufen-card/     # 玉芬卡片
│   ├── filter-picker/   # 滤镜选择器
│   ├── sticker-overlay/ # 贴纸叠加层
│   └── loading-retro/   # 复古加载动画
├── pages/               # 页面
│   ├── index/           # 首页
│   ├── generator/       # 玉芬生成器
│   ├── diary/           # 玉芬日记
│   └── community/       # 玉芬茶馆
├── static/              # 静态资源
│   └── images/          # 图片资源
├── store/               # Vuex状态管理
├── utils/               # 工具函数
│   ├── canvas-filter.js # Canvas滤镜处理
│   ├── quote-generator.js # 语录生成器
│   ├── storage.js       # 本地存储封装
│   └── theme.js         # 主题样式
├── App.vue
├── main.js
├── manifest.json        # 应用配置
├── pages.json           # 页面路由配置
└── uni.scss             # 全局样式变量
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
# 微信小程序
npm run dev:mp-weixin
```

### 构建

```bash
# 微信小程序
npm run build:mp-weixin
```

## 配置说明

### 微信小程序 AppID

在 `manifest.json` 中配置你的微信小程序 AppID：

```json
{
  "mp-weixin": {
    "appid": "你的AppID"
  }
}
```

### 添加静态资源

需要在 `static/images/` 目录下添加以下资源：

- `tabbar/` - 底部导航栏图标
  - home.png / home-active.png
  - diary.png / diary-active.png
  - community.png / community-active.png
- `stickers/` - 贴纸素材
- `backgrounds/` - 背景图
- `templates/` - 海报模板
- `avatars/` - 默认头像

## 视觉规范

### 色彩

- 主色：#D4A574（暖黄色）
- 辅色：#7BA087（复古绿）
- 强调色：#C44536（砖红色）
- 背景：#F5E6D3（米黄）

### 字体

- 标题：手写风格
- 正文：圆润复古

## 测试

### 测试配置

项目使用 Jest 进行单元测试和E2E测试。

```bash
# 运行测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

### 测试覆盖率

项目测试覆盖率达到 90% 以上。

- **单元测试**: 工具函数、存储模块、滤镜处理、语录生成器
- **组件测试**: 公共组件渲染和交互
- **E2E测试**: 页面流程和功能

### 测试文件结构

```
tests/
├── __mocks__/          # Mock文件
│   └── uni-app.js      # uni-app API模拟
├── unit/               # 单元测试
│   ├── storage.spec.js
│   ├── canvas-filter.spec.js
│   ├── quote-generator.spec.js
│   └── components.spec.js
└── e2e/                # E2E测试
    ├── index.spec.js
    ├── generator.spec.js
    ├── diary.spec.js
    └── community.spec.js
```

## 文档

- [需求文档](./docs/requirements.md) - 详细功能需求说明
- [概要设计文档](./docs/design.md) - 系统架构和模块设计
- [API文档](./docs/api.md) - 接口说明和使用示例
- [部署文档](./docs/deployment.md) - 部署和运维指南
- [更新日志](./CHANGELOG.md) - 版本更新记录

## 开发进度

- [x] 项目初始化
- [x] 公共组件开发
- [x] 玉芬生成器
- [x] 玉芬日记
- [x] 玉芬茶馆
- [x] 视觉优化（V1.1 UI全面升级）
- [x] 测试与调试（覆盖率 90%+）
- [x] 文档编写

## 后续计划

- [ ] 接入后端API
- [ ] AI图片风格转换
- [ ] 用户账号体系
- [ ] 更多互动游戏
- [ ] 虚拟玉芬养成

## License

MIT
