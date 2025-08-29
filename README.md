# Yc Music Pro — Render-ready YouTube Müzik Çalar (Detaylı)

Bu proje; **Flask (proxy stream + JSON API)** ve **Next.js + Tailwind (modern UI, mini-player, playlist, profil, yorumlar)** içerir.
API key gerekmez (YTMusicAPI & yt-dlp).

## Klasör Yapısı
- `backend/` — Flask, modüler blueprint'ler, services, proxy stream.
- `frontend/` — Next + Tailwind, dark tema, glassmorphism, player bar, yorumlar, trending, profil.

## Render Dağıtımı (özet)
- Backend (Python):
  - Root: `backend/`
  - Build: `pip install -r requirements.txt`
  - Start: `gunicorn wsgi:app`
  - Env: `JWT_SECRET_KEY`, `DATABASE_URL` (opsiyonel Postgres), `ALLOWED_ORIGINS=*`
- Frontend (Node):
  - Root: `frontend/`
  - Build: `npm install && npm run build`
  - Start: `npm start`
  - Env: `NEXT_PUBLIC_API_BASE` → backend'in URL'si

## Lokal Çalıştırma
