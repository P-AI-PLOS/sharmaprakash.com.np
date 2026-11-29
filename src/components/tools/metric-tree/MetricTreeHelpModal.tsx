/**
 * Help modal for the North Star Metric Tree builder.
 * One section per concept the tool uses: root, input metrics, leaves, orphan,
 * contested, and when to stop decomposing.
 * Mirrors OstHelpModal's portal/Escape/content structure.
 */
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { TreePine, X } from "lucide-react";

interface Concept {
  title: string;
  body: string;
}

interface Section {
  heading: string;
  concepts: Concept[];
}

const SECTIONS: Section[] = [
  {
    heading: "North Star (root)",
    concepts: [
      {
        title: "Root (top)",
        body: "Your North Star metric — the single number that best captures the product's value delivery.",
      },
    ],
  },
  {
    heading: "Input metrics",
    concepts: [
      {
        title: "Input metrics (middle)",
        body: "Metrics that drive the North Star. Each can be broken down further — keep decomposing until the metric is team-ownable.",
      },
    ],
  },
  {
    heading: "Leaves",
    concepts: [
      {
        title: "Leaves (bottom)",
        body: "The most granular metrics — where a single team can take action. This is where ownership matters most.",
      },
    ],
  },
  {
    heading: "Orphan",
    concepts: [
      {
        title: "🕳️ Orphan",
        body: "No team owns this metric. It falls through the cracks — nobody's responsible for moving it.",
      },
    ],
  },
  {
    heading: "Contested",
    concepts: [
      {
        title: "⚔️ Contested",
        body: "More than one team claims this metric. This creates confusion about who's actually responsible.",
      },
    ],
  },
  {
    heading: "When to stop",
    concepts: [
      {
        title: "Ownership test",
        body: "Keep decomposing until each leaf metric is owned by a single team. If a metric can't be owned by one team, it probably needs further decomposition.",
      },
    ],
  },
];

export default function MetricTreeHelpModal({ show, onClose }: { show: boolean; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Escape closes only the topmost layer. While open, this modal sits above the
  // fullscreen diagram, so listen in the capture phase and stop the event
  // before the fullscreen (bubble-phase) handler can see it.
  useEffect(() => {
    if (!show) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [show, onClose]);

  if (!show || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-ink-900/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Metric Tree Help"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-ink-200 bg-surface-raised p-6 shadow-lg"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
              <TreePine size={20} strokeWidth={2} />
            </span>
            <div>
              <p className="eyebrow mb-0.5">How it works</p>
              <h3 className="text-h4 text-strong">North Star Metric Tree</h3>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="btn btn-ghost btn-sm shrink-0 !px-2">
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="mt-5 grid gap-4">
          {SECTIONS.map((section) => (
            <section key={section.heading}>
              <h4 className="text-caption font-semibold text-muted">{section.heading}</h4>
              <ul className="mt-2 grid gap-2">
                {section.concepts.map((concept) => (
                  <li key={concept.title} className="rounded-md border border-ink-200 bg-surface-base p-3">
                    <p className="text-body font-semibold text-strong">{concept.title}</p>
                    <p className="mt-1 text-caption text-muted">{concept.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <a
            href="/product-management/north-star-metrics-and-metric-trees/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-caption font-semibold text-accent-700 link-underline"
          >
            Read the full framework — North Star Metrics and Metric Trees →
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
