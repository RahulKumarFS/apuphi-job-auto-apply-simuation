import { useState } from "react";

const initialState = {
  title: "",
  companyName: "",
  description: "",
  location: "",
  salary: "",
  skillsRequired: "",
  applicationDeadline: "",
  isPublished: true
};

export default function JobForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
    setForm(initialState);
  }

  return (
    <form className="panel form-grid" onSubmit={handleSubmit}>
      <label>
        Job title
        <input name="title" value={form.title} onChange={updateField} required />
      </label>
      <label>
        Company name
        <input name="companyName" value={form.companyName} onChange={updateField} required />
      </label>
      <label className="full-width">
        Description
        <textarea name="description" value={form.description} onChange={updateField} required />
      </label>
      <label>
        Location
        <input name="location" value={form.location} onChange={updateField} required />
      </label>
      <label>
        Salary
        <input name="salary" value={form.salary} onChange={updateField} />
      </label>
      <label>
        Application deadline
        <input
          name="applicationDeadline"
          type="date"
          value={form.applicationDeadline}
          onChange={updateField}
          required
        />
      </label>
      <label className="full-width">
        Required skills
        <textarea name="skillsRequired" value={form.skillsRequired} onChange={updateField} required />
      </label>
      <label className="checkbox-row">
        <input
          name="isPublished"
          type="checkbox"
          checked={form.isPublished}
          onChange={updateField}
        />
        Publish immediately
      </label>
      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? "Saving..." : "Create job"}
      </button>
    </form>
  );
}
