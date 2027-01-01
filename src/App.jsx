import React, { useEffect, useRef, useState } from "react";
import {
  ERAS,
  QUIZ,
  filterEras,
  getAllMinorVillains,
  getEraGroups,
  getMmkbUrl
} from "../js/data.js";
import { playBeep, toggleSfx } from "../js/audio.js";

function ArchiveModal({ era, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!era) return undefined;
    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const modal = document.getElementById("era-modal");
        const focusable = modal?.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [era, onClose]);

  if (!era) return null;

  return (
    <div
      id="era-modal"
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button ref={closeButtonRef} className="modal-close" type="button" aria-label="Close modal" onClick={onClose}>
          X
        </button>
        <div className="modal-badge">ARCHIVE // {era.code}</div>
        <h2 id="modal-title" className="modal-title">{era.title}</h2>
        <p className="modal-years">{era.years}</p>
        {(era.mmkbUrl || era.referenceUrl) && (
          <a
            className="mmkb-era-link"
            href={era.mmkbUrl ?? era.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Reference: {era.referenceLabel ?? "Mega Man Knowledge Base"}
          </a>
        )}
        <p className="modal-summary">{era.summary}</p>

        <div className="modal-details">
          <h3>KEY MILESTONES</h3>
          <ul>
            {era.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </div>

        <section className="modal-details game-summary-section">
          <h3>GAME ARCHIVE</h3>
          <p className="game-archive-intro">
            {era.title} archive: {era.games.length} {era.games.length === 1 ? "game" : "games"},
            {" "}from {era.games[0].year}{era.games.length > 1 ? ` through ${era.games[era.games.length - 1].year}` : ""}.
          </p>
          {era.games.map((game) => {
            const bosses = era.bossesByGame?.[game.title];
            const villains = era.villainsByGame?.[game.title];
            const villainGroups = getEraGroups(era, game.title);
            const bossGroup = era.bossLabel;
            return (
              <article className="game-summary" key={game.title}>
                <h4>
                  {game.title} ({game.year})
                  {" "}
                  {game.canon === false ? (
                    <span className="mmkb-game-link">[NON-CANON]</span>
                  ) : (
                    <a
                      className="mmkb-game-link"
                      href={getMmkbUrl(game.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read ${game.title} on the Mega Man Knowledge Base`}
                    >
                      [MMKB]
                    </a>
                  )}
                </h4>
                <p>{game.summary}</p>
                {bosses && (
                  <div className="game-bosses">
                    <h5>{bossGroup}</h5>
                    <div className="roster-list">
                      {bosses.map((boss) => (
                        <a
                          className="roster-chip"
                          href={getMmkbUrl(boss)}
                          target="_blank"
                          rel="noopener noreferrer"
                          key={boss}
                        >
                          {boss}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {villains && (
                  <div className="game-villains">
                    <div>
                      <h5>MAIN VILLAIN</h5>
                      <div className="roster-list">
                        {villains.main.map((villain) => (
                          <a
                            className="roster-chip villain-chip main-villain"
                            href={getMmkbUrl(villain)}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={villain}
                          >
                            {villain}
                          </a>
                        ))}
                      </div>
                    </div>
                    {villains.side.length > 0 && (
                      <div>
                        <h5>SIDE VILLAINS</h5>
                        <div className="roster-list">
                          {villains.side.map((villain) => (
                            <React.Fragment key={villain}>
                              <a
                                className="roster-chip villain-chip"
                                href={getMmkbUrl(villain)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {villain}
                              </a>
                              {villainGroups[villain] && (
                                <div className="roster-list villain-group-members">
                                  {villainGroups[villain].map((member) => (
                                    <a
                                      className="roster-chip villain-chip"
                                      href={getMmkbUrl(member)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      key={member}
                                    >
                                      {member}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>

        <div className="modal-footer">
          <span className="modal-tag">{era.protagonist}</span>
          <span className="modal-tag">{era.system}</span>
        </div>
      </div>
    </div>
  );
}

function MinorVillainsPage({ eras }) {
  const [eraFilter, setEraFilter] = useState("all");
  const [villainQuery, setVillainQuery] = useState("");
  const archive = getAllMinorVillains(eras);
  const normalizedQuery = villainQuery.trim().toLowerCase();

  const filteredArchive = archive
    .filter((entry) => eraFilter === "all" || entry.eraId === eraFilter)
    .map((entry) => ({
      ...entry,
      villains: entry.villains.filter((villain) => {
        if (!normalizedQuery) return true;
        return [
          villain.name,
          ...villain.members,
          entry.game,
          entry.year,
          entry.eraTitle
        ].join(" ").toLowerCase().includes(normalizedQuery);
      }))
    }))
    .filter((entry) => entry.villains.length > 0);

  const villainCount = filteredArchive.reduce(
    (count, entry) => count + entry.villains.length,
    0
  );

  return (
    <section className="minor-villains-page" aria-label="Minor Villains">
      <h2 className="section-heading">MINOR VILLAINS // SIDE ARCHIVE</h2>
      <p className="minor-villains-intro">
        Supporting antagonists, rival operators, henchmen, machines, and viruses from across the Mega Man games.
      </p>
      <div className="villain-filter-bar">
        <div className="villain-era-select">
          <label htmlFor="villain-era-filter">SERIES</label>
          <select
            id="villain-era-filter"
            value={eraFilter}
            onChange={(event) => setEraFilter(event.target.value)}
          >
            <option value="all">All Series</option>
            {eras.map((era) => (
              <option value={era.id} key={era.id}>{era.title}</option>
            ))}
          </select>
        </div>
        <div className="villain-search">
          <label htmlFor="villain-search-input">SEARCH VILLAINS</label>
          <input
            id="villain-search-input"
            type="search"
            value={villainQuery}
            onChange={(event) => setVillainQuery(event.target.value)}
            placeholder="Name, game, series..."
            autoComplete="off"
          />
        </div>
        {(eraFilter !== "all" || villainQuery) && (
          <button
            className="villain-clear-btn"
            type="button"
            onClick={() => {
              setEraFilter("all");
              setVillainQuery("");
            }}
          >
            CLEAR
          </button>
        )}
      </div>
      <p className="villain-result-count" role="status">
        {villainCount} SIDE {villainCount === 1 ? "VILLAIN" : "VILLAINS"} FOUND
      </p>
      {filteredArchive.length > 0 ? (
        <div className="minor-villains-grid">
          {filteredArchive.map((entry) => (
            <article className="minor-villain-game" key={`${entry.eraId}-${entry.game}`}>
              <header className="minor-villain-game-header">
                <div>
                  <span className="minor-villain-era">{entry.eraTitle}</span>
                  <h3>{entry.game}</h3>
                </div>
                <span className="minor-villain-year">{entry.year}</span>
              </header>
              <div className="minor-villain-roster">
                {entry.villains.map((villain) => (
                  <div className="minor-villain-entry" key={villain.name}>
                    <a
                      className="minor-villain-chip"
                      href={getMmkbUrl(villain.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {villain.name}
                    </a>
                    {villain.members.length > 0 && (
                      <div className="minor-villain-members" aria-label={`${villain.name} members`}>
                        {villain.members.map((member) => (
                          <a
                            className="minor-villain-member"
                            href={getMmkbUrl(member)}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={member}
                          >
                            {member}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="no-results" role="status">
          NO SIDE VILLAINS FOUND FOR &quot;{villainQuery}&quot;
        </p>
      )}
    </section>
  );
}

function TriviaQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [completed, setCompleted] = useState(false);
  const question = QUIZ[questionIndex];

  function answerQuestion(index) {
    if (selectedAnswer !== null || completed) return;
    setSelectedAnswer(index);
    if (index === question.answer) {
      setScore((currentScore) => currentScore + 1);
      playBeep(880, 0.12);
    } else {
      playBeep(200, 0.16, "sawtooth");
    }
  }

  function advanceQuiz() {
    playBeep(520, 0.06);
    if (completed) {
      setQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setCompleted(false);
    } else if (questionIndex < QUIZ.length - 1) {
      setQuestionIndex((index) => index + 1);
      setSelectedAnswer(null);
    } else {
      setCompleted(true);
    }
  }

  return (
    <section className="quiz-section" aria-label="Mega Man Trivia Quiz">
      <h2 className="section-heading">DR. LIGHT&apos;S TRIVIA TEST</h2>
      <div className="quiz-box">
        <div className="quiz-header">
          <span id="quiz-progress">QUESTION {questionIndex + 1} / {QUIZ.length}</span>
          <span id="quiz-score">SCORE: {score}</span>
        </div>
        <p className="quiz-question">
          {completed ? `MISSION COMPLETE! Final Score: ${score} / ${QUIZ.length}` : question.q}
        </p>
        {!completed && (
          <div className="quiz-options">
            {question.options.map((option, index) => {
              const isCorrect = selectedAnswer !== null && index === question.answer;
              const isWrong = selectedAnswer === index && index !== question.answer;
              return (
                <button
                  className={`option-btn${isCorrect ? " correct" : ""}${isWrong ? " wrong" : ""}`}
                  type="button"
                  key={option}
                  disabled={selectedAnswer !== null}
                  onClick={() => answerQuestion(index)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        )}
        <p className="quiz-feedback" aria-live="polite">
          {completed
            ? score === QUIZ.length
              ? "S-RANK! Dr. Light is proud of you."
              : "Good work, Maverick Hunter! Try again for an S-Rank."
            : selectedAnswer === null
              ? ""
              : `${selectedAnswer === question.answer ? "CORRECT!" : "MISSED!"} ${question.note}`}
        </p>
        {(selectedAnswer !== null || completed) && (
          <button className="action-btn" type="button" onClick={advanceQuiz}>
            {completed ? "RETRY QUIZ" : questionIndex < QUIZ.length - 1 ? "NEXT STAGE" : "VIEW RESULTS"}
          </button>
        )}
      </div>
    </section>
  );
}

export default function App() {
  const [exploredEras, setExploredEras] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("megaman-explored-eras") ?? "[]");
      const validIds = new Set(ERAS.map((era) => era.id));
      return new Set(Array.isArray(saved) ? saved.filter((id) => validIds.has(id)) : []);
    } catch {
      return new Set();
    }
  });
  const [selectedEra, setSelectedEra] = useState(null);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [eraQuery, setEraQuery] = useState("");
  const [activePage, setActivePage] = useState("archives");

  useEffect(() => {
    localStorage.setItem("megaman-explored-eras", JSON.stringify([...exploredEras]));
  }, [exploredEras]);

  function openEra(era) {
    playBeep(660, 0.1);
    setExploredEras((previous) => new Set(previous).add(era.id));
    setSelectedEra(era);
  }

  function closeEra() {
    playBeep(300, 0.06);
    setSelectedEra(null);
  }

  function changeCrt() {
    setCrtEnabled(!crtEnabled);
    playBeep(crtEnabled ? 320 : 580, 0.06);
  }

  function changeSfx() {
    setSfxEnabled(toggleSfx());
  }

  function resetProgress() {
    setExploredEras(new Set());
    playBeep(240, 0.08, "square");
  }

  const filteredEras = filterEras(ERAS, eraQuery);

  return (
    <>
      <div id="crt-overlay" className={`crt-overlay${crtEnabled ? "" : " off"}`} />
      <header className="hud-header">
        <div className="hud-left">
          <div className="energy-bar-wrap" aria-label="Archives Explored">
            <span className="hud-label">DATA</span>
            <div className="energy-bar" id="energy-bar">
              {ERAS.map((era, index) => (
                <div className={`energy-pip${index < exploredEras.size ? " filled" : ""}`} key={era.id} />
              ))}
            </div>
            <span className="hud-count" id="progress-text">{exploredEras.size}/{ERAS.length}</span>
          </div>
        </div>
        <div className="hud-center">
          <h1 className="site-title">MEGA MAN</h1>
          <p className="site-subtitle">CHRONICLES OF THE BLUE BOMBER</p>
        </div>
        <div className="hud-right">
          <button id="toggle-crt" className="hud-btn" type="button" onClick={changeCrt}>
            CRT: {crtEnabled ? "ON" : "OFF"}
          </button>
          <button id="toggle-sfx" className="hud-btn" type="button" onClick={changeSfx}>
            SFX: {sfxEnabled ? "ON" : "OFF"}
          </button>
          {exploredEras.size > 0 && (
            <button className="hud-btn reset-progress" type="button" onClick={resetProgress}>
              RESET
            </button>
          )}
        </div>
      </header>

      <main className="container">
        <nav className="page-nav" aria-label="Archive pages">
          <button
            type="button"
            className={activePage === "archives" ? "active" : ""}
            aria-current={activePage === "archives" ? "page" : undefined}
            onClick={() => setActivePage("archives")}
          >
            ERA ARCHIVES
          </button>
          <button
            type="button"
            className={activePage === "villains" ? "active" : ""}
            aria-current={activePage === "villains" ? "page" : undefined}
            onClick={() => setActivePage("villains")}
          >
            MINOR VILLAINS
          </button>
        </nav>
        {activePage === "villains" ? (
          <MinorVillainsPage eras={ERAS} />
        ) : (
          <>
            <section className="intro-panel">
              <p>
                From 1987 to the modern era, Capcom&apos;s Blue Bomber has evolved across multiple timelines.
                Select an era from the <strong>Stage Select</strong> grid below to inspect its history,
                key releases, and legacy.
              </p>
            </section>
            <section className="stage-select-section" aria-label="Era Stage Select">
              <h2 className="section-heading">STAGE SELECT</h2>
              <div className="era-search">
                <label htmlFor="era-search-input">SEARCH ARCHIVES</label>
                <input
                  id="era-search-input"
                  type="search"
                  value={eraQuery}
                  onChange={(event) => setEraQuery(event.target.value)}
                  placeholder="Era, game, year..."
                  autoComplete="off"
                />
                {eraQuery && (
                  <button type="button" onClick={() => setEraQuery("")}>
                    CLEAR
                  </button>
                )}
              </div>
              <div className="era-grid" id="era-grid">
                {filteredEras.map((era) => (
                  <button
                    type="button"
                    className={`era-card${exploredEras.has(era.id) ? " explored" : ""}`}
                    key={era.id}
                    onMouseEnter={() => playBeep(440, 0.04)}
                    onClick={() => openEra(era)}
                  >
                    <div className="era-icon">{era.code}</div>
                    <h3>{era.title}</h3>
                    <p className="era-years">{era.years}</p>
                    <p className="era-desc">{era.shortDesc}</p>
                  </button>
                ))}
              </div>
              {filteredEras.length === 0 && (
                <p className="no-results" role="status">
                  NO ARCHIVES FOUND FOR &quot;{eraQuery}&quot;
                </p>
              )}
            </section>
            <TriviaQuiz />
          </>
        )}
      </main>
      <footer className="site-footer">
        <p>READY! &bull; React, CSS &amp; JavaScript</p>
      </footer>
      <ArchiveModal era={selectedEra} onClose={closeEra} />
    </>
  );
}

