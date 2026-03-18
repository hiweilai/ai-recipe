# 🍳 AI食谱推荐助手

今天吃什么？AI帮你选！

## 功能

- ✅ 根据身份选择推荐菜谱（上班族、健身、减肥等）
- ✅ 选择餐次（早餐、午餐、晚餐）
- ✅ 选择食材偏好（必须有、不能有）
- ✅ 选择菜系（中餐、日料、韩式、西餐、东南亚）
- ✅ AI智能推荐菜谱（含详细步骤）

## 技术栈

- **前端**: Next.js 15 + React 19 + TypeScript
- **样式**: Tailwind CSS
- **后端**: Next.js API Routes

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产构建
npm run build
npm start
```

打开 http://localhost:3000

## 项目结构

```
src/
├── app/
│   ├── api/
│   │   └── recommend/    # 推荐API
│   ├── globals.css       # 全局样式
│   ├── layout.tsx        # 布局
│   └── page.tsx          # 主页面
├── components/           # 组件
└── data/
    └── recipes.ts        # 菜谱数据
```

## 开发进度

- [x] MVP需求文档
- [x] 项目初始化 (Next.js + Tailwind)
- [x] 前端页面开发 (5步流程)
- [x] 菜谱模板库整理 (30道)
- [ ] 后端API开发
- [ ] AI推荐逻辑接入
- [ ] 联调测试

---

Made with ❤️ by 张总
