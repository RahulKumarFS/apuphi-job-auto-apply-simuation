import { useContext, useEffect, useState } from "react";
import client from "./api/client";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import AppHeader from "./components/AppHeader";
import AuthPage from "./pages/AuthPage";
import CandidateDashboard from "./pages/CandidateDashboard";
import CandidateJobPage from "./pages/CandidateJobPage";
import CandidateProfileScreen from "./pages/CandidateProfileScreen";
import EmployerDashboard from "./pages/EmployerDashboard";

function AppContent() {
  const { auth, signup, login, logout } = useContext(AuthContext);
  const [mode, setMode] = useState("login");
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [candidateView, setCandidateView] = useState("dashboard");

  useEffect(() => {
    if (!auth.user) {
      return;
    }

    setError("");

    const initialize = async () => {
      try {
        if (auth.user.role === "employer") {
          await loadEmployerJobs();
          return;
        }

        await Promise.all([loadCandidateJobs(), loadProfile()]);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Failed to load dashboard data.");
      }
    };

    initialize();
  }, [auth.user]);

  async function handleAuthSubmit(payload) {
    setLoading(true);
    setError("");

    try {
      if (mode === "signup") {
        await signup(payload);
      } else {
        await login(payload);
      }
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  async function loadEmployerJobs() {
    const response = await client.get("/jobs/employer");
    setJobs(response.data);
  }

  async function loadCandidateJobs() {
    const response = await client.get("/jobs");
    setJobs(response.data);
  }

  async function loadJob(id) {
    const response = await client.get(`/jobs/${id}`);
    setSelectedJob(response.data);
    setCandidateView("job");
  }

  async function loadApplications(jobId) {
    setLoading(true);
    setError("");

    try {
      const response = await client.get(`/jobs/${jobId}/applications`);
      setApplications(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  }

  async function createJob(payload) {
    setLoading(true);
    setError("");

    try {
      await client.post("/jobs", payload);
      await loadEmployerJobs();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to create job.");
    } finally {
      setLoading(false);
    }
  }

  async function publishJob(jobId) {
    setLoading(true);
    setError("");

    try {
      await client.patch(`/jobs/${jobId}/publish`);
      await loadEmployerJobs();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to publish job.");
    } finally {
      setLoading(false);
    }
  }

  async function loadProfile() {
    const response = await client.get("/profile");
    setProfile(response.data);
    return response.data;
  }

  async function saveProfile(payload) {
    setLoading(true);
    setError("");

    try {
      const response = await client.put("/profile", payload);
      setProfile(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Failed to save profile.");
    } finally {
      setLoading(false);
    }
  }

  async function applyToJob(jobId, payload) {
    setLoading(true);
    setError("");

    try {
      await client.post(`/jobs/${jobId}/apply`, payload);
      await loadCandidateJobs();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Application failed.");
    } finally {
      setLoading(false);
    }
  }

  async function autoApply(jobId) {
    setLoading(true);
    setError("");

    try {
      await client.post(`/jobs/${jobId}/auto-apply`);
      await loadCandidateJobs();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Auto apply failed.");
    } finally {
      setLoading(false);
    }
  }

  if (!auth.user) {
    return (
      <AuthPage
        mode={mode}
        setMode={setMode}
        onSubmit={handleAuthSubmit}
        loading={loading}
        error={error}
      />
    );
  }

  if (auth.user.role === "employer") {
    return (
      <>
        <AppHeader
          brand="HireFlow"
          navItems={[{ id: "employer", label: "Dashboard" }]}
          activeView="employer"
          onNavigate={() => {}}
          user={auth.user}
          onLogout={logout}
        />
        <EmployerDashboard
          user={auth.user}
          jobs={jobs}
          applications={applications}
          onCreateJob={createJob}
          onPublishJob={publishJob}
          onLoadApplications={loadApplications}
          loading={loading}
          error={error}
        />
      </>
    );
  }

  return (
    <>
      <AppHeader
        brand="HireFlow"
        navItems={[
          { id: "dashboard", label: "Dashboard" },
          { id: "profile", label: "Profile" }
        ]}
        activeView={candidateView === "job" ? "dashboard" : candidateView}
        onNavigate={setCandidateView}
        user={auth.user}
        onLogout={logout}
      />
      {candidateView === "profile" ? (
        <CandidateProfileScreen
          profile={profile}
          onSaveProfile={saveProfile}
          loading={loading}
          error={error}
        />
      ) : candidateView === "job" ? (
        <CandidateJobPage
          user={auth.user}
          profile={profile}
          job={selectedJob}
          onBack={() => setCandidateView("dashboard")}
          onApply={applyToJob}
          onAutoApply={autoApply}
          loading={loading}
          error={error}
        />
      ) : (
        <CandidateDashboard
          user={auth.user}
          jobs={jobs}
          selectedJob={selectedJob}
          onSelectJob={loadJob}
          onOpenProfile={() => setCandidateView("profile")}
          onAutoApply={autoApply}
          loading={loading}
          error={error}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
