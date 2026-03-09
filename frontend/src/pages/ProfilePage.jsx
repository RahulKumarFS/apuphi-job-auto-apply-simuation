import { useEffect, useState } from "react";

const defaultProfile = {
  name: "",
  phone: "",
  resumeLink: "",
  skills: "",
  experience: "",
  education: ""
};

export default function ProfilePage({ profile, saveProfile, visible, loading }) {
  const [form, setForm] = useState(defaultProfile);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (visible && profile) {
      setForm({
        name: profile.name || "",
        phone: profile.phone || "",
        resumeLink: profile.resumeLink || "",
        skills: profile.skills || "",
        experience: profile.experience || "",
        education: profile.education || ""
      });
    }
  }, [visible, profile]);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await saveProfile(form);
    setStatus("Profile saved.");
  }

  if (!visible) {
    return null;
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Candidate profile</h2>
          <p>Auto apply uses these fields to simulate a completed application.</p>
        </div>
        {status ? <span className="status-badge">{status}</span> : null}
      </div>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" value={form.name} onChange={updateField} required />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={updateField} required />
        </label>
        <label className="full-width">
          Resume link
          <input name="resumeLink" value={form.resumeLink} onChange={updateField} required />
        </label>
        <label className="full-width">
          Skills
          <textarea name="skills" value={form.skills} onChange={updateField} required />
        </label>
        <label className="full-width">
          Experience
          <textarea name="experience" value={form.experience} onChange={updateField} required />
        </label>
        <label className="full-width">
          Education
          <textarea name="education" value={form.education} onChange={updateField} required />
        </label>
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? "Saving..." : "Update profile"}
        </button>
      </form>
    </section>
  );
}
