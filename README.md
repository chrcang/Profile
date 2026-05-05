# Profile

响应式个人简历网站，无框架依赖，采用语义化 HTML、CSS 变量体系与移动端优先设计。

## 特性

- 深色 / 浅色模式切换
- 中英文国际化（i18n）
- 滚动动画与过渡效果
- 博客模块
- Docker 一键部署

## 技术栈

- HTML5 + CSS3 + Vanilla JavaScript
- 无框架、无构建工具
- 响应式设计（Mobile First）

## 项目结构

```
├── index.html          # 首页
├── blog.html           # 博客列表页
├── blog-post-*.html    # 博客文章
├── css/style.css       # 样式
├── js/main.js          # 脚本
├── assets/images/      # 图片资源
├── Dockerfile          # Docker 构建文件
└── docker-compose.yml  # Docker Compose 配置
```

## 本地运行

直接用浏览器打开 `index.html`，或启动一个本地服务器：

```bash
npx serve .
```

## Docker 部署

```bash
docker compose up -d
```

访问 `http://localhost:8088` 即可。
