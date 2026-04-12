import { useState } from 'react';
import Navbar from '../components/Navbar';
import ResumeUpload from '../components/ResumeUpload';
import AnalysisReport from '../components/AnalysisReport';

export default function DashboardPage({ onLogout }) {
  const [result, setResult] = useState(null);

  return (
    <div style={styles.page}>
      <Navbar onLogout={onLogout} />
      <main style={styles.main}>
        {result
          ? <AnalysisReport result={result} onReset={() => setResult(null)} />
          : <ResumeUpload   onResult={setResult} />
        }
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  main: { flex: 1, maxWidth: 1100, width: '100%', margin: '0 auto', padding: '40px 24px' },
};
