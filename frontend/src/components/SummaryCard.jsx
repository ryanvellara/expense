export default function SummaryCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="card summary-card">
      <span className="summary-icon"><Icon size={20} /></span>
      <div>
        <p className="muted">{label}</p>
        <strong>{value}</strong>
        {hint && <small className="muted">{hint}</small>}
      </div>
    </div>
  );
}
