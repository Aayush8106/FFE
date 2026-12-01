
import { myMediaData } from '../../data/loggedIn/myMediaData.js';
import './css/MyMedia.css';

function MyMedia() {
  return (
    <main className="my-media-page">

      {/* Header */}
      <section className="my-media-header">
        <div>
          <h1>{myMediaData.hero.title}</h1>
          <p>{myMediaData.hero.description}</p>
        </div>

        <button className="btn btn-danger">Upload Media</button>
      </section>

      {/* Filters */}
      <section className="media-filters">
        {myMediaData.filters.map((filter) => (
          <button className="media-filter-btn" key={filter}>
            {filter}
          </button>
        ))}
      </section>

      {/* Media Grid */}
      <section className="media-grid">
        {myMediaData.files.map((file) => (
          <div className="media-card" key={file.id}>

            <div className="media-preview">
              <span>{file.type}</span>
            </div>

            <div className="media-details">
              <h3>{file.name}</h3>
              <p>{file.size} · {file.date}</p>

              <div className="media-url">
                <span>{file.url}</span>
                <button title="Copy URL">Copy</button>
              </div>

              <div className="media-actions">
                <button className="btn btn-outline-danger">View</button>
                <button className="btn btn-outline-secondary">Delete</button>
              </div>
            </div>

          </div>
        ))}
      </section>

    </main>
  );
}

export default MyMedia;
