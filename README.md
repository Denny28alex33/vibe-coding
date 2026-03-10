# Vibe Coding: 星空互動特效個人作品集 🌌

這是一份完整的教學文件，記錄了這個充滿「Vibe」的互動式數位名片是如何從零開始打造，並且推送到 GitHub 上的。您可以將這篇當作設計筆記與教材，未來也能獨立創作類似的網頁專案！

---

## 🚀 第一步：從本機連接到 GitHub 教學

在我們完成程式碼後，將專案備份並發布到 GitHub 是一個非常棒的習慣。以下是我們建立連線的完整流程：

### 1. 初始化 Git 儲存庫
開啟終端機 (Terminal)，將路徑切換到專案的資料夾內，然後執行：
```bash
git init
```
*這會在資料夾內建立一個隱藏的 `.git` 目錄，開始追蹤這些程式碼檔案的變更（想像成開始錄影您的編寫過程）。*

### 2. 新增與提交檔案 (Commit)
接著，我們告訴 Git 要追蹤目錄下的「所有檔案」，並建立第一個「存檔紀錄」：
```bash
git add .
git commit -m "Initial commit: Starry night portfolio"
```
*`git add .` 的點代表全部檔案，而 `commit -m` 後面引號內的文字是備註，方便以後知道這個存檔點做了什麼事。*

### 3. 設定遠端連接並推送 (Push)
我們需要把它跟 GitHub 上建立好的專案 (Repository) 連接起來。通常主要分支現在稱為 `main`：
```bash
# 確保我們目前的分支名稱是 main
git branch -M main

# 綁定您的 GitHub 網址，取名為 origin
git remote add origin https://github.com/Denny28alex33/vibe-coding.git

# 將本機的變更推送到雲端
git push -u origin main
```
> **💡 踩坑小紀錄 (Xcode License 問題)**
> 在 macOS 系統上，如果您是第一次深度使用命令列工具進行 Git 操作，可能會被系統權限阻擋，要求您同意 Apple SDKs 授權。
> **解決方法**：在終端機輸入 `sudo xcodebuild -license accept`，輸入電腦登入密碼後即可順利通關。

---

## 🎨 第二步：Vibe Coding 設計思路解密

「Vibe Coding」的核心在於不依賴龐大且冗長的框架，而是透過最純粹的技術展現極致的視覺美感。我們只使用了前端三劍客：**HTML + CSS + Vanilla JavaScript (原生 JS)**。

### 1. HTML 骨架 (`index.html`)
HTML 在這裡的職責非常簡單，只負責「定義結構」。
整個網頁只分為兩個大區塊：
- **星空背景：** `<canvas id="starfield"></canvas>`
  這是一個透明的畫布，被我們定型在整個網頁的最底層（`z-index: -1`）。
- **主視覺容器：** `<main class="container">`
  包含玻璃卡片、您的照片、文字介紹以及技能/社群連結按鈕，都被安穩地放置在 Canvas 的上層。

### 2. CSS 美學注入 (`style.css`)
CSS 是讓畫面充滿「高質感 Vibe」的魔法。我們用了幾個關鍵技術來提升設計感：

- **玻璃擬物化 (Glassmorphism)**
  這是近年非常流行的 UI 風格。我們不使用俗氣的實心背景色，而是透過半透明白色與背景模糊來達成特效：
  ```css
  .glass-card {
      background: rgba(255, 255, 255, 0.03); /* 極淡極淡的白色背景 */
      backdrop-filter: blur(16px);           /* 核心關鍵：把卡片後方的星空模糊化！ */
      border: 1px solid rgba(255, 255, 255, 0.1); /* 微弱的邊緣折射光，形塑立體感 */
  }
  ```
- **微互動與發光特效 (Micro-interactions)**
  比起單調的純色按鈕，我們在按鈕底層加上了會漸變的光暈特效 (`linear-gradient`)，並且在 `.avatar:hover img` 設定了緩慢放大的動畫。這確保了使用者的滑鼠經過每個角落，都有被驚豔到的視覺回饋。

### 3. JavaScript 星空動力學 (`main.js`)
這是專案中最具挑戰的部分。我們使用 HTML5 Canvas API 來手繪每一顆星星，並計算它們的物理運動。

- **粒子系統 (Particle System)**
  我們建立了一個名為 `Star` 的類別 (Class)。每一顆星星都是獨立個體，有自己的 `x`, `y` 座標，自己的大小，以及隨機的移動速度 (`vx`, `vy`)，甚至連閃爍變化的頻率都不一樣，創造出「視差感」(Parallax)。
- **無盡的動畫迴圈 (Animation Loop)**
  透過 `requestAnimationFrame(animate)`，我們的螢幕會以每秒約 60 次的頻率不斷重繪畫面。
  ```javascript
  // 在每一幀塗上一層帶有透明度的深色背景
  ctx.fillStyle = 'rgba(5, 5, 16, 0.2)'; 
  ctx.fillRect(0, 0, width, height);
  ```
  *(這裡的小心機：我們沒有把畫面完全清空，而是塗上透明度 0.2 的背景，這會讓移動中的星星在畫布上留下淡淡的「殘影」，營造出流星或宇宙的夢幻感！)*
- **游標互動演算法 (Mouse Interaction)**
  當滑鼠移動時，程式會捕捉游標座標，並利用畢氏定理去找出游標和每一顆星星目前的 **距離**：
  - 如果距離小於一定數值（如 150px），我們就畫一條線把它們連接起來，且距離越近線越亮。
  - 對於比較大顆的星星，我們還給予了「排斥力」的數學計算，稍微修改星星的 `x`, `y` 位置，產生游標可以推開群星的魔法操作感。

---

## 結語

**結構 (HTML)** 提供空間，**樣式 (CSS)** 賦予光彩，**動態邏輯 (JS)** 注入生命與互動。三者的完美配合造就了這款擁有極佳 Vibe 的數位名片。

您隨時可以打開 `index.html` 替換照片網址與文字，或在 `style.css` 裡嘗試不同的漸層色，把這份教學與程式碼當作沙盒，盡情玩耍吧！
