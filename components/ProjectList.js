"use client";

import { useState } from "react";
import StarTabs from "./StarTabs";
import ProjectArt from "./ProjectArt";

// The cover art leans towards the mouse (see .ep__art svg).
function lean(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  e.currentTarget.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
}

export default function ProjectList({ projects }) {
  const [open, setOpen] = useState(-1);

  return (
    <ol className="eps">
      {projects.map((p, i) => {
        const isOpen = open === i;
        const panelId = `project-${p.slug}`;
        return (
          <li key={p.slug} className={`ep frame ${isOpen ? "ep--open" : ""}`} data-reveal>
            <h3 className="ep__h">
              <button
                type="button"
                className="ep__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onPointerMove={lean}
                onClick={() => setOpen(isOpen ? -1 : i)}
                data-cursor={isOpen ? "Close" : "Read it"}
              >
                <span className="ep__art">
                  <ProjectArt slug={p.slug} />
                </span>
                <span className="ep__text">
                  <span className="ep__meta">
                    <span>Ep. {i + 1}</span>
                    <span className={p.status === "Completed" ? "tag" : "tag tag--live"}>{p.status}</span>
                    {p.kind && <span className="tag">{p.kind}</span>}
                  </span>
                  <span className="ep__title">{p.title}</span>
                  <span className="ep__sum">{p.summary}</span>
                </span>
                <span className="ep__toggle" aria-hidden="true" />
              </button>
            </h3>

            <div id={panelId} className="ep__panel" role="region" aria-label={`${p.title} details`} inert={!isOpen}>
              <div className="ep__inner">
                <div className="ep__body">
                  <div>
                    <ul className="tags" aria-label="Tech stack">
                      {p.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    {(p.links.live || p.links.repo) && (
                      <p className="ep__links">
                        {p.links.live && (
                          <a href={p.links.live} rel="noopener noreferrer" target="_blank" className="btn">
                            Visit site
                          </a>
                        )}
                        {p.links.repo && (
                          <a href={p.links.repo} rel="noopener noreferrer" target="_blank" className="btn btn--ghost">
                            Source code
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                  <StarTabs star={p.star} />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
