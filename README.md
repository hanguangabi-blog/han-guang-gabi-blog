# han-guang-gabi-blog
夢想是成為小說家、以及做出像《夏日大作戰》中的虛擬遊戲「OZ」 綜合考量後以上都太難達成，決定目前先每天分享一則生活中學到的事，希望關注我的可以隨著我一起成長！可以買杯咖啡支持我！

## 寒光嘎逼：文章發布教學（Markdown + Jekyll）

網站：https://hanguangabi-blog.github.io/han-guang-gabi-blog/

**從現在起，一篇文章只要新增一個 Markdown 檔案，不必修改 HTML 或 JavaScript。** GitHub Pages 會在你提交後自動建置文章清單和全文。既有首頁、手機選單與 Donate 按鈕維持原狀。公開部落格僅顯示已正式發布的文章；示範文章已移至私人草稿庫。

### 發表文章

1. 開啟 [`_posts` 資料夾](https://github.com/hanguangabi-blog/han-guang-gabi-blog/tree/main/_posts)。
2. 點 **Add file → Create new file**，使用檔名 `YYYY-MM-DD-英文標題.md`，例如 `2026-12-06-my-first-story.md`。檔名中的英文標題請用小寫英文、數字和連字號，不要和現有文章重複。
3. 複製下方範本，把標題、日期、分類、摘要和文章內容換成自己的文字。
4. 按 **Commit changes**。網站會重新建置，首頁會自動新增預覽卡片，點進去就會開啟獨立文章頁面。

```markdown
---
title: "我的第一篇文章"
date: 2026-12-06 12:00:00 +0800
categories:
  - pharmacy
summary: "這裡填寫首頁預覽摘要。"
# 以下三項可選；不使用時可省略
# cover: "/images/my-cover.webp"
# social_image: "/images/my-share.png"
# math: false  # 確定不含公式時，可關閉公式載入
tags:
  - 藥學
  - 學習心得
---

這裡是文章第一段。

## 小標題

這裡是第二段，可以使用 **粗體**、*斜體*、條列清單及表格。

> 想留下的一段話。
```

分類代碼：`pharmacy`＝藥學、`miscellaneous`＝隨意雜筆、`psychology`＝心理學。每篇文章目前請填入其中一個分類代碼。新增分類修改 `_data/categories.yml`。

文章日期建議寫明 `+0800`（台灣時間）。**注意：這是公開儲存庫，任何檔案（包含 `_drafts`、`published: false` 的文章）都可能透過 GitHub 原始碼和歷史紀錄被其他人讀取。禁止在本儲存庫存放未公開文章、私人日記、登入資料、金鑰或任何需要保密的內容。**

**安全的草稿流程：**請先把未公開的文章保存在你的電腦、筆記軟體或**另一個 Private（私有）GitHub Repository**。確定要發表時，才將正式版新增到這個公開儲存庫的 `_posts/`。不要把私有草稿庫直接透過公開 GitHub Pages、Actions artifact 或 public commit 分享。

### 圖片及內容編輯

把圖片放進網站根目錄的 `images/`，Markdown 內請使用 `![替代文字]({{ '/images/圖片名稱.jpg' | relative_url }})`，確保獨立文章頁的圖片也能正確顯示。首頁直接連結到 `/articles/英文標題/`；既有 `?post=英文標題` 網址仍會透過 JavaScript 自動跳轉。修改已發表文章時，直接修改原來的 `_posts/*.md` 檔案，保留檔名以免舊連結失效。

**其他設定：**
- 網站名稱、簡介和 Donate 網址：`_config.yml` 裡的 `blog`。
- 分類名稱和卡片裝飾文字：`_data/categories.yml`。
- 首頁由 Jekyll 直接產生 HTML 文章卡片；不再下載全文 JSON 或 JavaScript。分類與搜尋在已呈現的卡片上執行。
- `cover` 可指定首頁卡片封面（網站根目錄相對路徑，例如 `/images/my-cover.webp`）；未設定時嘗試使用文章首圖，無首圖則保留分類裝飾。
- `social_image` 可指定社群分享封面，建議使用自有的 1200×630 PNG/JPEG；未指定則使用 `_config.yml` 的網站預設圖。文章的標題、摘要與正式網址會自動輸出至 Open Graph、Twitter Card 和結構化資料。
- 首頁不會載入 MathJax；文章頁預設支援公式，不含公式的文章可加上 `math: false` 關閉。
- Sitemap（網站地圖）：https://hanguangabi-blog.github.io/han-guang-gabi-blog/sitemap.xml，可選擇提交至搜尋引擎。
- `posts.js` 只保留相容用中繼資料，由 Jekyll 自動生成，不再由首頁載入。
- `published: false` 只控制 Jekyll 網站呈現，**不會保護公開 GitHub 上的原始文章**；需要保密的草稿不要上傳至此。
- 已部署的網站不會有密碼管理後台，文章由 GitHub 儲存庫維護。不要將私密資料、付款金鑰或未授權內容放進公開儲存庫。

### 交給 ChatGPT 發表

在已連接 GitHub 的對話中提供**確定可以公開**的文章標題、分類、正文（可附摘要、標籤、日期），並說「請發布到寒光嘎逼部落格」，我就可以協助新增或更新 `_posts/*.md`。如果只想存私人草稿，請指定一個私有儲存庫；**絕不將私人草稿提交到這個公開部落格**。

### 網站安全與原文核對

- 公開 GitHub Pages 的 HTML、JavaScript 和正式文章可被讀取與複製，F12 修改只影響該使用者本機畫面，無法禁止截圖偽造。
- 首頁和獨立文章頁均設有 CSP（內容安全政策）；文章尾端提供本站原始網址及 GitHub 原始檔，方便核對被轉貼內容。
- 本站並未採用禁止右鍵、禁止選取等無效反爬蟲手段；GitHub Pages 靜態託管不能直接依訪客 IP 限流。實際反爬蟲需要具備 WAF／Bot 管理功能的自訂網域代理服務。
- GitHub 帳號應使用 Passkey／2FA，審核授權 App，並在允許的方案下設定 main 分支保護。公開儲存庫不得放入私人草稿或憑證。
