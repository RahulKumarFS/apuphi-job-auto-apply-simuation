import Layout from "../components/Layout";
import ProfilePage from "./ProfilePage";

export default function CandidateProfileScreen({ profile, onSaveProfile, loading, error }) {
  return (
    <Layout
      title="My profile"
      subtitle="Maintain a complete candidate profile for faster manual and auto applications."
    >
      {error ? <p className="error-text">{error}</p> : null}
      <section className="profile-shell">
        <aside className="panel profile-summary">
          <div className="profile-avatar">{(profile?.name || "C").slice(0, 1)}</div>
          <h2>{profile?.name || "Complete your profile"}</h2>
          <p>{profile?.skills || "Add skills, resume, and experience to improve your applications."}</p>
          <div className="summary-list">
            <span>{profile?.phone || "No phone added"}</span>
            <span>{profile?.resumeLink || "No resume link added"}</span>
          </div>
        </aside>

        <ProfilePage visible profile={profile} saveProfile={onSaveProfile} loading={loading} />
      </section>
    </Layout>
  );
}
