import { AI_AGENT_SETUP_EYEBROW_CLASS, AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';

/**
 * Three home sections that follow the hero. 2027 rewrite, 2026-12-26.
 * The offers block that follows is ServiceTeasers (id="offers").
 * No agency-capacity or overflow offer belongs here.
 */
export const HOME_SECTIONS = [
  {
    id: 'start-with-one-job',
    heading: 'Start with one job that actually matters.',
    body: 'Answer new inquiries, book appointments, or follow up on open quotes. Most teams stall when they try to automate ten workflows at once without clear permissions. We pick one concrete job, define where a human approves sends or payments, and build it directly inside your existing accounts.',
  },
  {
    id: 'take-it-to-production',
    heading: 'Built a prototype yourself? We take it to production.',
    body: 'An agent that works in a local demo is only half the work. Production requires scoped credentials, clean error handling, approval boundaries, and a clear record of what ran yesterday. We connect your agent to your real systems, close the edge cases, and write the runbook so your team owns it cleanly.',
  },
  {
    id: 'you-own-it',
    heading: 'You own the domain, the accounts, and the action log.',
    body: 'Nothing is trapped inside a shared agency platform or a rented chatbot wrapper. Your runtime lives on your domain and your infrastructure. A person approves anything that sends money or messages, and you can inspect what your agent did at any time. When the engagement ends, you keep the code, the runbook, and the keys.',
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
