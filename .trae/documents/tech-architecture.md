## 1. 架构设计

本项目为纯前端单页应用，所有数据存储在浏览器本地，无需后端服务。

```mermaid
graph TD
    A["浏览器"] --> B["React 应用层"]
    B --> C["订阅卡片组件"]
    B --> D["订阅列表组件"]
    B --> E["本地存储服务"]
    E --> F["localStorage"]
    C --> G["邮箱校验逻辑"]
    C --> H["3D 翻转动画"]
    C --> I["晃动动效"]
    D --> J["列表渲染"]
    D --> K["删除操作"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：Tailwind CSS@3
- **状态管理**：React useState + useEffect
- **本地存储**：浏览器 localStorage API
- **动画方案**：CSS 3D transforms + keyframes 动画
- **字体**：Google Fonts (Playfair Display + Source Sans Pro)

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| / | 主页 - 订阅卡片 + 订阅列表 |

本项目为单页面应用，仅一个主页面，无需多路由配置。

## 4. 数据模型

### 4.1 数据结构

订阅记录采用简单的对象数组结构存储在 localStorage 中：

```typescript
interface Subscription {
  id: string;
  email: string;
  createdAt: number;
}
```

### 4.2 存储键名

- localStorage key: `email_subscriptions`

### 4.3 数据操作

- **读取**：页面初始化时从 localStorage 读取所有订阅记录
- **添加**：订阅成功时添加新记录
- **删除**：用户点击删除按钮时移除对应记录
- **持久化**：每次数据变更后立即同步到 localStorage
