# 2048
A small clone of [1024](https://play.google.com/store/apps/details?id=com.veewo.a1024), based on [Saming's 2048](http://saming.fr/p/2048/) (also a clone). 2048 was indirectly inspired by [Threes](https://asherv.com/threes/).

Made just for fun. [Play it here!](http://gabrielecirulli.github.io/2048/)

The official app can also be found on the [Play Store](https://play.google.com/store/apps/details?id=com.gabrielecirulli.app2048) and [App Store!](https://itunes.apple.com/us/app/2048-by-gabriele-cirulli/id868076805)

### Contributions

[Anna Harren](https://github.com/iirelu/) and [sigod](https://github.com/sigod) are maintainers for this repository.

Other notable contributors:

 - [TimPetricola](https://github.com/TimPetricola) added best score storage
 - [chrisprice](https://github.com/chrisprice) added custom code for swipe handling on mobile
 - [marcingajda](https://github.com/marcingajda) made swipes work on Windows Phone
 - [mgarciaisaia](https://github.com/mgarciaisaia) added support for Android 2.3

Many thanks to [rayhaanj](https://github.com/rayhaanj), [Mechazawa](https://github.com/Mechazawa), [grant](https://github.com/grant), [remram44](https://github.com/remram44) and [ghoullier](https://github.com/ghoullier) for the many other good contributions.

### Screenshot

<p align="center">
  <img src="https://cloud.githubusercontent.com/assets/1175750/8614312/280e5dc2-26f1-11e5-9f1f-5891c3ca8b26.png" alt="Screenshot"/>
</p>

That screenshot is fake, by the way. I never reached 2048 :smile:

## Contributing
Changes and improvements are more than welcome! Feel free to fork and open a pull request. Please make your changes in a specific branch and request to pull into `master`! If you can, please make sure the game fully works before sending the PR, as that will help speed up the process.

You can find the same information in the [contributing guide.](https://github.com/gabrielecirulli/2048/blob/master/CONTRIBUTING.md)

## Lobster MVP Phase1 改造计划（微信小游戏 + 广告 + 换皮）

### 目标
- 在 **7天内** 交付可提审的微信小游戏版本（保留 2048 核心玩法，增加可商业化能力）。
- 提供 H5 与微信小游戏双端构建，优先保证微信端稳定与流畅。

### 一、微信小游戏改造
1. **运行时适配（P0）**
   - 将 `localStorage` 封装为 `storageAdapter`，在微信端切换到 `wx.getStorageSync / wx.setStorageSync`。
   - 输入层统一：触屏滑动事件抽象，兼容 H5 与微信触摸事件。
   - 去除/隔离 DOM 依赖（弹层、提示、按钮），统一为可替换 UI 层。
2. **构建与包体（P0）**
   - 新增微信小游戏打包配置（目录输出到 `dist/weapp`）。
   - 资源压缩与按需加载，首包体积控制在提审友好范围。
3. **平台能力（P1）**
   - 增加分享触发点（高分、复活后破纪录）。
   - 增加基础埋点：局开始/结束、失败原因、广告曝光/完成。

### 二、广告位设计（P0）
- **激励视频广告**：
  - 失败后可看广告获得一次「撤销一步」或「继续一次」机会（每局上限 1 次）。
  - 广告失败兜底：按钮置灰 + 文案提示，不阻塞结算。
- **Banner 广告**：
  - 主界面底部常驻，局内按需显示，避免遮挡关键操作区域。
- **插屏广告（可选）**：
  - 每 2~3 局结算后触发一次，严格频控。

### 三、换皮方向（P1）
- 主题：`Lobster 2048`（海洋配色 + 龙虾主视觉）。
- 改造项：
  - 数字方块替换为“海洋物种阶梯”图标（贝壳→鱼→龙虾等）。
  - UI 文案与字体统一（开局、失败、复活、分享）。
  - 音效替换（合成音效、失败音效、激励完成音效）。

### 四、1周 MVP 排期
- D1: 代码解耦（存储/输入/UI 适配层）
- D2: 微信运行与打包跑通
- D3: 广告 SDK 接入（激励+Banner）
- D4: 换皮资源接入 + UI 调整
- D5: 埋点与结算流程联调
- D6: 真机兼容与性能优化
- D7: 提审包与回归清单

### 五、今日内执行清单
- [ ] 完成平台适配层脚手架（storage/input/ui）
- [ ] 确认微信开发者工具可运行最小版本
- [ ] 补齐广告位占位与失败兜底逻辑
- [ ] 出首版龙虾主题视觉占位图
- [ ] 提交首个可运行改造 PR（分支：`feat/lobster-mvp-phase1`）

## License
2048 is licensed under the [MIT license.](https://github.com/gabrielecirulli/2048/blob/master/LICENSE.txt)

## Donations
I made this in my spare time, and it's hosted on GitHub (which means I don't have any hosting costs), but if you enjoyed the game and feel like buying me coffee, you can donate at my BTC address: `1Ec6onfsQmoP9kkL3zkpB6c5sA4PVcXU2i`. Thank you very much!
