---
title: "胃竇、主動脈的藥效學實驗筆記"
date: 2026-12-07 14:56:00 +0800
categories:
  - pharmacy
summary: "*競爭性抑制? 非競爭性抑制?* 用兩種平滑肌比較"
tags:
  - "藥理學"
  - "藥效學"
  - "受體"
  - "平滑肌"
  - "實驗札記"
cover: "/images/aorta-3-2.webp"
social_image: "/images/social-pharmacodynamics.png"
social_image_width: 1200
social_image_height: 630
math: true
---

* 胃竇（gastric antrum）平滑肌：Ach引起收縮
* 主動脈（aorta）血管平滑肌：Adrenaline引起收縮

## 一、本次重要結論？
　　胃竇（gastric antrum）平滑肌： 含 M2 與 M3 兩種亞型；<u>其中 M2 數量最多</u>，<u>而 <strong>M3</strong> 是直接引發<strong>平滑肌收縮的主要受體</strong>。</u>

　　主動脈（aorta）血管平滑肌：分佈 α1與 β2 腎上腺素受體（Adrenergic receptors），其中又以 **α1 受體為主**。

## 二、胃竇：Atropine 與 Verapamil，究竟差在哪裡？

### 1.  ACh 讓胃竇收縮

　　胃腸平滑肌具有蕈毒鹼受體（muscarinic receptor）**M2 與 M3**。<u>M2 在數量上占優勢</u>，但<u>本次</u>胃竇收縮實驗<u><strong>M3 是重要受體</strong></u>。

　　ACh → M3（\\(G_q\\)）→ 磷脂酶 C（PLC）→ IP3 → 細胞內 \\(\mathrm{Ca}^{2+}\\) 上升 → 平滑肌收縮。

### 2. Atropine：競爭同一個受體位置(即競爭性抑制)

　　因此，教科書理想的濃度－反應曲線會**向右移動**，代表達到同樣反應需更高濃度 ACh，\\(\mathrm{EC}_{50}\\) 增加；若受體系統及濃度範圍允許，**\\(E_{\max}\\) 可維持不變**。

### 3. Verapamil：L 型鈣離子通道阻斷劑（L-type calcium channel blocker)→(即非競爭性抑制)

　　Verapamil可以降低進入細胞的 \\(\mathrm{Ca}^{2+}\\)。它不是與 ACh 爭奪 M3 結合位，而是在收縮下游發揮**功能性的抑制**。

　　在典型示意曲線中，Verapamil 可能使最大收縮能力下降，表現為 **\\(E_{\max}\\) 降低**。
> *Verapamil：造成下游鈣通道阻斷，屬於「功能性拮抗」*。

## 三、主動脈：阻斷 α 與阻斷 β，會看到一樣的反應嗎？

　　在這次腎上腺素實驗中，觀察重點是主動脈血管平滑肌的兩條訊息路徑：

- **α1 腎上腺素受體（α1-adrenergic receptor）**：主要經 \\(G_q\\)/PLC/IP3 促進細胞內 \\(\mathrm{Ca}^{2+}\\) 上升，傾向**收縮**。
- **β2 腎上腺素受體（β2-adrenergic receptor）**：典型經 \\(G_s\\)/cAMP 訊息途徑促進平滑肌**舒張**；但實際反應受物種、血管段、內皮完整性與刺激條件影響。



### 1. Phentolamine：阻斷 α1／α2，削弱收縮<u>主路徑</u>

![圖 3-2：主動脈對照組]({{ '/images/aorta-3-2.webp' | relative_url }})

*圖 3-2　主動脈對照組。*

![圖 3-3：預添加 Phentolamine]({{ '/images/aorta-3-3.webp' | relative_url }})

*圖 3-3　預添加 Phentolamine。*

　　Phentolamine是**非選擇性 α1/α2 受體拮抗劑**。與無預處理的圖 3-2 相較，圖 3-3 的 Adr 低至中等濃度區段（實驗標示約 `-5` 到 `-3`）收縮較不明顯，
**符合 α 受體參與主動脈收縮的預期**。

### 2. Propranolol：阻斷 β1／β2，整體圖形接近對照

![圖 3-4：預添加 Propranolol]({{ '/images/aorta-3-4.webp' | relative_url }})

*圖 3-4　預添加 Propranolol。*

　　Propranolol是**非選擇性 β1／β2 受體拮抗劑**。圖 3-4 的收縮型態大致接近對照組 3-2，並未出現如 Phentolamine 預處理那樣明顯的收縮減弱。
**補充**：在 `Adr -5, 3 μL` 附近出現的微幅上升，**可能**與抑制 β2 的舒張作用有關。

> 這裡談的是**離體主動脈的實驗反應**，而不是比較兩種藥物誰的臨床效果比較強。臨床作用會取決於適應症、劑量、器官以及整體生理調節，不能從這張圖直接推論。


## 四、今天真正學到的藥效學

　　以前讀到最大效應（maximum effect, \\(E_{\max}\\)）與半最大有效濃度（half-maximal effective concentration, \\(\mathrm{EC}_{50}\\)），我常以為只要看到曲線變高或變低，就知道答案。
今天才理解：**必須先知道量的是什麼、藥物在哪個環節作用，才能判斷曲線代表什麼。**

　　看似相近的收縮，可以源於不同機轉；看似不同的反應，也可能混著受體訊息、鈣離子、累加給藥、清洗與儀器歸零等因素。
  
> 好的實驗筆記，應該同時留下「我看到什麼」、「我認為為什麼」與「目前還不能證明什麼」。

---

### 延伸閱讀與資料界線

- [Muscarinic agonists and antagonists: effects on gastrointestinal function](https://pubmed.ncbi.nlm.nih.gov/22222706/)：胃腸平滑肌的 M2、M3 受體分工。
- [DailyMed — Atropine sulfate](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80a31286-a741-4440-b200-290c08925d06)：Atropine 的競爭性拮抗。
- [DailyMed — Verapamil hydrochloride](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5f665d08-e1e4-422a-88c2-d8834abf9e1a)：L 型鈣離子通道抑制。
- [Adrenergic β receptor response in rat thoracic aorta](https://pmc.ncbi.nlm.nih.gov/articles/PMC5863045/)：大鼠主動脈 β 受體反應與實驗條件。

*圖 3-2 至 3-4 為 2026 年 12 月 7 日課堂的原始實驗記錄；圖 2-1 至 2-4 尚待補圖。本文為學習筆記，不作為臨床用藥建議。*
