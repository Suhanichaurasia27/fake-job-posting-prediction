import os
import re
import logging
import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# Set up logging configuration
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# Initialize FastAPI App
app = FastAPI(
    title="Fake Job Posting Detection API",
    description="Backend API powered by an imbalance-optimized Logistic Regression model to verify job posting authenticity.",
    version="1.0.0"
)

# Configure CORSMiddleware to allow React frontend to fetch predictions without CORS errors
# We allow all origins ("*") so that both localhost and your future production Vercel/Netlify URLs can connect.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global in-memory cache for the vectorizer and trained model
vectorizer_cache = None
model_cache = None

# Pydantic input schema model
class JobPayload(BaseModel):
    title: str
    company_profile: str = ""
    description: str
    requirements: str = ""

def clean_text(text: str) -> str:
    """
    Cleans text by converting to lowercase and stripping out non-alphabetic/punctuation noise.
    Matches training preprocessing.
    """
    if not isinstance(text, str):
        return ""
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def generate_synthetic_data(file_path: str):
    """
    Generates a structured synthetic dataset of at least 70 balanced mock job postings
    and saves it to CSV.
    """
    logger.info(f"Creating synthetic dataset at '{file_path}'...")
    
    # Legit job templates
    legit_jobs = [
        ("Software Developer", "Leading software company specializing in cloud databases.", "Write clean code, construct unit tests, and deploy REST APIs using Python.", "Degree in CS, 3+ years experience with Django, PostgreSQL, and Git."),
        ("Data Analyst", "Data intelligence firm translating user behavior into growth.", "Create dashboards, write complex SQL queries, and analyze KPI metrics.", "Strong SQL proficiency, python data analysis libraries, 2 years experience."),
        ("Sales Associate", "B2B enterprise SaaS distributor expanding our local presence.", "Prospect new clients, manage client relations, and demo software product.", "High communication, business acumen, 2+ years technology sales experience."),
        ("Product Designer", "User interface design agency crafting modern web applications.", "Design mockups, wireframes, and run user research surveys.", "Experience with Figma, mobile-responsive layout design, portfolio required."),
        ("HR Recruiter", "International staffing services providing recruitment pipelines.", "Source top talent, screen applicant resumes, and manage employee onboarding.", "Excellent communication, HR certification preferred, 3 years talent acquisition.")
    ]
    
    # Fraudulent job templates
    fraud_jobs = [
        ("Remote Transaction Coordinator", "Global payment agents facilitating offshore asset transfers.", "Process financial orders, receive incoming bank checks, cash them, and wire money.", "Personal checking account required, instant access, basic computer skills."),
        ("Work From Home Executive Assistant", "Fast Solutions Group providing administrative services.", "Print invoices, accept check payments, deposit them, and mail checks to vendors.", "Personal bank account, willing to accept wire transfers, no experience required."),
        ("Online Customer Agent - $45/hour!", "Instant Solutions Corp opening immediate remote vacancies.", "Assist international clients with routing invoice records and payroll checks.", "Personal computer, high-speed internet, willing to accept equipment startup checks."),
        ("Product Review Coordinator", "Retail verification partners hiring mystery shoppers.", "Buy gift cards from target stores using cashier checks we mail, and email codes.", "Able to deposit checks instantly, personal transportation, immediate start."),
        ("Financial Consultant Representative", "Apex Asset Brokerage managing overseas client funds.", "Serve as local broker to receive wire payments and forward funds via Western Union.", "Must possess active bank account, willing to complete transactions rapidly.")
    ]
    
    data = []
    
    # Create 35 legitimate and 35 fraudulent rows to make a balanced 70-row dataset (exceeds 60+ rows)
    for i in range(35):
        title, profile, desc, req = legit_jobs[i % len(legit_jobs)]
        data.append({
            "title": f"{title} - Level {i}",
            "company_profile": profile,
            "description": f"{desc} Reference ID: {1000 + i}.",
            "requirements": req,
            "fraudulent": 0
        })
        
    for i in range(35):
        title, profile, desc, req = fraud_jobs[i % len(fraud_jobs)]
        data.append({
            "title": f"{title} (Part-Time)",
            "company_profile": profile,
            "description": f"{desc} Code: {500 + i}.",
            "requirements": req,
            "fraudulent": 1
        })
        
    df = pd.DataFrame(data)
    # Shuffle the dataset
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    df.to_csv(file_path, index=False)
    logger.info(f"Synthetic dataset of {len(df)} postings successfully saved to '{file_path}'.")

@app.on_event("startup")
def startup_event():
    """
    Runs automatically at FastAPI startup.
    Loads/generates dataset, preprocesses text, trains ML pipeline, and caches variables.
    """
    global vectorizer_cache, model_cache
    
    dataset_path = "fake_job_postings.csv"
    
    # 1. Generate dataset if missing
    if not os.path.exists(dataset_path):
        logger.info(f"'{dataset_path}' not found in root directory.")
        generate_synthetic_data(dataset_path)
    else:
        logger.info(f"'{dataset_path}' verified in root directory. Loading training dataset...")
        
    try:
        # 2. Load dataset
        df = pd.read_csv(dataset_path)
        logger.info(f"Dataset loaded. Total records: {len(df)}")
        
        # 3. Clean and merge text fields
        cols = ['title', 'company_profile', 'description', 'requirements']
        for col in cols:
            if col in df.columns:
                df[col] = df[col].fillna("")
            else:
                df[col] = ""
                
        df['combined_text'] = df['title'] + " " + df['company_profile'] + " " + df['description'] + " " + df['requirements']
        df['combined_text_cleaned'] = df['combined_text'].apply(clean_text)
        
        X = df['combined_text_cleaned']
        y = df['fraudulent'].astype(int)
        
        # 4. Train TF-IDF Vectorizer
        logger.info("Fitting TF-IDF Vectorizer (max_features=5000, English stop words)...")
        vectorizer_cache = TfidfVectorizer(stop_words='english', max_features=5000)
        X_vectorized = vectorizer_cache.fit_transform(X)
        
        # 5. Train Imbalance-Optimized Logistic Regression
        logger.info("Training class-balanced Logistic Regression model...")
        model_cache = LogisticRegression(class_weight='balanced', max_iter=1000, random_state=42)
        model_cache.fit(X_vectorized, y)
        
        logger.info("ML backend pipeline loaded, trained, and cached in memory successfully!")
        
    except Exception as e:
        logger.error(f"Failed to initialize ML backend during startup: {e}")
        raise e

@app.post("/predict")
def predict(payload: JobPayload):
    """
    Receives job details, performs regex text preprocessing, transforms via TF-IDF,
    predicts using Logistic Regression, and returns binary verdict and probability score.
    """
    global vectorizer_cache, model_cache
    
    if vectorizer_cache is None or model_cache is None:
        raise HTTPException(
            status_code=503, 
            detail="Machine learning model is not initialized yet. Please check backend server logs."
        )
        
    try:
        # 1. Combine payload inputs
        combined_text = f"{payload.title} {payload.company_profile} {payload.description} {payload.requirements}"
        
        # 2. Clean input text
        cleaned_text = clean_text(combined_text)
        
        # 3. Transform via cached vectorizer
        vectorized = vectorizer_cache.transform([cleaned_text])
        
        # 4. Predict binary class (0 or 1)
        prediction = int(model_cache.predict(vectorized)[0])
        
        # 5. Calculate risk probability
        probabilities = model_cache.predict_proba(vectorized)[0]
        risk_score = float(probabilities[1])  # Class 1 probability
        
        logger.info(f"Processed prediction request for Title: '{payload.title}'. Result Class: {prediction}, Score: {risk_score * 100:.2f}%")
        
        return {
            "fraudulent": prediction,
            "risk_score": risk_score
        }
        
    except Exception as e:
        logger.error(f"Error during prediction pipeline execution: {e}")
        raise HTTPException(status_code=500, detail=f"Inference pipeline execution error: {str(e)}")

@app.get("/health")
def health_check():
    """
    Simple API health probe endpoint.
    """
    return {
        "status": "healthy",
        "model_loaded": model_cache is not None,
        "vectorizer_loaded": vectorizer_cache is not None
    }

if __name__ == '__main__':
    import uvicorn
    # Dynamically bind to the PORT environment variable provided by Render, defaulting to 8000
    port = int(os.environ.get("PORT", 8000))
    # Render requires host to be 0.0.0.0 to bind externally
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)
