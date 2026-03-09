export default function Layout({ title, subtitle, actions, children }) {
  return (
    <div className="shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Job Platform Simulation</p>
          <h1>{title}</h1>
          {subtitle ? <p className="subtitle">{subtitle}</p> : null}
        </div>
        <div className="header-actions">{actions}</div>
      </header>
      {children}
    </div>
  );
}
