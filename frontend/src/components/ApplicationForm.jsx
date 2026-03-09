import { useEffect, useState } from "react";

const baseState = {
  fullName: "",
  email: "",
  phoneNumber: "",
  resumeLink: "",
  coverLetter: ""
};

export default function ApplicationForm({ profile, user, onSubmit, loading }) {
  const [form, setForm] = useState(baseState);

  useEffect(() => {
    setForm({
      fullName: profile?.name || "",
      email: user?.email || "",
      phoneNumber: profile?.phone || "",
      resumeLink: profile?.resumeLink || "",
      coverLetter: ""
    });
  }, [profile, user]);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <label>
        Full name
        <input name="fullName" value={form.fullName} onChange={updateField} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={updateField} required />
      </label>
      <label>
        Phone number
        <input name="phoneNumber" value={form.phoneNumber} onChange={updateField} required />
      </label>
      <label>
        Resume link
        <input name="resumeLink" value={form.resumeLink} onChange={updateField} required />
      </label>
      <label className="full-width">
        Cover letter
        <textarea name="coverLetter" value={form.coverLetter} onChange={updateField} required />
      </label>
      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}
