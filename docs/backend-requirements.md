# Mayhem Music 后端需求设计文档

## 一、项目概述

Mayhem Music 是一个音乐艺人平台，前端基于 Vue 3 构建，包含音乐浏览、专辑详情、歌词展示、巡演日期、商品商店、用户个人中心等功能模块。后端需要为前端提供 RESTful API 支持数据管理、用户认证、内容交互等业务。

---

## 二、技术选型建议

| 层面 | 建议方案 |
|------|----------|
| 语言/框架 | Node.js + Express / NestJS 或 Java Spring Boot |
| 数据库 | PostgreSQL（关系型主库）+ Redis（缓存/会话） |
| 文件存储 | OSS / S3（图片、音频资源） |
| 认证方式 | JWT + Refresh Token |
| API 风格 | RESTful JSON API |
| 文档工具 | Swagger / OpenAPI 3.0 |

---

## 三、核心模块设计

### 模块 1：用户认证模块（Auth）

#### 功能描述
处理用户注册、登录、登出、Token 刷新及会话管理。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/register` | 用户注册 |
| POST | `/api/auth/login` | 用户登录，返回 JWT |
| POST | `/api/auth/logout` | 用户登出，使 Token 失效 |
| POST | `/api/auth/refresh` | 刷新 Access Token |
| GET | `/api/auth/me` | 获取当前登录用户信息 |

#### 数据模型：User

```json
{
  "id": "string (UUID)",
  "name": "string",
  "email": "string (unique)",
  "password": "string (hashed)",
  "avatar": "string (URL)",
  "memberSince": "number (year)",
  "rank": "string",
  "concerts": "number",
  "role": "enum: user | admin",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

---

### 模块 2：专辑管理模块（Albums）

#### 功能描述
管理艺人专辑信息，支持按类型筛选、分页查询、推荐位配置。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/albums` | 获取专辑列表（支持筛选/分页） |
| GET | `/api/albums/:id` | 获取单个专辑详情 |
| GET | `/api/albums/featured` | 获取推荐/精选专辑 |
| POST | `/api/albums` | 创建专辑（管理员） |
| PUT | `/api/albums/:id` | 更新专辑信息（管理员） |
| DELETE | `/api/albums/:id` | 删除专辑（管理员） |

#### 数据模型：Album

```json
{
  "id": "string",
  "title": "string",
  "year": "string",
  "type": "enum: Albums | Singles | EPs | Soundtracks | Remixes",
  "artist": "string",
  "image": "string (URL)",
  "heroImage": "string (URL, nullable)",
  "description": "text",
  "releaseDate": "string",
  "label": "string",
  "genre": "string",
  "isFeatured": "boolean",
  "sortOrder": "number",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### 查询参数

| 参数 | 类型 | 说明 |
|------|------|------|
| type | string | 按专辑类型筛选 |
| year | string | 按年份筛选 |
| page | number | 页码（默认 1） |
| limit | number | 每页数量（默认 20） |
| sort | string | 排序字段（默认 releaseDate desc） |

---

### 模块 3：曲目管理模块（Tracks）

#### 功能描述
管理曲目数据，支持按专辑关联查询、歌词管理。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/tracks` | 获取所有曲目 |
| GET | `/api/tracks/:id` | 获取单个曲目信息 |
| GET | `/api/albums/:albumId/tracks` | 获取专辑下所有曲目 |
| GET | `/api/tracks/:id/lyrics` | 获取曲目歌词 |
| POST | `/api/tracks` | 创建曲目（管理员） |
| PUT | `/api/tracks/:id` | 更新曲目（管理员） |
| PUT | `/api/tracks/:id/lyrics` | 更新歌词（管理员） |

#### 数据模型：Track

```json
{
  "id": "string",
  "albumId": "string (FK -> Album.id)",
  "number": "string",
  "title": "string",
  "duration": "string",
  "explicit": "boolean",
  "hasLyrics": "boolean",
  "audioUrl": "string (URL, nullable)",
  "createdAt": "datetime"
}
```

#### 数据模型：Lyrics

```json
{
  "id": "string",
  "trackId": "string (FK -> Track.id)",
  "title": "string",
  "albumTitle": "string",
  "albumYear": "string",
  "trackNumber": "string",
  "duration": "string",
  "credits": "text",
  "image": "string (URL)",
  "sections": [
    {
      "type": "enum: verse | chorus | bridge | outro | intro",
      "label": "string (nullable)",
      "lines": ["string"]
    }
  ],
  "nextTrackId": "string (FK -> Track.id, nullable)"
}
```

---

### 模块 4：巡演管理模块（Tour）

#### 功能描述
管理巡演日期和活动信息，支持按时间/地区筛选，售票状态管理。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/tour-dates` | 获取巡演列表（支持筛选） |
| GET | `/api/tour-dates/:id` | 获取单场巡演详情 |
| POST | `/api/tour-dates` | 创建巡演日期（管理员） |
| PUT | `/api/tour-dates/:id` | 更新巡演信息（管理员） |
| DELETE | `/api/tour-dates/:id` | 删除巡演日期（管理员） |

#### 数据模型：TourDate

```json
{
  "id": "string",
  "date": "string",
  "year": "string",
  "city": "string",
  "venue": "string",
  "soldOut": "boolean",
  "ticketUrl": "string (URL, nullable)",
  "price": "string (nullable)",
  "doorsOpen": "string (nullable)",
  "showTime": "string (nullable)",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### 查询参数

| 参数 | 类型 | 说明 |
|------|------|------|
| year | string | 按年份筛选 |
| country | string | 按国家筛选 |
| upcoming | boolean | 仅显示未来场次 |

---

### 模块 5：商品商店模块（Products/Shop）

#### 功能描述
管理商品信息、分类展示、精选集合、购物车和订单流程。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/products` | 获取商品列表（支持分类筛选） |
| GET | `/api/products/:id` | 获取商品详情 |
| GET | `/api/products/new-arrivals` | 获取最新上架商品 |
| GET | `/api/products/featured-collection` | 获取精选集合 |
| POST | `/api/products` | 创建商品（管理员） |
| PUT | `/api/products/:id` | 更新商品（管理员） |
| DELETE | `/api/products/:id` | 删除商品（管理员） |
| POST | `/api/cart/items` | 添加商品到购物车 |
| GET | `/api/cart` | 获取当前购物车 |
| DELETE | `/api/cart/items/:id` | 移除购物车商品 |
| POST | `/api/orders` | 创建订单 |

#### 数据模型：Product

```json
{
  "id": "string",
  "title": "string",
  "price": "number (cents)",
  "priceDisplay": "string",
  "badge": "string (nullable, e.g. 'Limited', 'Exclusive')",
  "category": "enum: new-arrivals | vault | merch | vinyl",
  "image": "string (URL)",
  "description": "text",
  "stock": "number",
  "isActive": "boolean",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

#### 数据模型：FeaturedCollection

```json
{
  "id": "string",
  "title": "string",
  "season": "string",
  "image": "string (URL)",
  "productIds": ["string (FK -> Product.id)"],
  "isActive": "boolean"
}
```

---

### 模块 6：用户交互模块（User Interactions）

#### 功能描述
管理用户的收藏、喜欢、播放历史等个性化行为数据。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/user/recently-played` | 获取最近播放记录 |
| POST | `/api/user/recently-played` | 记录一次播放 |
| GET | `/api/user/liked-tracks` | 获取用户喜欢的曲目 |
| POST | `/api/user/liked-tracks/:trackId` | 添加喜欢 |
| DELETE | `/api/user/liked-tracks/:trackId` | 取消喜欢 |
| GET | `/api/user/saved-products` | 获取用户保存的商品 |
| POST | `/api/user/saved-products/:productId` | 保存商品 |
| DELETE | `/api/user/saved-products/:productId` | 取消保存 |

#### 数据模型：PlayHistory

```json
{
  "id": "string",
  "userId": "string (FK -> User.id)",
  "trackId": "string (FK -> Track.id)",
  "playedAt": "datetime"
}
```

#### 数据模型：UserLikedTrack

```json
{
  "userId": "string (FK -> User.id)",
  "trackId": "string (FK -> Track.id)",
  "createdAt": "datetime"
}
```

#### 数据模型：UserSavedProduct

```json
{
  "userId": "string (FK -> User.id)",
  "productId": "string (FK -> Product.id)",
  "createdAt": "datetime"
}
```

---

### 模块 7：Newsletter 订阅模块

#### 功能描述
管理邮件订阅，用于新品发布、巡演通知等推送。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/newsletter/subscribe` | 订阅 Newsletter |
| DELETE | `/api/newsletter/unsubscribe` | 取消订阅 |

#### 数据模型：Subscriber

```json
{
  "id": "string",
  "email": "string (unique)",
  "subscribedAt": "datetime",
  "isActive": "boolean"
}
```

---

### 模块 8：文件/媒体资源模块（Media）

#### 功能描述
统一管理图片、音频等媒体资源的上传与访问。

#### API 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/media/upload` | 上传文件（管理员） |
| GET | `/api/media/:id` | 获取文件信息 |
| DELETE | `/api/media/:id` | 删除文件（管理员） |

#### 说明
- 图片存储支持：专辑封面、商品图片、用户头像、巡演宣传图
- 音频存储支持：曲目音频文件（如后续支持在线播放）
- 建议使用 OSS/S3 + CDN 加速

---

## 四、数据关系图（ER 关系）

```
┌──────────┐       ┌──────────┐       ┌──────────┐
│   User   │       │  Album   │       │  Track   │
├──────────┤       ├──────────┤       ├──────────┤
│ id       │       │ id       │◄──┐   │ id       │
│ name     │       │ title    │   │   │ albumId  │──► Album
│ email    │       │ type     │   │   │ title    │
│ avatar   │       │ artist   │   │   │ duration │
│ rank     │       │ genre    │   │   │ explicit │
└────┬─────┘       └──────────┘   │   └────┬─────┘
     │                            │        │
     │  ┌───────────────┐         │        │
     ├──┤ UserLikedTrack│─────────┼────────┘
     │  └───────────────┘         │
     │  ┌───────────────┐         │   ┌──────────┐
     ├──┤UserSavedProduct│────────┼──►│ Product  │
     │  └───────────────┘         │   ├──────────┤
     │  ┌───────────────┐         │   │ id       │
     └──┤  PlayHistory  │─────────┘   │ title    │
        └───────────────┘             │ price    │
                                      │ category │
┌──────────┐    ┌──────────────┐      └──────────┘
│ TourDate │    │   Lyrics     │
├──────────┤    ├──────────────┤
│ id       │    │ trackId      │──► Track
│ date     │    │ sections[]   │
│ venue    │    │ nextTrackId  │──► Track
│ soldOut  │    │ credits      │
└──────────┘    └──────────────┘
```

---

## 五、通用设计规范

### 5.1 API 响应格式

**成功响应：**
```json
{
  "code": 200,
  "data": { ... },
  "message": "success"
}
```

**列表响应（带分页）：**
```json
{
  "code": 200,
  "data": {
    "items": [...],
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5
  },
  "message": "success"
}
```

**错误响应：**
```json
{
  "code": 401,
  "data": null,
  "message": "Unauthorized",
  "errors": [
    { "field": "email", "message": "Email is required" }
  ]
}
```

### 5.2 认证与权限

| 级别 | 说明 |
|------|------|
| Public | 无需认证：专辑列表、曲目、巡演、商品浏览 |
| User | 需 JWT：用户交互（收藏/喜欢/购物车/个人中心） |
| Admin | 需管理员权限：CRUD 管理操作 |

### 5.3 错误码规范

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未认证 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 409 | 资源冲突（如邮箱已注册） |
| 500 | 服务器内部错误 |

### 5.4 跨域与安全

- 配置 CORS 白名单（前端域名）
- 使用 Helmet 中间件处理安全头
- 请求频率限制（Rate Limiting）
- 输入参数校验（Joi / class-validator）
- SQL 注入防护（ORM 参数化查询）

---

## 六、模块优先级与开发顺序

| 优先级 | 模块 | 说明 |
|--------|------|------|
| P0 | 用户认证 | 基础依赖，所有用户相关功能前提 |
| P0 | 专辑管理 | 核心内容，首页/详情依赖 |
| P0 | 曲目管理 | 与专辑强关联，歌词页依赖 |
| P1 | 巡演管理 | 独立模块，可并行开发 |
| P1 | 商品商店 | 独立模块，可并行开发 |
| P1 | 用户交互 | 依赖认证模块完成 |
| P2 | Newsletter | 简单功能，低优先级 |
| P2 | 媒体资源 | 可先使用外部 URL，后期迁移 |

---

## 七、数据库表总览

| 表名 | 说明 | 预估数据量 |
|------|------|-----------|
| users | 用户表 | 10K+ |
| albums | 专辑表 | 50~200 |
| tracks | 曲目表 | 500~2000 |
| lyrics | 歌词表 | 500~2000 |
| tour_dates | 巡演日期表 | 100~500 |
| products | 商品表 | 50~200 |
| featured_collections | 精选集合表 | 5~20 |
| user_liked_tracks | 用户喜欢曲目关联表 | 100K+ |
| user_saved_products | 用户保存商品关联表 | 50K+ |
| play_history | 播放历史表 | 1M+ |
| subscribers | 订阅者表 | 10K+ |
| cart_items | 购物车商品表 | 10K+ |
| orders | 订单表 | 10K+ |
| media | 媒体资源表 | 1K+ |
