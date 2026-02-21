// components/verticals/VerticalClient.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import UseCasesList, { UseCase } from "@/components/verticals/UseCasesList";

type UseCaseRunbook = {
  id: string;
  title: string;
  blurb: string;
  aeAgenda?: string[];
  demoPrompts?: { step: string; prompt: string }[];
  whatAeShouldSay?: string[];
  businessImpact?: string[];
  video?: { title: string; url: string; duration?: string };
};

type VerticalDemo = {
  slug: string;
  name: string;
  company: string;
  tagline: string;
  description: string;
  heroImage?: string;
  assistants: { chat: string; email: string; voice: string };
  video: { title: string; url: string };
  useCases: UseCaseRunbook[];
};

function toEmbedUrl(url: string) {
  return url;
}

export default function VerticalClient({ data }: { data: VerticalDemo }) {
  const hasUseCases = useMemo(
    () => (data.useCases?.length ?? 0) > 0,
    [data.useCases]
  );

  const [activeUseCase, setActiveUseCase] = useState<UseCaseRunbook | null>(
    data.useCases?.[0] ?? null
  );

  const wrapperBasePath = "/wrappers/Medivana_html_wrapper.html";

  function openWrapper(flowId?: string) {
    const url = `${wrapperBasePath}?vertical=${encodeURIComponent(
      data.slug
    )}&flow=${encodeURIComponent(flowId ?? "default")}`;

    window.open(url, "_blank");
  }

  const prompts = activeUseCase?.demoPrompts ?? [];
  const aeNotes = activeUseCase?.whatAeShouldSay ?? [];
  const loom = activeUseCase?.video?.url;

  return (
    <main className="min-h-screen text-white bg-gradient-to-b from-[#070A12] via-[#0B1020] to-[#050812]">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm text-white/70 hover:text-white">
            ← Back to dashboard
          </Link>

          <div className="flex items-center gap-2">
            <Badge className="bg-white/10 text-white border-white/10">
              {data.name}
            </Badge>
            <Badge className="bg-white/10 text-white border-white/10">
              {data.company}
            </Badge>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr_360px]">
          {/* Left Sidebar */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-base text-white">
                Crescendo Demo OS
              </CardTitle>
              <p className="mt-1 text-sm text-white/70">
                {data.name} • {data.slug}
              </p>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs text-white/60">Demo Tools</p>

                <div className="mt-3 grid gap-2">
                 

                 
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs text-white/60">Active Use Case</p>
                <div className="mt-2 rounded-lg border border-white/10 bg-black/20 p-2">
                  <div className="text-sm font-medium text-white">
                    {activeUseCase?.title ?? "—"}
                  </div>
                  <div className="text-xs text-white/70">
                    {activeUseCase?.blurb ?? ""}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Center */}
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
              <div
                className="absolute inset-0 opacity-50 blur-[1px]"
                style={{
                  backgroundImage: `url(${data.heroImage ?? ""})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-black/55" />

              <div className="relative p-6">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-sm text-white/70">{data.name}</div>
                    <h1 className="mt-1 text-4xl font-semibold tracking-tight text-white">
                      {data.company}
                    </h1>
                    <p className="mt-2 max-w-2xl text-white/75">
                      {data.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button
                        className="bg-[var(--crescendo-lime)] text-black hover:brightness-110 shadow-[0_0_22px_rgba(190,242,100,0.18)]"
                        onClick={() => openWrapper(activeUseCase?.id)}
                      >
                        Launch Demo
                      </Button>
                    </div>
                  </div>

                  <div className="hidden md:flex flex-col items-end gap-2">
                    <Badge className="bg-white/10 text-white border-white/10">
                      {data.slug}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div id="usecases" className="mt-8 scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">Use Cases</h2>
                  <p className="mt-1 text-sm text-white/70">
                    Select a use case — the runbook loads on the right.
                  </p>
                </div>

                {hasUseCases ? (
                  <div className="hidden sm:flex items-center gap-2 text-xs text-white/60">
                    Tip: pick the flow you’ll run →
                  </div>
                ) : null}
              </div>

              <div className="mt-5">
                <UseCasesList
                  useCases={data.useCases as unknown as UseCase[]}
                  onSelectUseCase={(u) => setActiveUseCase(u as UseCaseRunbook)}
                />
              </div>
            </div>
          </div>

          {/* Right rail = Runbook */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-base text-white">Runbook</CardTitle>
              <p className="mt-1 text-sm text-white/70">
                {activeUseCase?.title ?? "Pick a use case"}
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              {activeUseCase ? (
                <>
                  {loom ? (
                    <div className="rounded-xl border border-white/10 bg-black/30 overflow-hidden">
                      <div className="px-3 py-2 border-b border-white/10 bg-white/[0.04]">
                        <div className="text-xs text-white/70">
                          Walkthrough Video
                        </div>
                      </div>
                      <div className="aspect-video">
                        <iframe
                          className="h-full w-full"
                          src={toEmbedUrl(loom)}
                          title={activeUseCase.video?.title ?? "Walkthrough"}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  ) : null}

                  <div className="space-y-2">
                    <div className="text-xs text-white/60">Demo Prompts</div>

                    {prompts.length > 0 ? (
                      prompts.slice(0, 6).map((p, idx) => (
                        <div
                          key={`${p.step}-${idx}`}
                          className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                        >
                          <div className="text-xs font-semibold text-white">
                            {p.step || `Step ${idx + 1}`}
                          </div>
                          <div className="mt-1 text-sm text-white/75">
                            {p.prompt}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-white/70">
                        No prompts added yet for this use case.
                      </div>
                    )}
                  </div>

                  {aeNotes.length > 0 ? (
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <div className="text-xs text-white/60">AE Notes</div>
                      <ul className="mt-2 list-disc pl-5 text-sm text-white/75 space-y-1">
                        {aeNotes.slice(0, 4).map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <Button
                    className="w-full bg-[var(--crescendo-lime)] text-black hover:brightness-110 shadow-[0_0_22px_rgba(190,242,100,0.18)]"
                    onClick={() => openWrapper(activeUseCase.id)}
                  >
                    Run Demo Walkthrough
                  </Button>
                </>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white/70">
                  Select a use case to load the runbook here.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}<div className="rounded-xl border border-white/10 bg-white/5 p-3">
  <p className="text-xs text-white/60">Demo Status</p>

  <div className="mt-3 rounded-lg border border-white/10 bg-black/20 p-2">
    <div className="text-sm font-medium text-white">Wrapper Mode</div>
    <div className="text-xs text-white/70">
      Demo site + assistant run inside the wrapper.
    </div>
  </div>
</div>