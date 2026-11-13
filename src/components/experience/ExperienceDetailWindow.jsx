import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  X,
  ChevronLeft,
} from "lucide-react";
import ContinentalMagazine from "./detail-layouts/ContinentalLayout";
import LogisticsMagazine from "./detail-layouts/LogisticsLayout";
import StandardExperienceContent from "./detail-layouts/StandardLayout";

/* =========================================================
   FULL-SCREEN EXPERIENCE MODAL
========================================================= */


const ScreenViewportWindow = ({ exp, onClose }) => {
  const contentBodyRef = useRef(null);

  useEffect(() => {
    if (contentBodyRef.current) {
      contentBodyRef.current.scrollTop = 0;
    }

    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      event.stopPropagation();
      onClose();
    };

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [exp.id, onClose]);

  const achievements =
    exp.detail?.achievements || exp.highlights || [];

  const isContinental = exp.detail?.layout === "continental";
  const isLogistics = exp.detail?.layout === "logistics";

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-start justify-center overflow-hidden bg-[#09050D]/95 backdrop-blur-xl p-1 sm:p-2"
      style={{ height: "100dvh", width: "100vw" }}
    >
      <button
        type="button"
        aria-label="Close experience details"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        className="relative z-10 flex w-full max-w-none flex-col overflow-hidden rounded-2xl border border-purple-400/40 bg-[#09050D] text-white shadow-[0_0_80px_rgba(139,92,246,0.35)]"
        style={{
          height: "calc(100dvh - 1rem)",
          maxHeight: "calc(100dvh - 1rem)",
          minHeight: 0,
        }}
      >
        <div className="h-1 shrink-0 bg-gradient-to-r from-purple-500 via-indigo-500 to-violet-500" />

        <header className="flex shrink-0 items-center justify-between gap-2 px-3 py-2.5 sm:px-5 sm:py-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-purple-200 transition-colors hover:bg-purple-500 hover:text-white sm:px-3 sm:text-xs"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back to Timeline</span>
            <span className="sm:hidden">Back</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close experience details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-200 transition-colors hover:bg-purple-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <main
          ref={contentBodyRef}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 sm:px-6 sm:py-5 lg:px-8"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollbarGutter: "stable",
          }}
        >
          {isContinental ? (
            <ContinentalMagazine
              exp={exp}
              achievements={achievements}
            />
          ) : isLogistics ? (
            <LogisticsMagazine
              exp={exp}
              achievements={achievements}
            />
          ) : (
            <StandardExperienceContent
              exp={exp}
              achievements={achievements}
            />
          )}
        </main>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-purple-500/20 bg-[#120a26] px-3 py-2.5 sm:px-5 sm:py-3">
          <p className="text-[9px] text-purple-300/70 sm:text-[10px]">
            Press{" "}
            <kbd className="rounded border border-purple-500/30 bg-purple-900/50 px-1 py-0.5 text-purple-200">
              ESC
            </kbd>{" "}
            or click outside to close
          </p>

          {exp.path && (
            <Link
              to="/pages?category=Data%20Analytics&category=Cloud%20%26%20Data%20Engineering"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-purple-300/30 bg-purple-500/[0.08] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-purple-100 transition-all duration-300 hover:border-purple-300/60 hover:bg-purple-500/20 hover:text-white sm:text-[11px]"
            >
              <span>View Related Case Studies</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
};

export default ScreenViewportWindow;
