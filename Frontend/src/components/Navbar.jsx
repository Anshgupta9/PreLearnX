function Navbar({ setPage, variant }) {
  return (
    <nav className="landing-nav">
      <h2><span>P</span> PreLearnX</h2>

      <div className="nav-links">
        {variant === 'app' ? (
          <>
            <button onClick={() => setPage('dashboard')}>Dashboard</button>
            <button onClick={() => setPage('assessment')}>Assessment</button>
            <button onClick={() => setPage('map')}>Knowledge Map</button>
            <button onClick={() => setPage('profile')}>Profile</button>
            <button className="profile-icon" onClick={() => setPage('profile')}>👤</button>
          </>
        ) : (
          <>
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <button onClick={() => setPage('login')}>Get Started</button>
            <button className="profile-icon" onClick={() => setPage('login')}>👤</button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar