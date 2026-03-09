import JobForm from "../components/JobForm";
import Layout from "../components/Layout";

export default function EmployerDashboard({
  user,
  jobs,
  applications,
  onCreateJob,
  onPublishJob,
  onLoadApplications,
  loading,
  error
}) {
  return (
    <Layout
      title="Employer workspace"
      subtitle={`Manage hiring activity for ${user.email}.`}
    >
      <section className="metric-grid">
        <article className="metric-card">
          <span className="metric-label">Total jobs</span>
          <strong>{jobs.length}</strong>
          <p>Roles created under your employer account.</p>
        </article>
        <article className="metric-card">
          <span className="metric-label">Published</span>
          <strong>{jobs.filter((job) => job.isPublished).length}</strong>
          <p>Live roles visible to candidates.</p>
        </article>
        <article className="metric-card">
          <span className="metric-label">Applicants</span>
          <strong>{jobs.reduce((count, job) => count + (job.applications?.length || 0), 0)}</strong>
          <p>Total simulated applications received.</p>
        </article>
      </section>

      <section className="grid employer-grid">
        <div className="panel form-panel">
          <div className="section-heading">
            <div>
              <h2>Create a new job</h2>
              <p>Publish high-quality roles with clear expectations.</p>
            </div>
          </div>
          <JobForm onSubmit={onCreateJob} loading={loading} />
        </div>
        <div className="panel">
          <div className="section-heading">
            <div>
              <h2>Your jobs</h2>
              <p>Professional hiring board for all roles you posted.</p>
            </div>
            {error ? <span className="error-text">{error}</span> : null}
          </div>
          <div className="stack">
            {jobs.map((job) => (
              <article className="card job-management-card" key={job.id}>
                <div className="section-heading">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="job-meta">
                      {job.companyName} • {job.location}
                    </p>
                  </div>
                  <span className={job.isPublished ? "status-badge" : "status-badge muted"}>
                    {job.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
                <p>{job.description}</p>
                <div className="button-row">
                  {!job.isPublished ? (
                    <button className="secondary-btn" onClick={() => onPublishJob(job.id)}>
                      Publish
                    </button>
                  ) : null}
                  <button className="secondary-btn" onClick={() => onLoadApplications(job.id)}>
                    View applicants ({job.applications?.length || 0})
                  </button>
                </div>
              </article>
            ))}
            {!jobs.length ? <p>No jobs posted yet.</p> : null}
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>Applicants</h2>
        <div className="stack">
          {applications.map((application) => (
            <article className="card applicant-card" key={application.id}>
              <div className="section-heading">
                <div>
                  <h3>{application.applicationData.fullName}</h3>
                  <p className="job-meta">
                    {application.job.title} • {application.candidate.email}
                  </p>
                </div>
                <span className="status-badge">{application.source}</span>
              </div>
              <p>{application.applicationData.coverLetter}</p>
              <p>Resume: {application.applicationData.resumeLink}</p>
              <p>Phone: {application.applicationData.phoneNumber}</p>
            </article>
          ))}
          {!applications.length ? <p>Select a job to inspect its applications.</p> : null}
        </div>
      </section>
    </Layout>
  );
}
