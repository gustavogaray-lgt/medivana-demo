"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export type PanelUseCase = {
  id: string;
  title: string;
  blurb: string;
};

export default function UseCasePanel({
  isOpen,
  onClose,
  useCase,
  company,
}: {
  isOpen: boolean;
  onClose: () => void;
  useCase: PanelUseCase | null;
  company?: string;
}) {
  // close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const companyName = company ?? "Demo Suite";
  const title = useCase?.title ?? "Use Case";

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute inset-y-0 right-0 w-full max-w-lg border-l border-white/10 bg-[#0B1220]/95 shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <p className="text-xs text-white/60">Use Cases</p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              {companyName}
            </h2>
            <p className="mt-1 text-sm text-white/70">{title}</p>
          </div>

          <Button
            variant="outline"
            className="border-white/15 bg-transparent text-white hover:bg-white/10"
            onClick={onClose}
          >
            Close
          </Button>
        </div>

        <div className="px-5 py-4 space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-white/80">{useCase?.blurb ?? ""}</p>
          </div>

          {/* Example runbook content (B first) */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-white/60">Demo Prompts</p>
            <ol className="mt-2 space-y-2 text-sm text-white/80 list-decimal list-inside">
              <li>“Hi — I’d like to schedule an appointment for next week.”</li>
              <li>“Can you find availability for Tuesday afternoon?”</li>
              <li>“Great — confirm and send me a reminder.”</li>
            </ol>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-white/60">What AE Should Say</p>
            <ul className="mt-2 space-y-2 text-sm text-white/80 list-disc list-inside">
              <li>Call out system actions (lookup, booking, confirmation).</li>
              <li>Highlight reduced call volume + fewer no-shows.</li>
            </ul>
          </div>

          <div className="flex gap-3 pt-2">
            <Button className="bg-[var(--crescendo-lime)] text-black hover:brightness-110">
              Run This Flow
            </Button>
            <Button
              variant="outline"
              className="border-white/15 bg-transparent text-white hover:bg-white/10"
              onClick={() => {
                const txt =
                  `Runbook — ${companyName} / ${title}\n\n` +
                  `Prompt to paste:\n"Hi — I’d like to ${title.toLowerCase()}."`;
                navigator.clipboard?.writeText(txt).catch(() => {});
              }}
            >
              Copy Notes
            </Button>
          </div>

          <p className="pt-4 text-xs text-white/40">Tip: press Esc to close</p>
        </div>
      </div>
    </div>
  );
}
