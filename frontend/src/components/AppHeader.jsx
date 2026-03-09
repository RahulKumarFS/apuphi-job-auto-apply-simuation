export default function AppHeader({ brand, navItems, activeView, onNavigate, user, onLogout }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-lockup">
          <div className="brand-mark">{brand.slice(0, 1)}</div>
          <div>
            <p className="brand-name">{brand}</p>
            <p className="brand-subtitle">Professional hiring workflow simulation</p>
          </div>
        </div>

        <nav className="topbar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={activeView === item.id ? "nav-pill active" : "nav-pill"}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="topbar-user">
          <div>
            <p className="user-email">{user.email}</p>
            <p className="user-role">{user.role}</p>
          </div>
          <button className="secondary-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
