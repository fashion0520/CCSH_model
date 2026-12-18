# 決策紀錄

## 2026-12-18｜第一版遊戲範圍

- **情境**：尚未指定玩家數、計分制、角色與遊戲區域，需要先建立可實作版本。
- **推薦並採用**：單人限時挑戰直接在現有 Three.js 家齊校園場景中進行；角色在玩家周邊校園空地移動，玩家抓取會飛的蟑螂再投向角色得分。
- **理由**：使用者明確指定要在家齊場景玩；簡化成另一張 Canvas 操場不符合目標。共用既有場景與視角、移動方式可保留校園漫遊體驗。
- **後續再決定**：正式多人連線；第一版以單人對場景角色挑戰驗證玩法。
- **更正**：獨立 Canvas 原型僅供試驗，不作為完成成果；新遊戲入口須啟用既有漫遊中的遊戲模式。

## 2026-12-18｜Pages 部署狀態

- **情況**：GitHub API 對 `fashion0520/CCSH_model` 回報 Actions workflow runs `total_count: 0`；公開 Pages 遊戲路徑曾回應 404。repo 中確有 `.github/workflows/pages.yml`，本機 `npm run build:pages` 可成功。
- **推薦**：在 repository Settings 確認 Actions 已啟用且允許工作流程；Pages 的 Build and deployment Source 選 GitHub Actions，然後重跑 `Deploy campus` workflow。確認正確 Pages 網域後更新 README 的舊 `timcsy.github.io` 網址。
- **目前能做的事**：workflow 檔與建置產物已備妥、變更已推到 `main`；GitHub API 沒有提供 workflow dispatch 工具，且 Pages 設定端點無權限讀取，不能從本地 repo 修改帳號/專案設定。
- **阻塞範圍**：正式 Pages 發布與最終 URL 驗證依賴 GitHub repository 設定可讀/可寫。建議 repo 管理者核對上列兩項設定；其他遊戲迭代可持續進行。
