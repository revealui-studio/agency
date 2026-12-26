import { LinkButton } from '@revealui/presentation';
import { CONSULTATION, LAUNCH, PILOT } from '@/lib/engagements';
import { LEAD_PRODUCT } from '@/lib/fleet';
import { PRODUCT_SITE_URL } from '@/lib/site';

export const BUILT_ON_HEADING = 'Built on RevealUI, open to inspect before you buy.' as const;

export function RevealFleet() {
  return (
    <section className="border-t border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {BUILT_ON_HEADING}
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          Every Studio setup runs on {LEAD_PRODUCT}, a self-hosted AI agent runtime that brings
          people, content, offers, payments, and agents onto one domain you control. You can inspect
          the public source code and documentation before choosing a license or booking the Studio.
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          RevealUI Studio handles scoped implementation through {CONSULTATION.name}, {PILOT.name},
          and {LAUNCH.name}. Software licenses, including RevealUI Owner Edition ($1,900 one-time,
          then $380/yr for up to 15 sites on your own domain), live on revealui.com.
        </p>
        <div className="mt-10">
          <LinkButton href={PRODUCT_SITE_URL} external>
            Explore {LEAD_PRODUCT} on revealui.com
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
