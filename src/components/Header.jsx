function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-logo">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="10" fill="url(#grad)" />
            <path d="M10 22L18 10L26 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 22h10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="header-text">
          <h1 className="header-title">Student Scoreboard</h1>
          <p className="header-subtitle">Track, update & manage student performance</p>
        </div>
        <div className="header-badge">
          <span className="badge-dot"></span>
          Live
        </div>
      </div>
    </header>
  );
}

export default Header;
