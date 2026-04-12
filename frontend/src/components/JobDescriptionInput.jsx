export default function JobDescriptionInput({ value, onChange }) {
  return (
    <div>
      <label style={{ fontSize: 13, fontWeight: 500, color: '#666' }}>
        Job Description
      </label>
      <textarea
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here..."
        style={{
          width: '100%', padding: 10, marginTop: 6,
          border: '1px solid #ddd', borderRadius: 8,
          fontSize: 14, fontFamily: 'inherit', resize: 'vertical',
          boxSizing: 'border-box', outline: 'none'
        }}
      />
    </div>
  );
}