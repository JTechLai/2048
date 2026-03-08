# 2048 多平台引擎化重构架构（wx / my / tt）

> 分支：`feat/lobster-multiplatform-refactor`  
> 当前锁定主推模式：**Drop Merge 2048**  
> 目标：将现有 2048 升级为可上架微信/支付宝/抖音小游戏的“纯逻辑 + 平台适配 + 多玩法”架构。

## 1. 技术路线（强制目标对齐）

**主路线：Cocos Creator 3.8 LTS + TypeScript + Platform Adapter 层**

选择原因：
1. Cocos Creator 原生支持导出微信小游戏 / 支付宝小游戏 / 抖音小游戏。
2. 资源与场景管理成熟，适合后续换皮、活动玩法、广告场景化运营。
3. TS 工程化对“纯逻辑 Core”与“平台能力”解耦更友好。

## 2. 分层设计

```txt
src/
  core/      # 纯逻辑：棋盘状态、结算规则、分数计算（无平台依赖）
  modes/     # 多玩法接口：DropMerge(主推) / Classic / 其他扩展
  platform/  # 平台能力适配：wx/my/tt 广告、存储、登录、分享
```

### 2.1 core（纯逻辑）
- 不允许直接访问 `wx/my/tt/cc/window/document`。
- 输入输出只使用普通对象（POJO）。
- 可单测、可复用到任意渲染层（Cocos/H5/Node）。

### 2.2 modes（玩法接口）
- 定义统一 `IMode` 协议。
- 每种模式仅实现差异化规则（出生规则、计分、结束条件、奖励机制）。
- 当前主线优先实现 `DropMerge2048Mode`，其他模式作为扩展保留。

### 2.3 platform（平台适配层）
- 对外暴露统一 `IPlatformAdapter`。
- 内部实现 `wxAdapter / myAdapter / ttAdapter / webAdapter`。
- 统一能力域：
  - Storage（本地存档）
  - Ad（激励视频/Banner/插屏）
  - Auth（登录能力，可空实现）
  - Share（分享能力，可扩展）

## 3. 统一 API 规范（Platform Adapter）

`IPlatformAdapter` 核心能力：
- `storage.get/set/remove`
- `ad.init/showRewarded/showBanner/hideBanner`
- `auth.login`
- `share.share`

适配映射（核心差异）

| 能力 | 微信(wx) | 支付宝(my) | 抖音(tt) |
|---|---|---|---|
| 存储 | `wx.getStorageSync/setStorageSync` | `my.getStorageSync/setStorageSync` | `tt.getStorageSync/setStorageSync` |
| 激励视频 | `wx.createRewardedVideoAd` | `my.createRewardedAd`（按SDK能力适配） | `tt.createRewardedVideoAd` |
| Banner | `wx.createBannerAd` | `my.createBannerAd`（按可用性降级） | `tt.createBannerAd` |
| 登录 | `wx.login` | `my.getAuthCode` / 平台授权链路 | `tt.login` |
| 分享 | `wx.shareAppMessage` | `my.shareAppMessage` | `tt.shareAppMessage` |

> 注：支付宝广告接口在不同基建版本存在差异，落地时以官方最新小游戏 API 文档为准，Adapter 内做 feature-detect 与 graceful fallback。

## 4. Drop Merge 2048 模式在架构中的落位

### 4.1 模式核心
- 玩家不再四向滑动全盘，而是**选择列投放数字块（Drop）**。
- 数字块下落并在落点触发合并（Merge）。
- 同值碰撞触发升级，支持连锁合并与连击加分。

### 4.2 Core 承担职责
- 下落模拟（含阻挡判定）
- 合并链结算顺序（避免同帧重复合并）
- 终局判定（顶部阻塞/无可投放）
- 分数与连击统计

### 4.3 Cocos 场景层职责
- 下落/合并动效
- 触控列选择与预览
- UI（分数、连击、结算、广告入口）

## 5. 构建与工程落地

阶段化推进：
1. **Phase A（已完成）**：目录骨架 + 接口定义 + 文档。
2. **Phase B（进行中）**：将 `core` 接入 Cocos 场景层，跑通 **Drop Merge 2048** 最小可玩循环。
3. **Phase C**：接入三平台 Adapter 与广告位策略。
4. **Phase D**：参数调优 + 提审合规收口。

## 6. 广告与商业化约束（统一策略）

- 激励视频：失败后可获得一次“清理顶行阻塞”或“额外投放机会”（每局 1 次上限）。
- Banner：首页/结算页展示，局中关键操作区不遮挡。
- 兜底：广告拉取失败不阻断主流程。

## 7. 今日可见成果

- 已创建 `src/core` / `src/platform` / `src/modes` 初始骨架。
- 已定义跨平台 Adapter 接口与 wx/my/tt 基础实现占位。
- 已补充 Drop Merge 规则与参数草案文档。
- 已产出三平台上架检查清单（docs 下独立文件）。
