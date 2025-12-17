# 公司官網 + AI 客服

本專案為現代化公司官網範例，整合 Express 後端與 Vercel serverless 前後端分離架構。支援本地開發與雲端部署。

## 特色

- 🎨 **玻璃擬態設計**：現代化 UI 與響應式佈局
- 💬 **AI 客服整合**：支援 OpenAI API（gpt-4o-mini），無金鑰時自動回退 mock 回覆
- 📧 **聯絡表單**：完整的訊息收集與驗證
- 🚀 **Serverless 架構**：本地開發與 Vercel 雲端無縫切換
- 🌐 **CORS 支援**：跨域資源共享已配置

## 專案結構

```
.
├── backend/
│   ├── server.js                 # Express 伺服器（本地開發）
│   ├── routes/
│   │   ├── chat.js
│   │   ├── contact.js
│   │   └── health.js
│   ├── controllers/
│   │   ├── chatController.js
│   │   ├── contactController.js
│   │   └── healthController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   └── utils/
│       └── ai.js                # OpenAI 整合 & mock 回覆
├── api/                          # Vercel serverless handlers
│   ├── chat.js
│   ├── contact.js
│   └── health.js
├── index.html                    # 前端首頁
├── app.js                        # 前端 JavaScript（環境自適應路由）
├── styles.css                    # 玻璃擬態樣式
├── package.json
├── vercel.json                   # Vercel 部署配置
├── .env.example                  # 環境變數範例
└── README.md
```

## 快速開始

### 本地開發

1. **安裝相依**
   ```bash
   npm install
   ```

2. **啟動伺服器**
   ```bash
   npm run dev
   ```
   伺服器將監聽 `http://localhost:3000`

3. **訪問網站**
   - 打開瀏覽器訪問 `http://localhost:3000`
   - 前端將自動切換至本地路由（`/chat`、`/contact`）
   - 聊天測試：直接使用 mock 回覆（開發用）

### 環境變數

在 `.env` 檔案中設定以下變數（參考 `.env.example`）：

```env
PORT=3000
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
```

- 若未設定 `OPENAI_API_KEY`，AI 客服將使用 mock 回覆
- 若 API 金鑰無效，將自動降級到 mock 回覆

## API 端點

### 本地開發路由
- `GET /health` - 健康檢查
- `POST /chat` - 傳送訊息給 AI 客服
- `POST /contact` - 提交聯絡表單

### Vercel 生產環境路由（帶 `/api` 前綴）
- `GET /api/health`
- `POST /api/chat`
- `POST /api/contact`

## 部署到 Vercel

1. **推送程式碼到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **在 Vercel 上連接專案**
   - 訪問 [vercel.com](https://vercel.com)
   - 選擇「Import Project」
   - 連接 GitHub 倉庫
   - 設定環境變數（`OPENAI_API_KEY`）
   - 點擊「Deploy」

3. **自動部署**
   - 每次推送至 GitHub main 分支時自動部署
   - Vercel 將執行 `api/` 內的 serverless handlers
   - 靜態檔案（HTML/CSS/JS）將自動託管

## 開發指南

### 修改聊天邏輯
編輯 `backend/controllers/chatController.js` 或 `backend/utils/ai.js`

### 自訂 AI 系統提示
修改 `backend/utils/ai.js` 中的 system content：
```javascript
{
  role: 'system',
  content: '你是一個專業且友善的公司客服代理。...'
}
```

### 新增路由
1. 在 `backend/routes/` 中建立新路由檔案
2. 在 `backend/server.js` 中註冊路由
3. 在 `api/` 中建立對應的 serverless wrapper

### 編碼風格
- JavaScript: ES6+，camelCase 變數/函式
- 主要函式需加 JSDoc 註解
- 使用 try-catch 進行錯誤處理

## 故障排除

### 聊天無回覆
- 檢查 `OPENAI_API_KEY` 是否正確設定
- 確認 API 金鑰有效且有使用額度
- 查看瀏覽器控制臺是否有錯誤訊息

### 聯絡表單無法提交
- 確保伺服器正在執行
- 檢查網路連線
- 確認 CORS 已正確配置

### 本地開發路由不切換
- 確認訪問的是 `localhost` 或 `127.0.0.1`
- 檢查 `app.js` 中的環境偵測邏輯

## 技術棧

- **後端**：Node.js + Express.js
- **前端**：HTML5 + CSS3 + Vanilla JavaScript
- **AI**：OpenAI API (gpt-4o-mini)
- **部署**：Vercel (serverless)
- **設計**：玻璃擬態 + 響應式

## 許可證

MIT
