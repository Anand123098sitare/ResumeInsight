import { useState, useRef } from 'react';
import { analyzeResume } from '../services/api';

export default function ResumeUpload({ onResult }) {
  const [file, setFile]         = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jd, setJd]             = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef                 = useRef();

  const handleFile = (f) => {
    if (!f) return;
    const ext = f.name.split('.').pop().toLowerCase();
    if (!['pdf','docx'].includes(ext)) {
      setError('Only PDF and DOCX files are supported.');
      return;
    }
    setFile(f);
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file || !jd.trim()) {
      setError('Please upload a resume and enter a job description.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('resume', file);
      fd.append('jobTitle', jobTitle || 'General Position');
      fd.append('jobDescription', jd);
      const { data } = await analyzeResume(fd);
      onResult(data);
    } catch {
      setError('Analysis failed. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div style={styles.header}>
        <div>
          <h2 style={styles.heading}>Analyze Your Resume</h2>
          <p style={styles.sub}>Upload your resume and paste the job description to get your match score</p>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Left column */}
        <div style={styles.col}>
          {/* File Upload */}
          <div className="card" style={{ marginBottom: 16 }}>
            <label className="label">Resume File</label>
            <div
              style={{
                ...styles.dropZone,
                ...(dragging ? styles.dropZoneActive : {}),
                ...(file ? styles.dropZoneDone : {}),
              }}
              onClick={() => fileRef.current.click()}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <input ref={fileRef} type="file" accept=".pdf,.docx" hidden
                     onChange={e => handleFile(e.target.files[0])} />

              {file ? (
                <>
                  <div style={styles.fileIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <polyline points="9 15 12 18 15 15"/>
                    </svg>
                  </div>
                  <p style={{ color: 'var(--green)', fontWeight: 600, fontSize: 14 }}>{file.name}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 4 }}>
                    {(file.size / 1024).toFixed(1)} KB · Click to replace
                  </p>
                </>
              ) : (
                <>
                  <div style={styles.uploadIcon}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                    Drag & drop or <span style={{ color: 'var(--accent)' }}>browse</span>
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>PDF or DOCX · Max 10 MB</p>
                </>
              )}
            </div>
          </div>

          {/* Job Title */}
          <div className="card">
            <label className="label">Job Title</label>
            <input className="input" placeholder="e.g. Senior Java Developer"
                   value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
          </div>
        </div>

        {/* Right column — JD */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <label className="label">Job Description</label>
          <textarea
            className="textarea"
            placeholder="Paste the full job description here…&#10;&#10;Include requirements, skills, and responsibilities for best results."
            value={jd}
            onChange={e => setJd(e.target.value)}
            style={{ flex: 1, minHeight: 260 }}
          />
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{jd.length} characters</span>
          </div>
        </div>
      </div>

      {error && <div className="msg-error" style={{ marginTop: 16 }}>{error}</div>}

      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-primary" onClick={handleAnalyze} disabled={loading}
                style={{ padding: '13px 32px', fontSize: 14 }}>
          {loading
            ? <><span className="spinner" /> Analyzing your resume…</>
            : <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                Analyze Resume
              </>
          }
        </button>
      </div>
    </div>
  );
}

const styles = {
  header:  { marginBottom: 24 },
  heading: { fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' },
  sub:     { fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 },
  grid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
    '@media(max-width:700px)': { gridTemplateColumns: '1fr' },
  },
  col: { display: 'flex', flexDirection: 'column', gap: 16 },
  dropZone: {
    border: '2px dashed rgba(255,255,255,0.1)', borderRadius: 12,
    padding: '32px 16px', textAlign: 'center', cursor: 'pointer',
    transition: 'all 0.2s', marginTop: 8,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
    background: 'rgba(255,255,255,0.02)',
  },
  dropZoneActive: {
    borderColor: 'var(--accent)', background: 'rgba(108,142,255,0.06)',
  },
  dropZoneDone: {
    borderColor: 'var(--green)', borderStyle: 'solid', background: 'rgba(52,211,153,0.06)',
  },
  uploadIcon: {
    width: 56, height: 56, borderRadius: 14,
    background: 'rgba(108,142,255,0.1)', border: '1px solid rgba(108,142,255,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  fileIcon: {
    width: 56, height: 56, borderRadius: 14,
    background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
};