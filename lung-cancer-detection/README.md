# Lung Cancer Detection System
UPES Software Engineering Project · March 2026  
*Aditya Singh Rajpoot · Chaitanya Chamoli · Rakshita Kumari*

---

## Prerequisites
- Python 3.10+
- Node.js 18+
- pip

---

## Step 1 — Download the Dataset

1. Go to: https://www.kaggle.com/datasets/shuvokumarbasakbd/lung-cancer-medical-imaging-colorized-dataset
2. Download and extract the dataset.
3. Place it so the structure looks like:

```
lung-cancer-detection/
  data/
    train/
      adenocarcinoma/
      large.cell.carcinoma/
      squamous.cell.carcinoma/
      normal/
    test/   (same 4 subfolders)
    valid/  (same 4 subfolders)
```

---

## Step 2 — Train the CNN Model

```bash
cd lung-cancer-detection

# Install dependencies
pip install tensorflow numpy Pillow

# Train (takes 10–60 min depending on your hardware)
python model/train.py
```

This saves `model/lung_cancer_model.h5` and `model/class_names.json`.

---

## Step 3 — Run the Backend

```bash
cd lung-cancer-detection/backend

# Install dependencies
pip install -r requirements.txt

# Copy env file
cp .env.example .env

# Start backend
python app.py
```

Backend runs at: http://localhost:5000

---

## Step 4 — Run the Frontend

```bash
cd lung-cancer-detection/frontend

# Install dependencies
npm install

# Copy env file (leave VITE_API_URL empty for local dev)
cp .env.example .env

# Start frontend
npm run dev
```

Frontend runs at: http://localhost:3000

---

## Usage

1. Open http://localhost:3000 in your browser.
2. Upload a lung CT scan image (JPG or PNG).
3. Click **Analyze Scan**.
4. View the cancer type prediction and confidence scores.

---

## Project Structure

```
lung-cancer-detection/
├── data/               ← Place Kaggle dataset here
├── model/
│   ├── train.py        ← CNN training script
│   ├── lung_cancer_model.h5    ← Generated after training
│   └── class_names.json        ← Generated after training
├── backend/
│   ├── app.py          ← Flask REST API
│   ├── wsgi.py         ← Production WSGI entry
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx     ← Main React component
    │   ├── main.jsx
    │   └── index.css
    ├── package.json
    └── vite.config.js
```

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React + Vite                        |
| Backend   | Python Flask + Flask-CORS           |
| ML Model  | TensorFlow · EfficientNetB0 (CNN)   |
| Dataset   | Kaggle colorized lung CT images     |

---

## Deployment (Optional)

**Backend → Render:**
```
Build command: pip install -r requirements.txt
Start command: gunicorn wsgi:app
```

**Frontend → Vercel/Netlify:**
```
Build command: npm run build
Output dir: dist
Set VITE_API_URL to your Render backend URL
```

---

⚠️ **Disclaimer:** This system is for educational and research purposes only. It does not constitute a medical diagnosis.
