function Hero({ setPage }) {
  return (
    <section className="landing-hero">
      <div className="landing-copy">
        <small>LEARN SMARTER, NOT HARDER</small>

        <h1>
          Understand before
          <br />
          you learn.
        </h1>

        <p>
          Find your knowledge gaps, understand concept connections
          and follow a personalised learning path designed for you.
        </p>

        <div className="landing-actions">
          <button onClick={() => setPage('login')}>
            Get Started →
          </button>
          <a href="#how">Discover how it works</a>
        </div>
      </div>

      <div className="hero-art">
        <div className="map-card">
          <h3>Knowledge Map</h3>
          <div className="map-node">Functions</div>
          <div className="map-line"></div>
          <div className="map-node active-node">Derivatives</div>
          <div className="map-line"></div>
          <div className="map-node">Gradient Descent</div>
          <p>Your concepts, connected.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero