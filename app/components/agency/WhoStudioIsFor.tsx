export const STUDIO_FOR_TITLE =
  'Built for teams that want control, not another rented platform.' as const;

export const STUDIO_FOR_GOOD_FIT_LABEL = 'Good fit' as const;
export const STUDIO_FOR_NOT_FIT_LABEL = 'Not a fit' as const;

export const STUDIO_FOR_GOOD_FIT = [
  'Founders and technical operators who want one high-value workflow running reliably on their own domain.',
  'Small businesses and service operators tired of stitching five SaaS tools together without knowing what ran.',
  'Teams that already built a working prototype and need clean production boundaries, a runbook, and an action log.',
] as const;

export const STUDIO_FOR_NOT_FIT = [
  'Buyers looking for an unmonitored, fully autonomous agent swarm with zero human review.',
  'Teams shopping for a traditional open-ended agency retainer or multi-month custom platform build.',
  'Anyone who wants a hosted vendor to hold their keys, data, and customer accounts.',
] as const;

export function WhoStudioIsFor() {
  return (
    <section id="who" className="border-t border-border bg-muted py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {STUDIO_FOR_TITLE}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{STUDIO_FOR_GOOD_FIT_LABEL}</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5">
              {STUDIO_FOR_GOOD_FIT.map((line) => (
                <li key={line} className="text-base leading-7 text-muted-foreground">
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{STUDIO_FOR_NOT_FIT_LABEL}</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5">
              {STUDIO_FOR_NOT_FIT.map((line) => (
                <li key={line} className="text-base leading-7 text-muted-foreground">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
