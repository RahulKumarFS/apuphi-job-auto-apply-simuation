import { useState } from "react";

const initialState = {
  email: "",
  password: "",
  role: "candidate"
};

export default function AuthForm({ mode, onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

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
        Email
        <input name="email" type="email" value={form.email} onChange={updateField} required />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={updateField}
          required
        />
      </label>

      {mode === "signup" ? (
        <label>
          Role
          <select name="role" value={form.role} onChange={updateField}>
            <option value="candidate">Candidate</option>
            <option value="employer">Employer</option>
          </select>
        </label>
      ) : null}

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? "Please wait..." : mode === "signup" ? "Create account" : "Login"}
      </button>
    </form>
  );
}
