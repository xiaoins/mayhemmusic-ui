# MAYHEM Music Platform

> 一个基于 Vue 3 + Vite 构建的现代音乐艺人平台前端项目，灵感来源于 Lady Gaga「MAYHEM」专辑视觉风格。采用暗色系高端设计语言，支持专辑浏览、歌词展示、巡演日期、商品商店、用户个人中心等功能。

![Demo](./demonstration/action.gif)

---

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue 3 | ^3.5 | 前端框架（Composition API + `<script setup>`） |
| Vite | ^8.0 | 构建工具 |
| Vue Router | ^4.6 | 路由管理 |
| Tailwind CSS | ^4.2 | 原子化 CSS |
| Material Symbols | - | 图标库 |
| Google Fonts | - | Syne / Space Mono / Hanken Grotesk 字体 |

---

## 项目演示

### 音乐首页（Artist Music Collection）

侧边栏分类导航 + 精选专辑 Hero + 音乐合集网格展示

![Music Home](./demonstration/musichome.png)

### 专辑详情（Album Detail）

专辑封面 Hero + 完整曲目列表 + 专辑信息 + Collector's Edition 推荐

![Songs List](./demonstration/songslist.png)

### 歌词页面（Lyrics View）

沉浸式歌词展示，支持 Verse/Chorus/Bridge 分段高亮显示，底部显示下一首导航

![Lyrics](./demonstration/minsongs.png)

### 商店 & Newsletter

商品展示 + Newsletter 订阅 + Featured Collection 精选集

![Shop](./demonstration/mallhome.png)

### 登录页面（Sign In）

分屏布局：左侧艺术封面 + 右侧登录表单，支持 Email/Google/Apple 登录

![Login](./demonstration/login.png)

---

## 功能模块与完成状态

### ✅ 已完成

| 模块 | 页面路由 | 说明 |
|------|----------|------|
| 音乐首页 | `/` | 精选专辑展示 + 专辑卡片网格 + 路由导航 |
| 艺人音乐集 | `/artist` | 侧边栏分类 + Hero Featured + 音乐合集 |
| 专辑详情 | `/album/:id` | 专辑信息 + 曲目列表 + 点击跳转歌词 |
| 歌词展示 | `/lyrics?trackId=xxx` | 动态歌词加载 + 分段展示 + Next Track |
| 巡演日期 | `/tour` | 巡演列表 + 售罄/可购状态标识 |
| 商品商店 | `/shop` | 新品展示 + Newsletter订阅 + 精选集合 |
| 用户登录 | `/login` | 登录表单 + Demo 模式 + 错误处理 |
| 用户中心 | `/profile` | 最近播放 + 喜欢曲目 + 保存商品 |
| 全局导航 | - | 顶部导航栏 + 登录状态切换 |
| Cookie 弹窗 | - | Cookie Consent Banner + localStorage 持久化 |
| 浮动播放器 | - | 全局音频控制 UI（右下角悬浮） |
| Mock API 层 | - | 模拟后端接口，200ms延迟，数据关联 |
| 用户状态管理 | - | Reactive Store：登录/登出/收藏/喜欢 |

### 🚧 待开发

| 模块 | 说明 |
|------|------|
| 真实后端 API | 替换 Mock 为真实 REST API（详见 `docs/backend-requirements.md`） |
| 音频播放功能 | 实际音频播放、进度条、音量控制 |
| 搜索功能 | 全局搜索（专辑/曲目/艺人） |
| 购物车 & 结算 | 商品加购、订单创建、支付流程 |
| 用户注册 | 完整注册流程 + 邮箱验证 |
| 第三方登录 | Google / Apple OAuth 接入 |
| 响应式移动端适配 | 移动端侧边栏抽屉、触摸手势优化 |
| 暗色/亮色主题切换 | 主题系统（当前仅暗色） |
| 国际化 (i18n) | 多语言支持 |
| SEO & SSR | Nuxt 3 迁移或 SSR 方案 |
| 播放历史持久化 | 真实记录用户播放行为 |
| 数据分析面板 | 管理后台数据可视化 |

---

## 项目结构

```
mayhem-music/
├── public/
├── src/
│   ├── api/                    # API 服务层
│   │   ├── mock/               # Mock 数据
│   │   │   ├── albums.js       # 专辑数据（6张）
│   │   │   ├── tracks.js       # 曲目 + 歌词数据
│   │   │   ├── tourDates.js    # 巡演数据（8场）
│   │   │   ├── products.js     # 商品数据（6件）
│   │   │   └── user.js         # 用户数据
│   │   ├── helpers.js          # delay 工具函数
│   │   ├── albumApi.js         # 专辑接口
│   │   ├── trackApi.js         # 曲目/歌词接口
│   │   ├── tourApi.js          # 巡演接口
│   │   ├── productApi.js       # 商品接口
│   │   └── userApi.js          # 用户接口
│   ├── stores/
│   │   └── userStore.js        # 用户状态管理（reactive）
│   ├── router/
│   │   └── index.js            # 路由配置
│   ├── views/                  # 页面组件
│   │   ├── HomeView.vue        # 首页
│   │   ├── ArtistView.vue      # 艺人音乐集
│   │   ├── AlbumDetailView.vue # 专辑详情
│   │   ├── LyricsView.vue      # 歌词页
│   │   ├── TourView.vue        # 巡演日期
│   │   ├── ShopView.vue        # 商品商店
│   │   ├── LoginView.vue       # 登录
│   │   └── ProfileView.vue     # 用户中心
│   ├── App.vue                 # 根组件（导航/播放器/Cookie）
│   ├── main.js                 # 入口文件
│   └── style.css               # 全局样式 + Tailwind
├── docs/
│   └── backend-requirements.md # 后端需求设计文档
├── demonstration/              # 演示素材
│   ├── action.gif              # 动态演示
│   ├── musichome.png           # 音乐首页截图
│   ├── songslist.png           # 专辑详情截图
│   ├── minsongs.png            # 歌词页截图
│   ├── mallhome.png            # 商店截图
│   └── login.png               # 登录页截图
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装与运行

```bash
# 克隆项目
git clone git@github.com:xiaoins/mayhemmusic-ui.git
cd mayhemmusic-ui

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

---

## 数据关联设计

项目采用 Mock API 模拟后端数据层，各实体间通过 ID 关联：

```
Album (id) ──1:N──► Track (albumId)
Track (id) ──1:1──► Lyrics (trackId)
User.likedTracks ──► Track.id
User.savedProducts ──► Product.id
User.recentlyPlayed ──► Track.id
Lyrics.nextTrackId ──► Track.id
```

所有 API 调用统一模拟 200ms 网络延迟，方便后续无缝替换为真实后端接口。

---

## 后端需求

完整的后端模块设计文档请参阅：[`docs/backend-requirements.md`](./docs/backend-requirements.md)

包含 8 个核心模块：用户认证、专辑管理、曲目管理、巡演管理、商品商店、用户交互、Newsletter、媒体资源。

---

## License

MIT
