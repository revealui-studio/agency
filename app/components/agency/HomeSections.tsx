import { AI_AGENT_SETUP_EYEBROW_CLASS, AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import { ADAPTER_INCLUDED_ON_LAUNCH, CARE, CONSULTATION, LAUNCH, PILOT } from '@/lib/engagements';

/**
 * Four home sections that follow the hero. Locked wording, 2026-12-07.
 * No agency-capacity or overflow offer belongs here.
 */
export const HOME_SECTIONS = [
  {
    id: 'start-with-one-job',
    heading: 'Start with one job',
    body: 'Answer new inquiries, book appointments, follow up on quotes. We pick one, scope it in writing, and build it on your accounts.',
  },
  {
    id: 'take-it-to-production',
    heading: 'Built it yourself? We take it to production.',
    body: 'Your agent works on a good day. We connect it to your real systems, handle the edge cases, and write the runbook so someone owns it.',
  },
  {
    id: 'you-own-it',
    heading: 'You own it. Agent tool calls and tasks leave receipts you can check.',
    body: 'It runs on your domain and your accounts. A person approves anything that sends money or messages, and you can read what the agent did yesterday.',
  },
  {
    id: 'offers',
    heading: `${CONSULTATION.name}, ${PILOT.name}, ${LAUNCH.name}`,
    body: `A paid ${CONSULTATION.name} on a video call (${CONSULTATION.price}/hr) to scope it. A ${PILOT.name} (${PILOT.price}) on one domain with one Adapter. ${LAUNCH.name} (${LAUNCH.price}) with up to ${ADAPTER_INCLUDED_ON_LAUNCH} Adapters. ${CARE.name} (${CARE.price}) adds monitoring and incident help.`,
  },
] as const;

export function HomeSections() {
  return (
    <>
      {HOME_SECTIONS.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`${index % 2 === 0 ? 'bg-background' : 'bg-muted'} py-16 sm:py-20`}
        >
          <div className="mx-auto max-w-3xl px-6">
            {index === 0 ? (
              <p className={`${AI_AGENT_SETUP_EYEBROW_CLASS} mb-3`}>{AI_AGENT_SETUP_LABEL}</p>
            ) : null}
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {section.heading}
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">{section.body}</p>
          </div>
        </section>
      ))}
    </>
  );
}
