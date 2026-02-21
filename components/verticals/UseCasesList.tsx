// components/verticals/UseCasesList.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type UseCase = {
  id: string;
  title: string;
  blurb: string;
  demoPrompts?: { step: string; prompt: string }[];
  whatAeShouldSay?: string[];
  video?: { title: string; url: string; duration?: string };
};

export default function UseCasesList({
  useCases,
  onSelectUseCase,
}: {
  useCases: UseCase[];
  onSelectUseCase: (u: UseCase) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {useCases.map((u) => (
        <Card
          key={u.id}
          className="relative overflow-hidden bg-white/5 border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-[var(--crescendo-lime)]/40 transition"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[var(--crescendo-lime)]/10 blur-3xl" />

          <CardContent className="p-6">
            <div className="text-lg font-semibold text-white">{u.title}</div>
            <p className="mt-2 text-sm text-white/70">{u.blurb}</p>

            <div className="mt-6">
              <Button
                className="bg-[var(--crescendo-lime)] text-black hover:brightness-110 shadow-[0_0_20px_rgba(190,242,100,0.25)]"
                onClick={() => onSelectUseCase(u)}
              >
                View Runbook
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}