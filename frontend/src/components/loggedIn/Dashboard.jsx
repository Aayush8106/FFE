import { dashboardData } from '../../data/loggedIn/dashboardData.js';
import './css/Dashboard.css';

function Dashboard() {
  return (
    <main className="dashboard-page">

      {/* Header */}
      <section className="dashboard-header">
        <h1>{dashboardData.hero.title}</h1>
        <p>{dashboardData.hero.description}</p>
      </section>

      {/* Storage */}
      <section className="storage-card">
        <div className="storage-info">
          <h3>{dashboardData.storage.title}</h3>
          <span>
            {dashboardData.storage.used} / {dashboardData.storage.total}
          </span>
        </div>

        <div className="storage-progress">
          <div
            className="storage-progress-fill"
            style={{ width: `${dashboardData.storage.percentage}%` }}
          ></div>
        </div>

        <p>{dashboardData.storage.percentage}% used</p>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        {dashboardData.statistics.map((stat) => (
          <div className="stat-card" key={stat.id}>
            <h3>{stat.title}</h3>
            <h2>{stat.value}</h2>
          </div>
        ))}
      </section>

      {/* Quick Actions */}
      <section className="dashboard-actions">
        <h2>Quick Actions</h2>

        <div className="actions-grid">
          {dashboardData.quickActions.map((action) => (
            <div className="action-card" key={action.id}>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <button className="btn btn-danger">{action.button}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Uploads */}
      <section className="recent-uploads">
        <div className="recent-uploads-header">
          <h2>{dashboardData.recentUploads.title}</h2>
          <button className="btn btn-outline-danger">
            {dashboardData.recentUploads.button}
          </button>
        </div>

        <div className="uploads-list">
          {dashboardData.recentUploads.items.map((file) => (
            <div className="upload-item" key={file.id}>
              <div>
                <h4>{file.name}</h4>
                <span>{file.type} · {file.size}</span>
              </div>
              <span>{file.date}</span>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}

export default Dashboard;