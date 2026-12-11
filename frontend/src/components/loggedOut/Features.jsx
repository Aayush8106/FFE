import {featuresData} from "../../data/loggedOut/featuresData.js"
import './css/Features.css';

function Features() {
  return (
    <main className="features-page">

      {/* Hero Section */}
      <section className="features-hero">
        <div className="features-hero-content">
          <span className="features-badge">{featuresData.hero.badge}</span>
          <h1>{featuresData.hero.title}</h1>
          <p>{featuresData.hero.description}</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-list-section">
        <div className="features-heading">
          <h2>{featuresData.features.title}</h2>
          <p>{featuresData.features.description}</p>
        </div>

        <div className="features-grid">
          {featuresData.features.items.map((feature) => (
            <div className="feature-item" key={feature.id}>
              <div className="feature-icon">
                {feature.id}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="features-cta">
        <h2>{featuresData.cta.title}</h2>
        <p>{featuresData.cta.description}</p>
        <button className="btn btn-danger">{featuresData.cta.button}</button>
      </section>

    </main>
  );
}

export default Features;