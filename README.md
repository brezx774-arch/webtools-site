# Web & Network Tools Starter

## Install

### 1. Frontend
cd frontend
npm install

### 2. Backend
cd ../backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

### 3. Init DB
python scripts/init_db.py
python scripts/generate_blog.py

### 4. Run dev
cd ../frontend
cp .env.example .env.local
npm run dev

## Production
- Build: npm run build
- Start: npm run start
- Use PM2 with deploy/ecosystem.config.js
- Reverse proxy with Nginx