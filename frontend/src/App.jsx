import React, { useState } from 'react';

// Unified Inline CSS Style Definitions for Premium Look and Feel
const styles = {
  container: {
    maxWidth: '850px',
    margin: '40px auto',
    padding: '0 20px',
    fontFamily: '"Outfit", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: '#1a202c',
  },
  header: {
    textAlign: 'center',
    marginBottom: '35px',
  },
  mainTitle: {
    fontSize: '2.5rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: '0 0 8px 0',
  },
  subTitle: {
    fontSize: '1.05rem',
    color: '#718096',
    fontWeight: '300',
    margin: 0,
  },
  presetsCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0',
    marginBottom: '25px',
  },
  presetsTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    margin: '0 0 15px 0',
    color: '#4a5568',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  btnPresetLegit: {
    backgroundColor: '#ebf8ff',
    color: '#2b6cb0',
    border: '1px solid #bee3f8',
    padding: '10px 18px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  btnPresetFraud: {
    backgroundColor: '#fff5f5',
    color: '#c53030',
    border: '1px solid #fed7d7',
    padding: '10px 18px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
    border: '1px solid #e2e8f0',
    marginBottom: '30px',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
    fontSize: '0.95rem',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #cbd5e0',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    boxSizing: 'border-box',
    outline: 'none',
    resize: 'vertical',
  },
  btnSubmit: {
    width: '100%',
    padding: '14px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
  },
  btnSubmitDisabled: {
    width: '100%',
    padding: '14px 20px',
    backgroundColor: '#cbd5e0',
    background: '#a0aec0',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1.05rem',
    fontWeight: '600',
    cursor: 'not-allowed',
    boxShadow: 'none',
  },
  resultsCard: {
    borderRadius: '16px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.06)',
    animation: 'fadeIn 0.5s ease',
    border: '1px solid',
  },
  metricContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '20px 0',
    flexWrap: 'wrap',
    gap: '20px',
  },
  metricItem: {
    flex: '1',
    minWidth: '150px',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    padding: '16px',
    borderRadius: '12px',
    textAlign: 'center',
    border: '1px solid rgba(0, 0, 0, 0.05)',
  },
  metricLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: '#718096',
    textTransform: 'uppercase',
    marginBottom: '6px',
  },
  metricValue: {
    fontSize: '1.8rem',
    fontWeight: '700',
  },
  progressBarBg: {
    width: '100%',
    height: '12px',
    backgroundColor: '#e2e8f0',
    borderRadius: '6px',
    overflow: 'hidden',
    marginTop: '8px',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: '6px',
    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  advisoryBox: {
    padding: '18px',
    borderRadius: '8px',
    marginTop: '20px',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    borderLeft: '4px solid',
  },
  footer: {
    textAlign: 'center',
    color: '#a0aec0',
    fontSize: '0.8rem',
    marginTop: '50px',
    marginBottom: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0',
  }
};

export default function App() {
  // Input fields state hooks
  const [title, setTitle] = useState('');
  const [companyProfile, setCompanyProfile] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');

  // App UI state hooks
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Preset Template Lists
  const presets = {
    legit: {
      title: "Senior Full-Stack Engineer (React & Python)",
      companyProfile: "TechPioneer Solutions is an enterprise cloud development agency. We build modular web applications, scale server operations, and prioritize clean, self-documenting code systems.",
      description: "We are seeking a Senior Full-Stack Engineer to lead the design and deployment of our cloud analytics dashboards. You will work with React.js on the frontend, FastAPI/Uvicorn on the backend, and write automated test suites using PyTest and Jest.",
      requirements: "5+ years of software design experience. High proficiency in JavaScript/React and Python. Strong SQL optimization, Docker container configuration, and Git workflows."
    },
    fraud: {
      title: "Immediate Work from Home Payroll Assistant - $55/Hour!",
      companyProfile: "Swift Wealth Management Brokerage is expanding administrative solutions across local districts.",
      description: "Exciting opportunity to earn immediate income from home! As a remote payroll assistant, you will receive cashier checks from international customers in your personal checking account. After cashing them, you will keep a 10% commission and forward the remaining 90% via wire transfer to our supplier. We will mail a corporate check of $4,000 for your startup home office equipment.",
      requirements: "Must have an active personal bank account for check deposits, a reliable computer, and daily internet connection. No technical skills or prior work experience required."
    }
  };

  // Populate templates into the input states
  const loadPreset = (type) => {
    const data = presets[type];
    setTitle(data.title);
    setCompanyProfile(data.companyProfile);
    setDescription(data.description);
    setRequirements(data.requirements);
    setResult(null);
    setErrorMsg('');
  };

  // Handle Form Submission and Fetch API
  const handleScan = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setErrorMsg('Job Title and Job Description are mandatory fields.');
      return;
    }

    setLoading(true);
    setResult(null);
    setErrorMsg('');

    try {
      const response = await fetch('https://fake-job-posting-prediction-sb7u.onrender.com/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title,
          company_profile: companyProfile,
          description: description,
          requirements: requirements,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setErrorMsg(`Failed to connect to backend server. Make sure FastAPI is running on https://fake-job-posting-prediction-sb7u.onrender.com. Error details: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Determine dynamic styles based on risk classification results
  const isFraud = result?.fraudulent === 1;
  const riskPercent = result ? (result.risk_score * 100).toFixed(2) : 0;
  const safetyPercent = result ? ((1 - result.risk_score) * 100).toFixed(2) : 0;

  return (
    <div style={styles.container}>
      {/* Page Header */}
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>🕵️‍♂️ Job Application Guard</h1>
        <p style={styles.subTitle}>AI-Powered Security System for Fraudulent Listing Detection</p>
      </header>

      {/* Preset Testing Panel */}
      <div style={styles.presetsCard}>
        <h3 style={styles.presetsTitle}>
          <span>🧪 Fast Sandbox Templates</span>
        </h3>
        <div style={styles.buttonGroup}>
          <button 
            type="button" 
            style={styles.btnPresetLegit} 
            onClick={() => loadPreset('legit')}
          >
            🟢 Load Legit Job Sample
          </button>
          <button 
            type="button" 
            style={styles.btnPresetFraud} 
            onClick={() => loadPreset('fraud')}
          >
            🔴 Load Fraudulent Job Sample
          </button>
        </div>
      </div>

      {/* Main Submission Form */}
      <div style={styles.formCard}>
        <form onSubmit={handleScan}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Job Title *</label>
            <input
              type="text"
              style={styles.input}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lead Developer / Financial Representative"
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Company Profile</label>
            <textarea
              style={styles.textarea}
              rows="3"
              value={companyProfile}
              onChange={(e) => setCompanyProfile(e.target.value)}
              placeholder="Hiring company details and branding statement..."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Job Description *</label>
            <textarea
              style={styles.textarea}
              rows="6"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Daily operations, primary tasks, coding environments, or client coordination..."
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Job Requirements</label>
            <textarea
              style={styles.textarea}
              rows="4"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Key technical skills, education certifications, minimum years of experience..."
            />
          </div>

          {errorMsg && (
            <div style={{ color: '#e53e3e', fontSize: '0.9rem', marginBottom: '18px', fontWeight: '500' }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <button
            type="submit"
            style={loading ? styles.btnSubmitDisabled : styles.btnSubmit}
            disabled={loading}
          >
            {loading ? '🔄 Analyzing linguistic risk signatures...' : '🔍 Scan Application Integrity'}
          </button>
        </form>
      </div>

      {/* Dynamic Results Card Panel */}
      {result && (
        <div 
          style={{
            ...styles.resultsCard,
            backgroundColor: isFraud ? '#fff5f5' : '#f0fff4',
            borderColor: isFraud ? '#feb2b2' : '#c6f6d5',
            color: isFraud ? '#742a2a' : '#22543d'
          }}
        >
          <div style={styles.resultHeader}>
            {isFraud ? '🚨 SUSPICIOUS / FRAUDULENT POSTING DETECTED' : '✅ LEGITIMATE / SAFE JOB POSTING'}
          </div>
          
          <div style={styles.metricContainer}>
            <div style={styles.metricItem}>
              <div style={styles.metricLabel}>Security Rating</div>
              <div style={{ ...styles.metricValue, color: isFraud ? '#e53e3e' : '#38a169' }}>
                {isFraud ? 'RISK HIGH' : 'SECURE'}
              </div>
            </div>
            
            <div style={styles.metricItem}>
              <div style={styles.metricLabel}>Fraud Probability</div>
              <div style={{ ...styles.metricValue, color: isFraud ? '#e53e3e' : '#2b6cb0' }}>
                {riskPercent}%
              </div>
            </div>
          </div>

          <div style={{ fontWeight: '600', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Risk Level Analysis Meter:</span>
            <span>{riskPercent}% Risk</span>
          </div>

          {/* Progress Bar Gauge */}
          <div style={styles.progressBarBg}>
            <div 
              style={{
                ...styles.progressBarFill,
                width: `${riskPercent}%`,
                backgroundColor: isFraud ? '#e53e3e' : '#48bb78'
              }}
            />
          </div>

          {/* Advisory Panel */}
          <div 
            style={{
              ...styles.advisoryBox,
              backgroundColor: '#ffffff',
              borderLeftColor: isFraud ? '#e53e3e' : '#38a169',
              color: '#2d3748'
            }}
          >
            <strong>{isFraud ? '⚠️ Risk Notice:' : '✨ Safety Verdict:'}</strong>{' '}
            {isFraud ? (
              <span>
                This posting displays high linguistic correlation with typical payment transfers, mystery shoppers, or check-cashing schemes. We recommend putting this application in the verification queue for a detailed human moderation check before allowing it online.
              </span>
            ) : (
              <span>
                This job posting displays language structure matching verified business opportunities. It is compliant and safe to publish immediately to the live job boards.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer style={styles.footer}>
        Job Application Guard | Final Internship Project | React & FastAPI Class-Balanced Logistic Regression Engine
      </footer>
    </div>
  );
}
