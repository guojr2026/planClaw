# 玉芬啊 小程序部署文档

**文档版本**: V1.0  
**编写日期**: 2024年4月4日  
**项目名称**: 玉芬啊 - 轻社交娱乐小程序

---

## 1. 环境准备

### 1.1 开发环境要求

| 软件 | 版本要求 | 说明 |
|------|----------|------|
| Node.js | >= 16.0.0 | JavaScript运行环境 |
| npm | >= 8.0.0 | 包管理器 |
| 微信开发者工具 | 最新稳定版 | 小程序开发IDE |

### 1.2 安装 Node.js

**Windows系统**:
1. 访问 https://nodejs.org/
2. 下载 LTS 版本安装包
3. 运行安装程序，按提示完成安装
4. 验证安装:
   ```bash
   node -v
   npm -v
   ```

**Mac系统**:
```bash
# 使用 Homebrew 安装
brew install node

# 验证安装
node -v
npm -v
```

### 1.3 安装微信开发者工具

1. 访问 https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
2. 下载对应系统版本
3. 安装并登录微信账号

---

## 2. 项目配置

### 2.1 克隆项目

```bash
# 克隆项目到本地
git clone [项目仓库地址]
cd planClaw
```

### 2.2 安装依赖

```bash
# 安装项目依赖
npm install
```

### 2.3 配置微信小程序 AppID

编辑 `manifest.json` 文件:

```json
{
  "mp-weixin": {
    "appid": "你的微信小程序AppID"
  }
}
```

**获取AppID**:
1. 登录微信公众平台: https://mp.weixin.qq.com/
2. 进入「开发」→「开发管理」→「开发设置」
3. 复制 AppID (小程序ID)

---

## 3. 开发运行

### 3.1 启动开发服务器

```bash
# 启动微信小程序开发模式
npm run dev:mp-weixin
```

### 3.2 微信开发者工具导入

1. 打开微信开发者工具
2. 选择「导入项目」
3. 选择项目目录下的 `dist/dev/mp-weixin` 文件夹
4. 点击「导入」

### 3.3 开发调试

**开发者工具功能**:
- **模拟器**: 预览小程序效果
- **调试器**: Console、Network、Storage等调试面板
- **编译**: 重新编译项目
- **预览**: 生成预览二维码，手机扫码体验
- **上传**: 上传代码到微信后台

**热重载**:
- 修改代码后自动重新编译
- 开发者工具自动刷新预览

---

## 4. 构建打包

### 4.1 构建生产版本

```bash
# 构建微信小程序生产版本
npm run build:mp-weixin
```

构建产物位于: `dist/build/mp-weixin/`

### 4.2 构建配置说明

**vite.config.js**:
```javascript
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'

export default defineConfig({
  plugins: [uni()],
  build: {
    // 生产环境移除 console
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true
      }
    }
  }
})
```

### 4.3 静态资源优化

**图片压缩**:
```bash
# 安装图片压缩工具（可选）
npm install --save-dev vite-plugin-imagemin

# 配置 vite.config.js
import viteImagemin from 'vite-plugin-imagemin'

export default defineConfig({
  plugins: [
    uni(),
    viteImagemin({
      gifsicle: { optimizationLevel: 3 },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 80 }
    })
  ]
})
```

---

## 5. 上传发布

### 5.1 上传代码

**方式一: 开发者工具上传**:
1. 微信开发者工具中点击「上传」按钮
2. 填写版本号（如：1.0.0）
3. 填写项目备注
4. 点击「上传」

**方式二: CI/CD 自动上传**:
```bash
# 安装 miniprogram-ci
npm install --save-dev miniprogram-ci

# 创建上传脚本 upload.js
const ci = require('miniprogram-ci')
;(async () => {
  const project = new ci.Project({
    appid: '你的AppID',
    type: 'miniProgram',
    projectPath: 'dist/build/mp-weixin',
    privateKeyPath: 'private.key', // 私钥文件路径
    ignores: ['node_modules/**/*'],
  })
  const uploadResult = await ci.upload({
    project,
    version: '1.0.0',
    desc: '首个正式版本',
    setting: {
      es6: true,
      minify: true,
    },
    onProgressUpdate: console.log,
  })
  console.log(uploadResult)
})()

# 执行上传
node upload.js
```

### 5.2 获取上传密钥

1. 登录微信公众平台
2. 进入「开发」→「开发管理」→「开发设置」
3. 找到「小程序代码上传密钥」
4. 下载密钥文件 `private.key`
5. 配置IP白名单（服务器IP）

### 5.3 提交审核

1. 登录微信公众平台
2. 进入「版本管理」
3. 点击「提交审核」
4. 填写审核信息:
   - 功能页面: 首页
   - 功能描述: 轻社交娱乐小程序，提供形象定制、语录生成、海报制作、日记记录、社区互动等功能
5. 上传功能截图
6. 提交等待审核

### 5.4 发布上线

审核通过后:
1. 进入「版本管理」
2. 点击「发布」
3. 选择发布方式:
   - **全量发布**: 所有用户立即可用
   - **灰度发布**: 按比例逐步发布

---

## 6. 环境配置

### 6.1 环境变量

创建 `.env` 文件:
```bash
# 开发环境
NODE_ENV=development
VUE_APP_PLATFORM=mp-weixin

# 生产环境
NODE_ENV=production
VUE_APP_PLATFORM=mp-weixin
```

### 6.2 配置文件

**pages.json** - 页面路由配置:
```json
{
  "pages": [...],
  "globalStyle": {...},
  "tabBar": {...}
}
```

**manifest.json** - 应用配置:
```json
{
  "name": "玉芬啊",
  "appid": "",
  "versionName": "1.0.0",
  "versionCode": 100,
  "mp-weixin": {
    "appid": "",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "postcss": true,
      "minified": true
    }
  }
}
```

---

## 7. 服务器配置（可选）

### 7.1 云服务器要求

如果后续需要后端服务:

| 配置项 | 最低要求 | 推荐配置 |
|--------|----------|----------|
| CPU | 1核 | 2核+ |
| 内存 | 1GB | 2GB+ |
| 存储 | 20GB | 50GB+ |
| 带宽 | 1Mbps | 5Mbps+ |

### 7.2 Nginx 配置示例

```nginx
server {
    listen 80;
    server_name api.xiufen.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 7.3 HTTPS 配置

```bash
# 安装 certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d api.xiufen.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 8. CI/CD 配置

### 8.1 GitHub Actions

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy Mini Program

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '16'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build:mp-weixin
      
      - name: Upload to WeChat
        run: |
          npm install -g miniprogram-ci
          miniprogram-ci upload \
            --ppid ${{ secrets.WECHAT_APPID }} \
            --ppv ${{ github.event.head_commit.message }} \
            --pproject-path dist/build/mp-weixin \
            --pprivate-key-path private.key
        env:
          WECHAT_APPID: ${{ secrets.WECHAT_APPID }}
```

### 8.2 密钥配置

在 GitHub 仓库设置中添加 Secrets:
- `WECHAT_APPID`: 微信小程序 AppID
- `WECHAT_PRIVATE_KEY`: 上传密钥内容

---

## 9. 监控与日志

### 9.1 微信后台监控

登录微信公众平台查看:
- **用户分析**: 访问趋势、用户画像
- **使用分析**: 页面访问、操作路径
- **错误日志**: 小程序错误日志
- **性能监控**: 启动耗时、内存占用

### 9.3 自定义日志

```javascript
// 日志工具
const logger = {
  info(message, data = {}) {
    console.log(`[INFO] ${new Date().toISOString()} ${message}`, data)
  },
  error(message, error = {}) {
    console.error(`[ERROR] ${new Date().toISOString()} ${message}`, error)
    // 可上报到日志服务
  }
}

// 使用
logger.info('User saved diary', { diaryId: '123' })
logger.error('Failed to load image', error)
```

---

## 10. 运维指南

### 10.1 日常检查

| 检查项 | 频率 | 说明 |
|--------|------|------|
| 错误日志 | 每日 | 检查是否有异常错误 |
| 用户反馈 | 每日 | 处理用户投诉和建议 |
| 版本状态 | 每周 | 检查审核状态和版本覆盖 |
| 性能指标 | 每周 | 关注启动时间和内存占用 |

### 10.2 版本回滚

1. 登录微信公众平台
2. 进入「版本管理」
3. 选择历史版本
4. 点击「回退」

### 10.3 紧急修复流程

```mermaid
graph LR
    A[发现问题] --> B[修复代码]
    B --> C[本地测试]
    C --> D[构建打包]
    D --> E[上传代码]
    E --> F[提交审核]
    F --> G{加急审核}
    G -->|通过| H[发布上线]
    G -->|未通过| B
```

### 10.4 备份策略

```bash
# 备份本地存储数据
#!/bin/bash
BACKUP_DIR="/backup/xiufen"
DATE=$(date +%Y%m%d)

# 备份源代码
tar -czf $BACKUP_DIR/source_$DATE.tar.gz /path/to/planClaw

# 备份构建产物
tar -czf $BACKUP_DIR/build_$DATE.tar.gz /path/to/planClaw/dist

# 保留最近30天备份
find $BACKUP_DIR -name "*.tar.gz" -mtime +30 -delete
```

---

## 11. 常见问题

### 11.1 上传失败

**问题**: 上传时报错 "appid不匹配"

**解决**:
1. 检查 `manifest.json` 中的 appid
2. 确认上传密钥与 appid 对应
3. 检查 IP 白名单配置

### 11.2 审核被拒

**常见拒绝原因**:
1. **功能不完整**: 确保所有功能可正常使用
2. **内容违规**: 检查用户生成内容审核机制
3. **类目不符**: 确认小程序类目选择正确
4. **隐私协议**: 确保隐私保护指引完整

### 11.3 白屏问题

**排查步骤**:
1. 检查控制台错误日志
2. 确认基础库版本兼容性
3. 检查网络请求状态
4. 清除缓存重试

### 11.4 图片加载失败

**可能原因**:
1. 图片路径错误
2. 图片未包含在项目中
3. 图片格式不支持
4. 图片过大

**解决方案**:
```javascript
// 使用正确的图片路径
<image src="/static/images/example.png" />

// 网络图片需配置域名
// manifest.json
{
  "mp-weixin": {
    "urlCheck": false  // 开发时可关闭
  }
}
```

---

## 12. 联系方式

### 12.1 技术支持
- **项目仓库**: [GitHub仓库地址]
- **问题反馈**: [Issues地址]

### 12.2 微信开放平台
- **文档中心**: https://developers.weixin.qq.com/miniprogram/dev/framework/
- **社区论坛**: https://developers.weixin.qq.com/community/

---

## 附录

### A. 版本历史
| 版本 | 日期 | 变更内容 |
|------|------|----------|
| V1.0 | 2024-04-04 | 初始版本 |

### B. 检查清单

**上线前检查**:
- [ ] AppID 配置正确
- [ ] 版本号已更新
- [ ] 测试用例全部通过
- [ ] 敏感词过滤功能正常
- [ ] 隐私协议已更新
- [ ] 功能截图已准备
- [ ] 审核说明已填写

**上线后检查**:
- [ ] 真机测试通过
- [ ] 功能正常使用
- [ ] 数据统计正常
- [ ] 用户反馈渠道畅通
