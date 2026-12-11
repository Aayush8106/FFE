import { homeData } from '../../data/loggedOut/homeData.js';
import './css/Home.css';

function Home() {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">{homeData.hero.badge}</span>
          <h1>{homeData.hero.title}</h1>
          <p>{homeData.hero.description}</p>

          <div className="hero-buttons">
            <button className="btn btn-danger">{homeData.hero.primaryButton}</button>
            <button className="btn btn-outline-danger">{homeData.hero.secondaryButton}</button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <div className="section-heading">
          <h2>{homeData.howItWorks.title}</h2>
          <p>{homeData.howItWorks.description}</p>
        </div>

        <div className="steps-container">
          {homeData.howItWorks.steps.map((step) => (
            <div className="step-card" key={step.id}>
              <div className="step-number">{step.id}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-heading">
          <h2>{homeData.features.title}</h2>
          <p>{homeData.features.description}</p>
        </div>

        <div className="features-container">
          {homeData.features.items.map((feature) => (
            <div className="feature-card" key={feature.id}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>{homeData.cta.title}</h2>
        <p>{homeData.cta.description}</p>
        <button className="btn btn-danger">{homeData.cta.button}</button>
      </section>

    </main>
  );
}

export default Home;
