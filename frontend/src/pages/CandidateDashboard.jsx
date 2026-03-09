import Layout from "../components/Layout";

export default function CandidateDashboard({
  user,
  jobs,
  selectedJob,
  onSelectJob,
  onOpenProfile,
  onAutoApply,
  loading,
  error
}) {
  return (
    <Layout
      title="Job recommendations"
      subtitle={`Browse live opportunities curated for ${user.email}.`}
    >
      {error ? <p className="error-text">{error}</p> : null}
      <section className="metric-grid">
        <article className="metric-card">
          <span className="metric-label">Open roles</span>
          <strong>{jobs.length}</strong>
          <p>Published jobs available to apply right now.</p>
        </article>
        <article className="metric-card">
          <span className="metric-label">Auto apply</span>
          <strong>1 click</strong>
          <p>Use your saved profile to submit a simulated application instantly.</p>
        </article>
        <article className="metric-card">
          <span className="metric-label">Profile status</span>
          <strong>Candidate</strong>
          <p>Keep your profile current for better auto-filled submissions.</p>
        </article>
      </section>

      <section className="panel feed-panel">
        <div className="section-heading">
          <div>
            <h2>Recommended jobs</h2>
            <p>Focused dashboard view with a professional job feed.</p>
          </div>
          <button className="secondary-btn" onClick={onOpenProfile}>
            Open profile
          </button>
        </div>

        <div className="job-feed">
          {jobs.map((job) => (
            <article
              key={job.id}
              className={selectedJob?.id === job.id ? "job-row active-card" : "job-row"}
            >
              <div className="job-row-main">
                <div className="job-logo">{job.companyName.slice(0, 1)}</div>
                <div>
                  <h3>{job.title}</h3>
                  <p className="job-meta">
                    {job.companyName} • {job.location} • Deadline {job.applicationDeadline}
                  </p>
                  <p className="job-snippet">{job.description}</p>
                  <p className="job-tags">{job.skillsRequired}</p>
                </div>
              </div>
              <div className="job-row-actions">
                <button className="secondary-btn" onClick={() => onSelectJob(job.id)}>
                  Review role
                </button>
                {job.hasApplied ? (
                  <span className="status-badge info">Already applied</span>
                ) : (
                  <button
                    className="primary-btn"
                    onClick={() => onAutoApply(job.id)}
                    disabled={loading}
                  >
                    Auto Apply
                  </button>
                )}
              </div>
            </article>
          ))}
          {!jobs.length ? <p>No published jobs available.</p> : null}
        </div>
      </section>
    </Layout>
  );
}
