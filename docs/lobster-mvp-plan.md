# Lobster MVP Plan (WeChat MiniGame)

## Goal
Ship a WeChat MiniGame-ready MVP quickly with lobster reskin + rewarded video ad hooks.

## Scope (Week 1)
1. Reskin theme assets (character/UI/button palette)
2. Add game-over/result screen with 2 ad entries:
   - revive once
   - double reward
3. Integrate WeChat ad API wrapper (`wx.createRewardedVideoAd`)
4. Add per-round ad cap (max 2 prompts)
5. Add telemetry points: ad show / ad complete / ad skip / reward grant

## WeChat Adaptation
- Replace web-only APIs with wx platform adapters
- Configure `project.config.json` and mini game entry
- Asset size optimization for mini game package limits

## Deliverables
- Branch: `feat/lobster-mvp-phase1`
- `docs/lobster-mvp-plan.md`
- runnable mini game package in WeChat DevTools

## Risks
- API compatibility differences (DOM/window usage)
- input handling differences on touch devices
- ad fill / callback behavior on test environments
