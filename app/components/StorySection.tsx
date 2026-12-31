export function StorySection() {
  return (
    <section className="intro" id="story">
      <div className="intro-image reveal">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
          alt="Elegant Italian restaurant"
        />
      </div>

      <div className="intro-content reveal">
        <p className="eyebrow">BENVENUTI A CASA ITALIA</p>

        <h2>
          More than food.
          <br />
          <em>It&apos;s a feeling.</em>
        </h2>

        <p>
          Inspired by the heart of Italy, Casa Italia brings together authentic
          recipes, fresh ingredients and the warmth of traditional Italian
          hospitality.
        </p>

        <a href="#menu" className="text-btn">
          DISCOVER OUR STORY ↗
        </a>
      </div>
    </section>
  );
}
