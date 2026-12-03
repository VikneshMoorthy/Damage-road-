import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, ListChecks, MapPin, Plus } from "lucide-react";

import heroRoad from "@/assets/hero-road.jpg";
import { ReportCard } from "@/components/report-card";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { useReports } from "@/lib/reports-store";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "Report potholes, damaged roads and flooding in under a minute, and see what your neighbours have reported.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoadWatch — Report road problems in your area" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "RoadWatch — Report road problems in your area" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  {
    icon: ListChecks,
    title: "Say what's wrong",
    text: "Pick pothole, damaged road or flooding and describe it in a sentence or two.",
  },
  {
    icon: Camera,
    title: "Add a photo and place",
    text: "Attach a picture and type the location, or let your phone fill it in.",
  },
  {
    icon: MapPin,
    title: "See it on the record",
    text: "Your report joins the public list, where everyone can follow its status.",
  },
];

function Index() {
  const { reports } = useReports();
  const recent = reports.slice(0, 3);
  const fixed = reports.filter((report) => report.status === "fixed").length;
  const inProgress = reports.filter((report) => report.status === "in-progress").length;

  return (
    <>
      <section className="on-ink bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-20">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 px-3 py-1 text-sm font-semibold text-signal">
              <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
              Community road reporting
            </p>
            <h1 className="mt-5 text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl">
              See a problem on your road?{" "}
              <span className="block text-signal">Put it on the map.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted sm:text-xl">
              RoadWatch makes it quick to report potholes, damaged roads and flooding. Snap a photo,
              add the location, and help get your street fixed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/report" className={cn(buttonVariants({ variant: "signal", size: "xl" }))}>
                <Plus aria-hidden="true" />
                Report a Problem
              </Link>
              <Link
                to="/reports"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-ink-foreground/40 px-6 text-base font-semibold text-ink-foreground transition-colors hover:bg-ink-soft"
              >
                See recent reports
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-ink-foreground/20 pt-6">
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-ink-muted">reports so far</dt>
                <dd className="font-display text-3xl font-bold">{reports.length}</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-ink-muted">being repaired</dt>
                <dd className="font-display text-3xl font-bold">{inProgress}</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-ink-muted">already fixed</dt>
                <dd className="font-display text-3xl font-bold">{fixed}</dd>
              </div>
            </dl>
          </div>
          <div className="relative animate-rise [animation-delay:120ms]">
            <img
              src={heroRoad}
              alt="A quiet city street at dusk with a yellow centre line running into the distance"
              fetchPriority="high"
              width={960}
              height={1200}
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift lg:aspect-[4/5]"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl bg-card p-3 text-card-foreground shadow-lift sm:inset-x-auto sm:left-5 sm:w-80">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold">Pothole</p>
                <p className="truncate text-sm text-muted-foreground">Orchard Close</p>
              </div>
              <StatusBadge status="fixed" className="shrink-0" />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <h2 id="how-heading" className="text-3xl font-bold sm:text-4xl">
          Three steps, about a minute
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-border bg-card p-5 shadow-card sm:p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-signal text-signal-foreground">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Step {index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="recent-heading" className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="recent-heading" className="text-3xl font-bold sm:text-4xl">
                Recently reported
              </h2>
              <p className="mt-2 text-lg text-muted-foreground">
                The latest problems spotted by people nearby.
              </p>
            </div>
            <Link
              to="/reports"
              className="inline-flex h-11 items-center gap-2 self-start rounded-md text-base font-semibold underline decoration-signal decoration-[3px] underline-offset-8 hover:decoration-foreground sm:self-auto"
            >
              View all reports
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((report) => (
              <li key={report.id} className="last:sm:max-lg:hidden">
                <ReportCard report={report} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
