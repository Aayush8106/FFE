import { apiData } from '../../data/loggedOut/apiData.js';
import './css/API.css';

function API() {
  return (
    <main className="api-page">

      {/* Hero */}
      <section className="api-hero">
        <span className="api-badge">{apiData.hero.badge}</span>
        <h1>{apiData.hero.title}</h1>
        <p>{apiData.hero.description}</p>
      </section>

      {/* Documentation */}
      <section className="api-documentation">

        <aside className="api-sidebar">
          <h3>Documentation</h3>

          {apiData.sections.map((section) => (
            <a href={`#api-section-${section.id}`} key={section.id}>
              {section.title}
            </a>
          ))}
        </aside>

        <div className="api-content">

          {apiData.sections.map((section) => (
            <article
              className="api-section"
              id={`api-section-${section.id}`}
              key={section.id}
            >
              <h2>{section.title}</h2>
              <p>{section.description}</p>

              {section.content && (
                <ul>
                  {section.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}

              {section.endpoint && (
                <div className="api-endpoint">
                  {section.method && (
                    <span className="api-method">{section.method}</span>
                  )}
                  <code>{section.endpoint}</code>
                </div>
              )}

              {section.code && (
                <>
                  <h4>Example Request</h4>
                  <pre><code>{section.code}</code></pre>
                </>
              )}

              {section.request && (
                <>
                  <h4>Example Request</h4>
                  <pre><code>{section.request}</code></pre>
                </>
              )}

              {section.response && (
                <>
                  <h4>Example Response</h4>
                  <pre><code>{section.response}</code></pre>
                </>
              )}
            </article>
          ))}

        </div>
      </section>

    </main>
  );
}

export default API;