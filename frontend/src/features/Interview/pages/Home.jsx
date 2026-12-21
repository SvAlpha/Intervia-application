import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useInterview } from "../hooks/useInterview";
import { getAllReports } from "../services/interview.api";
import "./home.style.scss";

const MAX_RESUME_SIZE = 4 * 1024 * 1024;

function HomeMark() {
  return (
    <span className="prep-brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 6.75A2.75 2.75 0 0 1 7.75 4h8.5A2.75 2.75 0 0 1 19 6.75v6.5A2.75 2.75 0 0 1 16.25 16H11l-4.5 3v-3.14A2.75 2.75 0 0 1 5 13.25v-6.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 8.5h7M8.5 12h4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function Home() {
  const navigate = useNavigate();
  const [selfDescription, setSelfDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [error, setError] = useState("");
  const [recentReports, setRecentReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [reportsError, setReportsError] = useState("");
  const { loading, handleGenerateReport } = useInterview();

  useEffect(() => {
    let cancelled = false;

    async function loadRecentReports() {
      try {
        const response = await getAllReports();
        if (!Array.isArray(response?.report)) {
          throw new Error("Recent reports could not be loaded.");
        }

        if (!cancelled) {
          setRecentReports(response.report.filter((report) => report?._id).slice(0, 6));
        }
      } catch (loadError) {
        if (!cancelled) {
          setReportsError(
            loadError.response?.data?.message ||
              loadError.message ||
              "Unable to load recent reports.",
          );
        }
      } finally {
        if (!cancelled) setReportsLoading(false);
      }
    }

    loadRecentReports();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      setPdfFile(null);
      event.target.value = "";
      setError("Choose a PDF file to continue.");
      return;
    }

    if (file.size > MAX_RESUME_SIZE) {
      setPdfFile(null);
      event.target.value = "";
      setError("Your resume must be smaller than 4 MB.");
      return;
    }

    setPdfFile(file);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!pdfFile || !jobDescription.trim() || !selfDescription.trim()) {
      setError("Complete each field and attach your resume to continue.");
      return;
    }

    setError("");
    try {
      const reportId = await handleGenerateReport({
        selfDescription: selfDescription.trim(),
        jobDescription: jobDescription.trim(),
        pdfFile,
      });

      if (!reportId) {
        throw new Error("The interview report could not be created.");
      }

      navigate(`/report/${reportId}`);
    } catch (submitError) {
      setError(
        submitError.response?.data?.message ||
          submitError.message ||
          "Unable to generate your interview report. Please try again.",
      );
    }
  };

  return (
    <main className="interview-home">
      <header className="prep-topbar">
        <Link className="prep-brand" to="/" aria-label="Interview Studio home">
          <HomeMark />
          <span>Interview Studio</span>
        </Link>
        <p className="prep-topbar-context">INTERVIEW PREPARATION</p>
      </header>

      <div className="prep-page">
        <nav className="prep-breadcrumb" aria-label="Breadcrumb">
          <span>Preparation</span>
          <span className="prep-breadcrumb-divider" aria-hidden="true">/</span>
          <span aria-current="page">New guide</span>
        </nav>

        <section className="prep-heading" aria-labelledby="prep-title">
          <div>
            <h1 id="prep-title">Prepare for the conversation ahead</h1>
            <p>
              Add the role, your experience, and a resume. We&apos;ll bring them
              together in a focused interview guide.
            </p>
          </div>
          <span className="prep-heading-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <path d="M8 9.5h20M8 16h20M8 22.5h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="m23.5 24.5 2 2 4.5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </section>

        <div className="prep-layout">
          <section className="prep-form-panel" aria-labelledby="form-title">
            <header className="prep-panel-heading">
              <div>
                <p className="prep-overline">YOUR CONTEXT</p>
                <h2 id="form-title">Start with the essentials</h2>
                <p>Share enough detail to make your preparation relevant.</p>
              </div>
              <span className="prep-required-note">
                <span aria-hidden="true">*</span> Required
              </span>
            </header>

            <form className="prep-form" onSubmit={handleSubmit}>
              <div className="prep-field">
                <label htmlFor="selfDescriptionInput">
                  <span className="prep-field-label">A little about you</span>
                  <span className="prep-field-hint">
                    Your background, strengths, or what you&apos;re looking for
                  </span>
                </label>
                <textarea
                  id="selfDescriptionInput"
                  name="selfDescription"
                  value={selfDescription}
                  onChange={(event) => setSelfDescription(event.target.value)}
                  placeholder="For example: I’m a product designer with four years of experience working on..."
                  rows={4}
                  required
                />
              </div>

              <div className="prep-field">
                <label htmlFor="jobDescriptionInput">
                  <span className="prep-field-label">The role</span>
                  <span className="prep-field-hint">
                    Paste the job description or its key requirements
                  </span>
                </label>
                <textarea
                  id="jobDescriptionInput"
                  name="jobDescription"
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                  placeholder="Include the responsibilities, skills, and experience the role calls for..."
                  rows={5}
                  required
                />
              </div>

              <div className="prep-field">
                <div className="prep-upload-heading">
                  <label htmlFor="resumeInput">
                    <span className="prep-field-label">Your resume</span>
                    <span className="prep-field-hint">PDF format, up to 4 MB</span>
                  </label>
                  <span className="prep-file-type">PDF</span>
                </div>
                <label
                  className={`prep-upload ${pdfFile ? "prep-upload--selected" : ""}`}
                  htmlFor="resumeInput"
                >
                  <input
                    id="resumeInput"
                    className="prep-upload-input"
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileChange}
                    aria-describedby="resume-help"
                    required
                  />
                  <span className="prep-upload-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      {pdfFile ? (
                        <path
                          d="m5 12.5 4.5 4.5L19 7.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      ) : (
                        <>
                          <path
                            d="M7 3.75h7.2L19 8.6v11.65H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M14 4v5h5M8.5 13h7M8.5 16.5h5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </>
                      )}
                    </svg>
                  </span>
                  <span className="prep-upload-copy">
                    <strong>{pdfFile ? pdfFile.name : "Choose a resume"}</strong>
                    <span>
                      {pdfFile
                        ? `${(pdfFile.size / (1024 * 1024)).toFixed(2)} MB · Ready`
                        : "Select a PDF from your device"}
                    </span>
                  </span>
                  <span className="prep-upload-action">
                    {pdfFile ? "Change file" : "Browse"}
                  </span>
                </label>
                <p className="prep-field-hint prep-upload-help" id="resume-help">
                  We use the resume to tailor the questions and preparation plan.
                </p>
              </div>

              {error && (
                <p className="prep-error" role="alert">
                  <span className="prep-error-mark" aria-hidden="true">!</span>
                  {error}
                </p>
              )}

              <div className="prep-form-actions">
                <button
                  className="prep-submit"
                  type="submit"
                  disabled={!pdfFile || loading}
                  aria-busy={loading}
                >
                  <span>{loading ? "Preparing your guide…" : "Create interview guide"}</span>
                  {loading ? (
                    <span className="prep-spinner" aria-hidden="true" />
                  ) : (
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h11m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <p>
                  Your answers stay here if something goes wrong. You can try
                  again without re-entering them.
                </p>
              </div>
            </form>
          </section>

          <aside className="prep-guide" aria-labelledby="guide-title">
            <p className="prep-overline">WHAT YOU&apos;LL GET</p>
            <h2 id="guide-title">A useful guide, made from your details.</h2>
            <p className="prep-guide-intro">
              Your report organizes the role&apos;s needs and your experience into
              practical ways to prepare.
            </p>

            <ul className="prep-guide-list">
              <li>
                <span className="prep-guide-index">01</span>
                <span>
                  <strong>Role match</strong>
                  <small>A high-level view of your fit for the position.</small>
                </span>
              </li>
              <li>
                <span className="prep-guide-index">02</span>
                <span>
                  <strong>Practice questions</strong>
                  <small>Technical and behavioral prompts with guidance.</small>
                </span>
              </li>
              <li>
                <span className="prep-guide-index">03</span>
                <span>
                  <strong>Areas to develop</strong>
                  <small>Skill gaps and a structured preparation roadmap.</small>
                </span>
              </li>
            </ul>

            <div className="prep-guide-note">
              <span className="prep-guide-note-line" aria-hidden="true" />
              <p>
                <strong>One step at a time.</strong>
                <br />
                You can review each section at your own pace.
              </p>
            </div>
          </aside>
        </div>

        <section className="prep-recent" aria-labelledby="recent-reports-title">
          <header className="prep-recent-heading">
            <div>
              <p className="prep-overline">YOUR LIBRARY</p>
              <h2 id="recent-reports-title">Recent reports</h2>
              <p>Pick up where you left off, or revisit a previous guide.</p>
            </div>
          </header>

          {reportsLoading ? (
            <p className="prep-reports-state" role="status">
              Loading your reports…
            </p>
          ) : reportsError ? (
            <p className="prep-reports-state prep-reports-state--error" role="alert">
              {reportsError}
            </p>
          ) : recentReports.length > 0 ? (
            <div className="prep-recent-grid">
              {recentReports.map((report) => {
                const score = Number(report.matchScore);
                const hasScore =
                  report.matchScore !== null &&
                  report.matchScore !== undefined &&
                  Number.isFinite(score);
                const createdAt = report.createdAt
                  ? new Date(report.createdAt)
                  : null;
                const dateLabel =
                  createdAt && !Number.isNaN(createdAt.getTime())
                    ? createdAt.toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Date unavailable";

                return (
                  <Link
                    className="prep-recent-card"
                    key={report._id}
                    to={`/report/${report._id}`}
                    aria-label={`Open ${report.title || "interview report"}${hasScore ? `, match score ${Math.round(score)}%` : ""}`}
                  >
                    <span className="prep-recent-card-top">
                      <span className="prep-recent-card-label">INTERVIEW GUIDE</span>
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                          d="M5 10h10m0 0-4-4m4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <strong className="prep-recent-card-title">
                      {report.title || "Interview report"}
                    </strong>
                    <span className="prep-recent-card-score">
                      {hasScore ? `${Math.round(Math.min(100, Math.max(0, score)))}%` : "—"}
                      <small>match score</small>
                    </span>
                    <span className="prep-recent-card-date">{dateLabel}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="prep-reports-state">
              Your generated reports will appear here.
            </p>
          )}
        </section>

        <footer className="prep-footer">
          <span>INTERVIEW STUDIO</span>
          <span>Preparation for your next conversation</span>
        </footer>
      </div>
    </main>
  );
}

export default Home;
