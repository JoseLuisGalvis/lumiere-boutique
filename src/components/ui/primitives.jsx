// src/components/ui/primitives.jsx

export function Field({ label, type="text", placeholder, value, onChange, required=false, multiline=false }) {
  const props = {
    className: `ls-input${multiline ? " ls-textarea" : ""}`,
    placeholder, value,
    onChange: (e) => onChange(e.target.value),
    required,
  };
  return (
    <div className="ls-field">
      <label className="ls-label">{label}{required && " *"}</label>
      {multiline ? <textarea {...props}/> : <input {...props} type={type}/>}
    </div>
  );
}

export function InfoItem({ icon, label, value }) {
  return (
    <div className="ls-info-item">
      <div className="ls-info-icon">{icon}</div>
      <div>
        <div className="ls-info-label">{label}</div>
        <div className="ls-info-val">{value}</div>
      </div>
    </div>
  );
}

export function SectionHeader({ label, title, subtitle, centered=false, light=false }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <span className="section-label-ls">{label}</span>
      <h2 className={`section-title-ls${light ? " light" : ""}`}>{title}</h2>
      {subtitle && (
        <p className="section-sub-ls" style={centered ? { margin:"0 auto" } : {}}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function SuccessCheck() {
  return (
    <div className="ls-success-check" role="img" aria-label="Éxito">✓</div>
  );
}