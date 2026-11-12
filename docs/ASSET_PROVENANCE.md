# 网站素材来源记录

更新时间：2026-11-10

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

用户在 2026-11-10 重新提供首页循环视频，并确认其用法为“有轻微动态、无限循环”的官网主视觉。该视频是已确认海报舞台的无文字动态底图。

- 本地来源：`/Users/beibeixv/Desktop/视频.mp4`
- 来源大小：约 6.7 MB
- 来源规格：1280×720、约 5.06 秒、H.264 视频与 AAC 音频，总码率约 11.2 Mbps
- 公开状态：`approvedForPublic: true`，仅限星光引力官网使用
- 视频衍生：`public/media/brand/hero-loop.m4v`
- 处理：使用 AVFoundation passthrough composition 保留原始 H.264 视频轨，不进行二次转码；移除 AAC 音轨并启用网络优化导出
- 衍生大小：约 6.6 MB。因源文件仅为 720p，优先保留原始码率，避免在 27 英寸全屏展示时叠加压缩损失
- 编码轨检查：包含 `vide` / `avc1`，不包含 `soun` / `mp4a`
- 静态封面：`public/media/brand/hero-poster.jpg`
- 封面处理：使用 macOS Quick Look 从动态底图生成无文字画面，再以 `sips` 转换为 JPEG，质量 82
- 封面尺寸：1280×720
- 封面大小：约 193 KB

页面中仍将视频标记为 `muted`。减少动态、Save-Data 或加载失败时使用静态封面。
