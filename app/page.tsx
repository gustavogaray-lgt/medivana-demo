import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const verticals = [
  {
    slug: "healthcare",
    name: "Medivana",
    categoryLabel: "Healthcare",
    image: "/verticals/healthcare.jpg",
  },
  {
    slug: "finance",
    name: "Finwise",
    categoryLabel: "Financial Services",
    image: "/verticals/finance.jpg",
  },
  {
    slug: "retail",
    name: "Shoply",
    categoryLabel: "Retail & eCommerce",
    image: "/verticals/retail.jpg",
  },
  {
    slug: "insurance",
    name: "ClaimZen",
    categoryLabel: "Insurance",
    image: "/verticals/insurance.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr_340px] items-start">
          {/* LEFT SIDEBAR */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative h-8 w-32">
                  <Image
                    src="/crescendo-logo-white.png"
                    alt="Crescendo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                <p className="text-xs text-white/60">Demo Suites by Vertical</p>
              </div>
            </CardHeader>

            <CardContent className="space-y-1">
              {verticals.map((v) => (
                <Link
                  key={v.slug}
                  href={`/vertical/${v.slug}`}
                  className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition"
                >
                  <span>{v.name}</span>
                  <span className="text-white/30 group-hover:text-white/60">›</span>
                </Link>
              ))}

              <div className="pt-3">
                <div className="h-px w-full bg-white/10" />
                <Link
                  href="/"
                  className="mt-3 flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white transition"
                >
                  <span>Full Demo Library</span>
                  <span className="text-white/30">›</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* MAIN CONTENT */}
          <div>
            <div className="mb-8">
              <p className="text-sm text-white/60">Crescendo</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                Pre-Built Demo Suite
              </h1>
              <p className="mt-2 max-w-2xl text-white/70">
                Explore industry-specific demo environments built to accelerate discovery.
              </p>
            </div>

            {/* Grid of image-backed cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {verticals.map((v) => (
                <article key={v.slug} className="relative">
                  <div className="relative h-44 rounded-xl overflow-hidden border border-white/10 shadow-xl">
                    <Image
                      src={v.image}
                      alt={v.name}
                      fill
                      className="object-cover object-center"
                      priority
                    />

                    {/* subtle overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/55" />

                    <div className="absolute inset-0 p-5 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{v.name}</h3>
                        </div>

                        <span className="inline-flex items-center rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-white/80">
                          {v.categoryLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Link href={`/vertical/${v.slug}`}>
                          <Button className="bg-[var(--crescendo-lime)] text-black hover:brightness-110 transition">
                            Watch Demo
                          </Button>
                        </Link>

                        <Link href={`/vertical/${v.slug}#usecases`}>
                          <Button
                            variant="outline"
                            className="border-white/15 bg-white/5 text-white hover:bg-white/10"
                          >
                            Use Cases
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-base text-white">Welcome</CardTitle>
              <p className="mt-1 text-sm text-white/70">
                Use this hub to guide structured, vertical-specific demos.
              </p>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Demo overview"
                  allowFullScreen
                />
              </div>

              <Button className="w-full bg-[var(--crescendo-lime)] text-black hover:brightness-110">
                Watch Overview
              </Button>

              <Button
                variant="outline"
                className="w-full border-white/15 bg-transparent text-white hover:bg-white/10"
              >
                View All Verticals
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
