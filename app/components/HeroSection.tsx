export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-content reveal">
        <p className="eyebrow">AUTHENTIC ITALIAN EXPERIENCE</p>

        <h1>
          A taste of Italy,
          <br />
          <em>made with amore.</em>
        </h1>

        <p className="hero-description">
          Experience the beauty of authentic Italian cuisine, where timeless
          traditions meet modern elegance. Every dish tells a story.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="primary-btn">
            Explore Our Menu ↗
          </a>

          <a href="#story" className="text-btn">
            Discover Our Story
          </a>
        </div>

        <div className="hero-location">
          <span>✳</span>
          MADE WITH LOVE. SERVED WITH PASSION.
        </div>
      </div>

      <div className="hero-image reveal">
        <img
          src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200"
          alt="Fresh Italian pasta"
        />

        <div className="image-label">
          <span>01 / 03</span>
          <span>THE ART OF ITALIAN DINING</span>
        </div>
      </div>
    </section>
  );
}
