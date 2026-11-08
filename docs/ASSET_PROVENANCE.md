# 网站素材来源记录

更新时间：2026-11-08

## 公开使用依据

本文件记录进入 `public/media/` 的网页衍生素材。用户在 2026-11-06 明确要求使用所提供素材完成本机官网，并在审阅后部署到其公司网站。当前素材只用于本项目；不据此推断素材可以转授权或用于其他项目。

最终公网部署前仍需由用户检查页面中的具体构图、项目名称与公开范围。

## UI 模块素材包

- 本地来源：`Starlight_Gravity_Web_UI_Modules_COMPLETE_v2`
- 提供者：用户
- 类型：用户提供的 AI 生成品牌与项目视觉模块
- 具体生成模型与参数：未提供
- 本次处理：只复制网页优化 WebP 和一个 SVG；未提交原始 PNG 或完整素材包
- 元数据：WebP 与 SVG 不包含个人照片、二维码或联系方式
- 公开状态：`approvedForPublic: true`，仅限星光引力官网使用

进入仓库的文件：

```text
public/media/brand/star.svg
public/media/brand/ufo.webp
public/media/brand/jellyfish.webp
public/media/brand/display-pedestal.webp
public/media/brand/ai-chip.webp
public/media/environment/data-ribbon.webp
public/media/projects/nunu/robot-cat.webp
public/media/projects/nunu/agent-ring.webp
public/media/projects/living-canvas/finished-frame.webp
public/media/projects/living-canvas/system-stack.webp
public/media/projects/noonnoon-hotel/hotel-building.webp
public/media/projects/noonnoon-hotel/hotel-key.webp
```

## 首页循环视频

用户此前提供的五秒首页循环视频已完成技术检查，但在 2026-11-08 继续开发时，原桌面路径和系统索引中均未找到该文件。因此当前本机版本使用分层静态视觉，不把视频或临时抽帧写入仓库。

重新接入视频时必须：

- 使用无文字版本。
- 去除音轨。
- 启用 fast start。
- 生成静态 poster。
- 为减少动态和省流量模式提供静态降级。
- 在本文件补充新文件的来源、处理方式和公开状态。
