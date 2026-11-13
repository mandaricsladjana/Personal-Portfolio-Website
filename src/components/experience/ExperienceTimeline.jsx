import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { ExperienceCard } from "./ExperienceCard";
import ExperienceDetailWindow from "./ExperienceDetailWindow";

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

/*
|--------------------------------------------------------------------------
| TIMELINE ROWS FROM DATA
|--------------------------------------------------------------------------
| A "left" entry starts a row and the next "right" entry joins it.
| A "right" entry with no open row gets a row of its own.
*/
const buildTimelineRows = (items) => {
  const rows = [];

  items.forEach((exp) => {
    const lastRow = rows[rows.length - 1];

    if (exp.side === "right" && lastRow?.left && !lastRow.right) {
      lastRow.right = exp;
    } else if (exp.side === "right") {
      rows.push({ left: null, right: exp });
    } else {
      rows.push({ left: exp, right: null });
    }
  });

  return rows;
};

/*
|--------------------------------------------------------------------------
| ROW WIDTHS
|--------------------------------------------------------------------------
| md and up: two equal columns, as before.
| lg and up: the widening effect; the row's columns animate to these sizes
| when one of its cards is open.
| Below lg there is not enough room to widen, so the open card grows
| downwards instead (single column on phones, two columns on tablets).
*/
const TWO_COLUMNS = "md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-x-16";

const rowColumns = (row, expandedId) => {
  if (row.left && row.left.id === expandedId) {
    return row.right
      ? `${TWO_COLUMNS} lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]`
      : `${TWO_COLUMNS} lg:grid-cols-[minmax(0,1fr)_minmax(0,0fr)] lg:gap-x-0`;
  }

  if (row.right && row.right.id === expandedId) {
    return row.left
      ? `${TWO_COLUMNS} lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)]`
      : `${TWO_COLUMNS} lg:grid-cols-[minmax(0,0fr)_minmax(0,1fr)] lg:gap-x-0`;
  }

  return TWO_COLUMNS;
};

export const ExperienceTimeline = ({ items, isInView }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [caseStudy, setCaseStudy] = useState(null);

  const rows = buildTimelineRows(items);

  // Lock page scrolling while the full-screen case study window is open
  useEffect(() => {
    if (!caseStudy) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [caseStudy]);

  // Esc collapses the expanded card (the case study window handles its own Esc)
  useEffect(() => {
    if (!expandedId || caseStudy) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setExpandedId(null);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [expandedId, caseStudy]);

  const toggle = (id) =>
    setExpandedId((current) => (current === id ? null : id));

  const renderCard = (exp, rowIndex, rowIsOpen) => (
    <ExperienceCard
      exp={exp}
      isExpanded={expandedId === exp.id}
      isCompact={rowIsOpen && expandedId !== exp.id}
      onToggle={() => toggle(exp.id)}
      onHoverChange={(hovering) =>
        setHoveredIndex(hovering ? rowIndex : null)
      }
      onOpenCaseStudy={() => setCaseStudy(exp)}
    />
  );

  return (
    <>
      <div className="relative max-w-5xl mx-auto">
        <div className="relative origin-top md:scale-[0.95]">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-[-80px] w-[2px] bg-gradient-to-b from-purple-400/20 via-purple-400/80 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.8)] hidden md:block" />

          <div className="absolute left-4 top-0 bottom-[-80px] w-[2px] bg-gradient-to-b from-purple-400/20 via-purple-400/80 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.8)] md:hidden" />

          <div
            className={`relative flex justify-center mb-16 transition-all duration-1000 ${
              isInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-[2px] h-12 bg-gradient-to-b from-purple-400/60 to-purple-400/20" />

            <div className="relative z-20 px-6 py-3.5 rounded-xl border border-purple-400/40 bg-[#0e071b] shadow-[0_0_30px_rgba(139,92,246,0.2)] text-center">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-purple-300/70 mb-0.5">
                And the journey continues
              </span>

              <span className="text-base md:text-lg font-semibold text-white">
                More to come
              </span>
            </div>
          </div>

          {/* TIMELINE ROWS */}
          <div className="space-y-12 md:space-y-16">
            {rows.map((row, idx) => {
              const nodeExperience = row.left || row.right;
              const isHovered = hoveredIndex === idx;
              const rowIsOpen =
                expandedId !== null &&
                (row.left?.id === expandedId || row.right?.id === expandedId);

              return (
                <div
                  key={nodeExperience.id}
                  className={`relative transition-all duration-700 ${
                    isInView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div
                    className={`absolute z-30 left-4 md:left-1/2 top-8 -translate-y-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full border-2 border-purple-300 bg-[#120a26] transition-[transform,opacity] duration-500 ${
                      isHovered
                        ? "scale-150 shadow-[0_0_25px_rgba(168,85,247,1)]"
                        : "shadow-[0_0_15px_rgba(168,85,247,0.8)]"
                    } ${rowIsOpen ? "lg:opacity-0" : ""}`}
                  >
                    <span className="absolute inset-1 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]" />

                    {nodeExperience.current && (
                      <span className="absolute -inset-2 rounded-full border border-purple-400/50 animate-ping" />
                    )}
                  </div>

                  <div
                    className={`grid md:gap-y-16 lg:transition-[grid-template-columns,column-gap] lg:duration-[600ms] ${EASE} ${rowColumns(
                      row,
                      expandedId
                    )}`}
                  >
                    <div className="md:col-start-1 min-w-0 pl-12 md:pl-0">
                      {row.left && renderCard(row.left, idx, rowIsOpen)}
                    </div>

                    <div className="md:col-start-2 min-w-0 pl-12 md:pl-0">
                      {row.right && renderCard(row.right, idx, rowIsOpen)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {caseStudy &&
        createPortal(
          <ExperienceDetailWindow
            exp={caseStudy}
            onClose={() => setCaseStudy(null)}
          />,
          document.body
        )}
    </>
  );
};
