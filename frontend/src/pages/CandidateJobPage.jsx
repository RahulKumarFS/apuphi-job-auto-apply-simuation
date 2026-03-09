import ApplicationForm from "../components/ApplicationForm";
import Layout from "../components/Layout";

export default function CandidateJobPage({
  user,
  profile,
  job,
  onBack,
  onApply,
  onAutoApply,
  loading,
  error
}) {
  return (
    <Layout title="Job details" subtitle="Review the role and submit a tailored application.">
      <div className="detail-shell">
        <section className="panel">
          <button className="text-link" onClick={onBack}>
            Back to dashboard
          </button>
          {error ? <p className="error-text">{error}</p> : null}
          {job ? (
            <div className="stack">
              <div className="detail-hero">
                <div className="job-logo large">{job.companyName.slice(0, 1)}</div>
                <div>
                  <h2>{job.title}</h2>
                  <p className="job-meta">
                    {job.companyName} • {job.location} • Apply by {job.applicationDeadline}
                  </p>
                </div>
              </div>
              <p>{job.description}</p>
              <div className="detail-grid">
                <div className="detail-chip">
                  <span>Required skills</span>
                  <strong>{job.skillsRequired}</strong>
                </div>
                <div className="detail-chip">
                  <span>Salary</span>
                  <strong>{job.salary || "Not specified"}</strong>
                </div>
              </div>
              {job.hasApplied ? (
                <span className="status-badge info">Already applied to this role</span>
              ) : (
                <button
                  className="primary-btn"
                  onClick={() => onAutoApply(job.id)}
                  disabled={loading}
                >
                  Auto Apply with profile
                </button>
              )}
            </div>
          ) : (
            <p>Select a job from the dashboard.</p>
          )}
        </section>

        <section className="panel">
          <h2>Manual application</h2>
          {job && !job.hasApplied ? (
            <ApplicationForm
              profile={profile}
              user={user}
              onSubmit={(payload) => onApply(job.id, payload)}
              loading={loading}
            />
          ) : job?.hasApplied ? (
            <p className="job-meta">This application has already been submitted.</p>
          ) : null}
        </section>
      </div>
    </Layout>
  );
}
