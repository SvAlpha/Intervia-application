import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getSingleReportByID } from "../services/interview.api";
import "./report.style.scss";

function ReportMark() {
  return (
    <span className="report-brand-mark" aria-hidden="true">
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

function Report() {
  const { reportId } = useParams();
  const [report, setReport] = useState(null);
  const [activeSection, setActiveSection] = useState("behavioural");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadReport = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getSingleReportByID(reportId);
        if (!response?.report) {
          throw new Error(response?.message || "No interview report was found.");
        }
        if (!cancelled) setReport(response.report);
      } catch (loadError) {
        if (!cancelled) {
          setError(
            loadError.response?.data?.message ||
              loadError.message ||
              "Unable to load the interview report.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadReport();
    return () => {
      cancelled = true;
    };
  }, [reportId]);

  if (loading) {
    return (
      <main className="report-state-page" aria-live="polite">
        <div className="report-state-content">
          <span className="report-loading-mark" aria-hidden="true" />
          <p>Loading your report</p>
          <span className="report-state-subtitle">
            Your preparation guide is on its way.
          </span>
          <div className="report-skeleton" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </main>
    );
  }

  if (error || !report) {
    return (
      <main className="report-state-page">
        <div className="report-state-content" role="alert">
          <span className="report-error-mark" aria-hidden="true">!</span>
          <p>We couldn&apos;t load this report</p>
          <span className="report-state-subtitle">
            {error || "No interview report was found."}
          </span>
          <Link className="report-state-link" to="/">
            Return to preparation
          </Link>
        </div>
      </main>
    );
  }

  const technicalQuestions = report.technicalQuestions || [];
  const behaviouralQuestions = report.behaviouralQuestions || [];
  const preparationPlan = report.preparationPlan || [];
  const skillGaps = report.skillGap || [];
  const matchScore = Math.min(100, Math.max(0, Number(report.matchScore) || 0));
  const scoreTone =
    matchScore >= 80 ? "strong" : matchScore >= 60 ? "moderate" : "low";
  const scoreMessage =
    matchScore >= 80
      ? "Strong alignment with this role"
      : matchScore >= 60
        ? "A solid foundation to build on"
        : "Areas to focus on";
  const questions =
    activeSection === "technical"
      ? technicalQuestions
      : behaviouralQuestions;
  const isRoadmap = activeSection === "roadmap";
  const totalQuestions =
    technicalQuestions.length + behaviouralQuestions.length;
  const reportDate = report.createdAt ? new Date(report.createdAt) : null;
  const formattedDate =
    reportDate && !Number.isNaN(reportDate.getTime())
      ? reportDate.toLocaleDateString(undefined, {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : null;

  const sections = [
    {
      id: "behavioural",
      label: "Behavioral",
      description: "Communication and experience",
      count: behaviouralQuestions.length,
      number: "01",
    },
    {
      id: "technical",
      label: "Technical",
      description: "Role-specific knowledge",
      count: technicalQuestions.length,
      number: "02",
    },
    {
      id: "roadmap",
      label: "Preparation plan",
      description: "A focused learning path",
      count: preparationPlan.length,
      number: "03",
    },
  ];

  return (
    <main className="interview-report">
      <header className="report-topbar">
        <Link className="report-brand" to="/" aria-label="Interview Studio home">
          <ReportMark />
          <span>Interview Studio</span>
        </Link>
        <Link className="report-new-link" to="/">
          <span aria-hidden="true">+</span>
          New preparation
        </Link>
      </header>

      <div className="report-page">
        <nav className="report-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Preparation</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Your report</span>
        </nav>

        <section className="report-heading" aria-labelledby="report-title">
          <div>
            <p className="report-eyebrow">INTERVIEW PREPARATION</p>
            <h1 id="report-title">{report.title || "Your interview report"}</h1>
            {formattedDate && (
              <p className="report-created">Created {formattedDate}</p>
            )}
          </div>
        </section>

        <section className="report-overview" aria-label="Report overview">
          <div className="report-match">
            <div className="report-match-heading">
              <span className="report-overline">ROLE MATCH</span>
              <span className={`report-match-status report-match-status--${scoreTone}`}>
                {scoreMessage}
              </span>
            </div>
            <div className="report-score-line">
              <strong className="report-score">{matchScore}<small>%</small></strong>
              <div
                className="report-score-track"
                role="progressbar"
                aria-label="Role match score"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={matchScore}
              >
                <span style={{ width: `${matchScore}%` }} />
              </div>
            </div>
          </div>

          <div className="report-overview-stat">
            <span className="report-overline">PRACTICE QUESTIONS</span>
            <strong>{totalQuestions}</strong>
            <span>technical and behavioral</span>
          </div>
          <div className="report-overview-stat">
            <span className="report-overline">SKILL AREAS</span>
            <strong>{skillGaps.length}</strong>
            <span>to keep in view</span>
          </div>
          <div className="report-overview-stat">
            <span className="report-overline">PREPARATION PLAN</span>
            <strong>
              {preparationPlan.length}
              <small> {preparationPlan.length === 1 ? "day" : "days"}</small>
            </strong>
            <span>in your roadmap</span>
          </div>
        </section>

        <div className="report-workspace">
          <nav className="report-navigation" aria-label="Report sections">
            <p className="report-navigation-label">IN THIS GUIDE</p>
            <div className="report-navigation-list">
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className={`report-navigation-item ${
                    activeSection === section.id ? "is-active" : ""
                  }`}
                  aria-pressed={activeSection === section.id}
                  onClick={() => setActiveSection(section.id)}
                >
                  <span className="report-navigation-number">{section.number}</span>
                  <span className="report-navigation-copy">
                    <strong>{section.label}</strong>
                    <small>{section.description}</small>
                  </span>
                  <span className="report-navigation-count">{section.count}</span>
                </button>
              ))}
            </div>
          </nav>

          <section className="report-content" aria-live="polite">
            <header className="report-content-heading">
              <div>
                <p className="report-overline">
                  {isRoadmap ? "YOUR NEXT STEPS" : "PRACTICE & REFLECT"}
                </p>
                <h2>
                  {isRoadmap
                    ? "Preparation plan"
                    : activeSection === "technical"
                      ? "Technical questions"
                      : "Behavioral questions"}
                </h2>
                <p>
                  {isRoadmap
                    ? "Work through this plan at a pace that feels right for you."
                    : "Open a question to explore a suggested answer and what it may help you demonstrate."}
                </p>
              </div>
              <span className="report-content-count">
                {isRoadmap
                  ? `${preparationPlan.length} ${preparationPlan.length === 1 ? "day" : "days"}`
                  : `${questions.length} ${questions.length === 1 ? "question" : "questions"}`}
              </span>
            </header>

            {isRoadmap ? (
              <div className="report-roadmap-list">
                {preparationPlan.length ? (
                  preparationPlan.map((day) => (
                    <article className="report-roadmap-day" key={day.day}>
                      <div className="report-roadmap-marker">
                        <span>DAY</span>
                        <strong>{String(day.day).padStart(2, "0")}</strong>
                      </div>
                      <div className="report-roadmap-content">
                        <h3>{day.focus}</h3>
                        {day.task?.length ? (
                          <ul>
                            {day.task.map((task, index) => (
                              <li key={`${day.day}-${index}`}>
                                <span aria-hidden="true" />
                                {task}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="report-empty-inline">
                            No tasks are listed for this day.
                          </p>
                        )}
                      </div>
                    </article>
                  ))
                ) : (
                  <p className="report-empty">
                    No preparation plan is available for this report.
                  </p>
                )}
              </div>
            ) : (
              <div className="report-question-list">
                {questions.length ? (
                  questions.map((item, index) => (
                    <details
                      className="report-question"
                      key={`${activeSection}-${index}`}
                    >
                      <summary>
                        <span className="report-question-number">
                          Q{String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="report-question-prompt">
                          {item.questions}
                        </span>
                        <span
                          className="report-question-chevron"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="report-answer-details">
                        <div className="report-answer">
                          <span className="report-answer-label">
                            SUGGESTED ANSWER
                          </span>
                          <p>{item.answers}</p>
                        </div>
                        <div className="report-intention">
                          <span className="report-answer-label">
                            WHAT THIS QUESTION EXPLORES
                          </span>
                          <p>{item.intention}</p>
                        </div>
                      </div>
                    </details>
                  ))
                ) : (
                  <p className="report-empty">
                    No questions are available in this section.
                  </p>
                )}
              </div>
            )}
          </section>

          <aside className="report-insights" aria-labelledby="skills-heading">
            <div className="report-insights-heading">
              <p className="report-overline">AREAS TO DEVELOP</p>
              <h2 id="skills-heading">Skill focus</h2>
              <p>Use these areas as prompts for your preparation.</p>
            </div>
            {skillGaps.length ? (
              <ul className="report-skill-list">
                {skillGaps.map((gap, index) => {
                  const rawSeverity = String(gap.severenity || "").toLowerCase();
                  const severity = ["low", "medium", "high"].includes(rawSeverity)
                    ? rawSeverity
                    : "medium";

                  return (
                    <li className="report-skill-item" key={`${gap.skill}-${index}`}>
                      <span className="report-skill-name">{gap.skill}</span>
                      <span className={`report-skill-level report-skill-level--${severity}`}>
                        {severity}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="report-empty report-empty--skills">
                No skill gaps were identified.
              </p>
            )}
          </aside>
        </div>

        <footer className="report-footer">
          <span>INTERVIEW STUDIO</span>
          <Link to="/">Create another preparation guide</Link>
        </footer>
      </div>
    </main>
  );
}

export default Report;
