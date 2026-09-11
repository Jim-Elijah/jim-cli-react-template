# React + TypeScript + Vite

通用 React 项目模板，包含：

- **核心**：React 19、TypeScript、React Router、Axios、Ant Design、Sass
- **工程化**：Vite、ESLint、Stylelint、Markdownlint、Prettier、Husky、lint-staged、Commitlint
- **基础能力**：多环境变量、`@/` 路径别名、基础布局、404、全局 Loading、Error Boundary

## 开始

```bash
pnpm install
pnpm dev
```

## 脚本

| 命令                               | 说明                              |
| ---------------------------------- | --------------------------------- |
| `pnpm dev`                         | 开发环境                          |
| `pnpm build`                       | 生产构建                          |
| `pnpm build:staging`               | 预发构建（`--mode staging`）      |
| `pnpm preview`                     | 预览构建产物                      |
| `pnpm lint` / `pnpm lint:fix`      | ESLint + Stylelint + Markdownlint |
| `pnpm lint:style` / `pnpm lint:md` | 仅样式 / 仅 Markdown 检查         |
| `pnpm format`                      | Prettier 格式化                   |

## 目录结构

```text
src/
├── assets/          # 静态资源与全局样式
├── components/      # 公共组件（Layout / Loading / ErrorBoundary）
├── router/          # 路由配置（懒加载）
├── store/           # Context 全局状态
├── services/        # Axios 封装与接口
├── utils/           # 工具函数
├── views/           # 页面
├── App.tsx
└── main.tsx
```

## 环境变量

通过 `.env.development` / `.env.staging` / `.env.production` 配置：

- `VITE_APP_TITLE` — 应用标题
- `VITE_API_BASE_URL` — 接口 baseURL
- `VITE_APP_ENV` — 环境标识
