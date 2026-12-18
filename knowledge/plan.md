# 家齊高中「丟蟑螂大戰」計畫

## 願景

把目前的臺南家齊高中 3D 校園漫遊專案，發展成可在瀏覽器遊玩的搞笑校園小遊戲「丟蟑螂大戰」。玩家在校園場景中抓起蟑螂，朝其他角色互相投擲。蟑螂也會突然張開翅膀飛起來，改變方向與高度；起飛前可有短暫的翅膀抖動提示，讓飛行驚喜但仍可預判。遊戲呈現誇張、卡通化的追逐與閃避。

## 目前狀態

- 現有 GitHub 專案是 Three.js 校園 3D 漫遊，不是遊戲；入口為 `index.html`，主要程式位於 `src/`。
- 專案已有 `npm run build:pages`，產生 Pages 靜態網站用的 `dist/`，並設有 `npm test`。
- `.github/workflows/pages.yml` 已在推送至 `main` 時建置、執行測試並部署 GitHub Pages，也支援手動觸發。
- README 顯示既有漫遊網站為 `https://timcsy.github.io/CCSH_model/`。需確認 GitHub Pages 專案設定與實際部署狀態；此計畫尚未實作遊戲功能。

## 路線圖

### 已完成

- [x] 確認遊戲概念：家齊高中場景中，角色抓起蟑螂互相投擲的搞笑「丟蟑螂大戰」。
- [x] 確認蟑螂需要會飛，飛行前可用翅膀抖動提示。
- [x] 確認發布目標為 GitHub Actions 建置與 GitHub Pages 發布。
- [x] 盤點既有 Three.js 專案、建置指令、測試指令與 Pages workflow。

### 待完成

- [x] 定義第一版範圍：單人限時挑戰、命中移動角色得分、點擊/觸控操作；採獨立頁面，細節見 `knowledge/decision.md`。
- [x] 在家齊校園漫遊中加入遊戲模式切換與同一 3D 場景 HUD。
- [x] 在 Three.js 校園場景實作蟑螂、同學角色、抓取/投擲、碰撞命中計分及 45 秒回合。
- [x] 加入蟑螂地面遊走、抖翅起飛、空中飛行及落回場景。
- [ ] 決定並製作或挑選適合的卡通蟑螂、翅膀、投擲物與音效素材。
- [ ] 將遊戲整合至現有家齊高中 3D 校園場景；保留原有步行/鳥瞰與手機/桌面操作。
- [ ] 新增遊戲功能的自動化檢查，並確認建置輸出包含所需資產。
- [x] 更新 README，提供玩法說明與操作方式。
- [ ] 使用 GitHub Actions 建置並檢查遊戲；部署至 GitHub Pages 專案網址。
- [ ] 確認 GitHub Repository 的 Pages Source 設為 GitHub Actions，實際部署後檢查手機與桌面版。

第一階段狀態：已確認 repo 有 Pages workflow；遊戲實作尚未開始。第一版規則採可調整的原型預設。

第二階段狀態：新增獨立 Canvas 操作試驗稿；使用者確認正式遊戲必須在家齊高中既有 3D 場景內，故此稿不符合交付願景，下一步需整合進 `src/main.js` 主場景。

第四階段狀態：將遊戲改為主場景的 Three.js 模式，畫面沿用校園漫遊相機，遊戲角色及蟑螂錨定於玩家眼前的場景位置；已加入 45 秒回合、抓取/投擲、命中計分、蟑螂起飛及 README 操作說明。`npm run build` / `npm run build:pages` 成功；本機瀏覽器已確認家齊 3D 場景、HUD、開始回合與點擊互動。第一次 `npm test` 發現入口遮擋手機鳥瞰控制，修正後整套測試通過（含手機多點觸控、移動、平移縮放與控制列）。GitHub Actions workflow run 尚未取得資料，Pages 正式發布仍未驗證。

部署檢查更新：GitHub Actions API 查到 workflow runs 數量為 0；`.github/workflows/pages.yml` 已存在，本機 Pages build 通過。公開舊網址回應 404。可能需在 repo Settings 啟用 Actions 並將 Pages source 設為 GitHub Actions；建議及權限限制見 `knowledge/decision.md`。

## 發布方式

沿用 `.github/workflows/pages.yml`：推送至 `main` 後執行 `npm ci`、`npm run build:pages`、`npm test`，再將 `dist/` 發布到 GitHub Pages。若遊戲改變建置或資產需求，先更新 workflow 和 `scripts/package-pages.cjs`，確保部署包包含遊戲所需檔案。手動部署可由 GitHub Actions 的 workflow_dispatch 觸發。

## 完成條件

玩家能在已發布的 Pages 網站進入遊戲、抓起蟑螂朝其他角色投擲，並看到命中回饋、計分與回合結果；蟑螂會在場景中飛行，遊戲可在手機和桌面瀏覽器使用，GitHub Actions 建置及檢查成功。


第三階段狀態：修正飛行蟑螂上下邊界反彈並合併空中抓取判定。互動瀏覽器驗證未完成；目前可用瀏覽器清單沒有一般瀏覽器分頁，不能據此宣稱實機通過。

