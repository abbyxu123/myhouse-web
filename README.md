# 星光引力公司官网

上海星光引力数字科技有限公司的正式官网。网站把公司介绍与创始人实践纳入同一条叙事，将“创意视觉 + AI 软件体验 + 智能硬件 + 产品策略”呈现为一套完整能力，而不是彼此分离的服务列表。

## 当前状态

第一版工程已完成本机预览，尚未部署到正式域名。

- 流动式首页：以已确认海报构图和静音循环视频为主视觉，串联整合能力、项目、方法、公司与创始人、个人主页与联系入口。
- 独立项目页：nunu 幸运食物决策机、画间 Living Canvas、心象大酒店。
- 独立公司页、能力页、个人主页与联系页，支持深层链接；心象大酒店详情页可继续前往 [noonnoon.live](https://noonnoon.live)。
- 桌面横屏、竖屏触摸屏、键盘操作和减少动态模式已纳入自动测试。
- 项目文案均采用已核实的中性表达，未公开虚构客户、荣誉、成果或个人身份。

## 本地运行

需要 Node.js 和本机 Chrome。当前项目使用 npm，因本机系统中的 pnpm 运行时与 macOS 不兼容。

```bash
npm install
npm run dev
```

默认预览地址是 `http://localhost:3000`。

## 质量检查

```bash
npm test
npm run lint
npm run build
npm run test:e2e
```

`npm run test:e2e` 使用本机 Chrome，验证公司到项目再到联系的完整路径、个人主页入口、NoonNoon 外部网址、1200×675 横屏、675×1200 竖屏、横向溢出与减少动态模式。

首页在允许动态且未开启省流量时加载静音、行内播放、无限循环的视频；减少动态、Save-Data 或视频不可用时保留静态封面。标题、说明、导航与按钮始终是可读取、可操作的 HTML，而不是烤进视频。

## 公开内容与素材

- 页面、内容数据和素材注册表彼此分离。
- 只有 `verified: true` 且 `approvedForPublic: true` 的内容才能进入公开页面。
- 仓库仅保留经处理的网页衍生图；母版、压缩包、证书扫描和私人材料不进入 Git。
- 现有公开图像来自用户提供的 AI 视觉素材，详见 [素材溯源](docs/ASSET_PROVENANCE.md)。

## 重要路径

- `/`：公司首页
- `/capabilities`：整合能力
- `/projects`：项目总览
- `/projects/[slug]`：可分享的独立项目页
- `/about`：公司与创始人
- `/profile`：同时面向职业机会与合作展示的个人主页／CV 结构
- `/contact`：合作联系

## 发布

正式主域名预计使用 `www.techtechtown.top`，根域名转向 `www`。发布前仍需本人确认创始人公开姓名及证书姓名关系、正式头像、CV 事实、邮箱或工作微信二维码，以及可下载简历 PDF；未确认内容当前不会渲染。完整要求见 [部署前检查清单](docs/DEPLOYMENT_CHECKLIST.md)。

## 文档

- [正式官网设计方案](docs/plans/2026-11-06-starlight-gravity-official-site-design.md)
- [实施计划](docs/plans/2026-11-06-starlight-gravity-official-site-implementation.md)
- [内容与素材规范](docs/CONTENT_AND_ASSET_GUIDE.md)
- [AI 与开发协作规则](AGENTS.md)

本项目不授权他人复用个人照片、作品、视觉设计或品牌素材。
