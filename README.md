# MahaScheme AI — Frontend (GovtWelfareAI)

Official client interface for the **Maharashtra Government Scheme Eligibility & Welfare Platform**.

Deployed on **Vercel** with full bilingual (English & मराठी) support, interactive Scheme Finder, What-If Simulator, Document Readiness Checker, Benefits Tracker, and Grounded AI Assistant.

## 🚀 Live Demo & Architecture
- **Frontend (Vercel)**: Static modern web interface
- **Backend (Render)**: FastAPI + Google Gemini + Sentence Transformers + ChromaDB
- **Backend Repository**: [GovtWelfareAI-Backend](https://github.com/suyashbelhekar/GovtWelfareAI-Backend)

## 🌐 Connecting to the Backend
By default, the frontend points to the Render backend at:
`https://govtwelfareai-backend.onrender.com`

When running locally (`localhost` or `127.0.0.1`), it automatically uses relative paths to proxy to local FastAPI.

To override the backend URL dynamically in the browser console:
```javascript
localStorage.setItem('API_BASE', 'https://your-custom-backend.onrender.com');
location.reload();
```

## 🛠️ Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and import this repository (`GovtWelfareAI-Frontend`).
2. Framework Preset: **Other**.
3. Root Directory: `./` (leave default).
4. Click **Deploy**.
