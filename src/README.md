# Multiplatform Refactor Skeleton

该目录用于 2048 引擎化重构：

- `core/`：纯逻辑（无平台依赖）
- `modes/`：多玩法接口与模式实现
- `platform/`：wx/my/tt/web 统一适配层

> 下一阶段会将此骨架接入 Cocos Creator 工程脚本目录并完成可运行版本。


当前锁定主推模式：`Drop Merge 2048`（见 `src/modes/dropMerge2048.ts` 与 `docs/drop-merge-2048-rules-params-draft.md`）。
