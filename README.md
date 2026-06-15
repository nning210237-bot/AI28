# TeachFlow AI OSCE｜Vercel 可部署正式版

這是可直接上傳 GitHub 並部署到 Vercel 的完整 Next.js 專案。

## 已修正

- 首頁 404 問題：已建立 `app/page.tsx`
- 中文介面
- OSCE 教案生成
- 可選 AI 生成題數：1、3、5、10、20 題
- 可選影像素材：圖片、VFSS、FEES、CT、MRI、影片、評估表單
- AI 評分改為 Checklist 逐項評分
- 自動計算總分
- 自動換算 EPA Level
- 自動生成 ILP
- 支援無 API Key 的 Demo 模式，避免部署後空白或錯誤

## 部署步驟

1. 解壓縮本 ZIP
2. 把整包上傳到 GitHub 新 repository
3. 到 Vercel 選擇該 repository
4. Framework 選 Next.js
5. Root Directory 留空或選 `/`
6. Deploy

## 若要使用真實 AI

到 Vercel → Project → Settings → Environment Variables 新增：

```env
OPENAI_API_KEY=你的OpenAI API Key
OPENAI_MODEL=gpt-4o-mini
```

沒有設定 API Key 時，平台會自動使用 Demo 資料，不會 404。
