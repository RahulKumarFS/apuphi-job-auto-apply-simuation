import AuthForm from "../components/AuthForm";
import Layout from "../components/Layout";

export default function AuthPage({ mode, setMode, onSubmit, loading, error }) {
  const title = mode === "signup" ? "Create your account" : "Login to continue";

  return (
    <Layout title={title} subtitle="Candidate and employer flows share the same auth system.">
      <section className="auth-grid">
        <div className="panel">
          <h2>{mode === "signup" ? "Signup" : "Login"}</h2>
          <p>
            Use role-based access to switch between employer job management and candidate job
            applications.
          </p>
          <div className="tab-row">
            <button
              className={mode === "login" ? "secondary-btn active" : "secondary-btn"}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              className={mode === "signup" ? "secondary-btn active" : "secondary-btn"}
              onClick={() => setMode("signup")}
            >
              Signup
            </button>
          </div>
          {error ? <p className="error-text">{error}</p> : null}
        </div>
        <AuthForm mode={mode} onSubmit={onSubmit} loading={loading} />
      </section>
    </Layout>
  );
}
