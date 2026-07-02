# Job Application Guard (Fake Job Posting Detection)

Job Application Guard is a full-stack machine learning application designed to help job seekers detect fraudulent job postings. It features a React-based interactive frontend dashboard and a FastAPI backend powered by an imbalance-optimized Logistic Regression model.

---

## 🚀 Key Features

* **Real-time Inference:** Preprocesses input text and predicts whether a job description is legitimate or fraudulent in real-time.
* **Risk Probability Estimation:** Calculates and displays a precise risk score percentage.
* **Pre-configured Presets:** One-click options to test with pre-filled legitimate or suspicious templates.
* **Balanced ML Pipeline:** Employs TF-IDF features combined with a class-balanced Logistic Regression model to handle the inherent imbalance of job fraud datasets.
* **Aesthetic Dashboard:** Built with a modern, glassmorphic UI, responsive layouts, risk indicators, progress bars, and custom advisory boxes.

---

## 📁 Project Structure

```
├── fake_job_postings.csv   # Dataset used for training (generated on-demand if missing)
├── main.py                 # FastAPI backend, preprocessing logic, and model training script
├── requirements.txt        # Python backend package dependencies
├── start_project.bat       # Windows batch file launcher for backend & frontend
└── frontend/               # React + Vite frontend application
    ├── index.html          # HTML entrypoint
    ├── package.json        # Frontend NPM script definitions and dependencies
    └── src/
        ├── App.jsx         # Main dashboard UI containing unified styles & state logic
        ├── index.css       # Core typography, animations, and global stylesheets
        └── main.jsx        # React entrypoint
```

---

## 🛠️ Installation & Setup

### Prerequisites

* **Python 3.8+** installed and added to your system PATH.
* **Node.js (v16+) & npm** installed.

### Quick Start (Windows)

1. Double-click the **`start_project.bat`** file in the root directory. 
2. This script will automatically:
   * Launch the FastAPI backend on `http://127.0.0.1:8000`
   * Open the React frontend dev server on `http://localhost:5173`
   * Generate `fake_job_postings.csv` and train the classification model if it doesn't already exist.

---

### Manual Setup

#### 1. Backend Setup
Navigate to the root directory and install dependencies:
```bash
pip install -r requirements.txt
```
Run the backend server:
```bash
python main.py
```
*(The backend automatically fits a TF-IDF vectorizer and trains a Logistic Regression classifier on startup.)*

#### 2. Frontend Setup
Navigate to the `frontend/` directory and install dependencies:
```bash
cd frontend
npm install
```
Start the development server:
```bash
npm run dev
```

---

## 🧠 Machine Learning Details

1. **Preprocessing:** Text fields (`title`, `company_profile`, `description`, `requirements`) are merged and preprocessed to lowercase, removing non-alphabetic characters.
2. **Vectorization:** Text features are extracted using a `TfidfVectorizer` (with English stop words and `max_features=5000`).
3. **Classification:** A `Logistic Regression` classifier with `class_weight='balanced'` is trained to handle the disparity between legitimate and fraudulent sample distributions.
4. **Endpoint:** Inferences are served via a POST request to `/predict` which returns:
   * `fraudulent`: Binary classification (0 for Safe, 1 for Suspicious)
   * `risk_score`: Probability of fraudulence (ranging from `0.0` to `1.0`)
