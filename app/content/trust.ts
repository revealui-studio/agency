/**
 * Benefits and compliance FAQ source of truth.
 * Keep current status and future plans distinct from delivered benefits.
 * Subprocessors and hosting are categories, not vendor names.
 */

export const TRUST_TITLE = 'Plain answers on security, control, and compliance.' as const;

export const TRUST_SHORT = [
  'Your runtime, your domain, your accounts. RevealUI Studio does not hold your customer data on a shared multi-tenant platform.',
  'Every engagement has a defined scope: Consultation includes scoped follow-up emails and an Action Asset Bundle, all within booked hours. Pilot delivers RevealUI on one domain with 1 Adapter, a runbook, and a local action log. Launch delivers up to 4 Adapters and includes Owner Edition for your domain.',
  'Inspect the public source code and documentation before making any commitment.',
] as const;

export const TRUST_FAQ = [
  {
    q: 'Does RevealUI Studio have a SOC 2 report or ISO 27001 certification?',
    a: 'RevealUI Studio does not currently have an independent SOC 2 report or ISO 27001 certification. Underlying infrastructure providers publish their own SOC 2 Type II attestations for their platforms, including database, hosting, payments processing, and error telemetry providers. Those reports cover the underlying providers, not RevealUI Studio.',
  },
  {
    q: 'What is your SOC 2 roadmap?',
    a: 'We are developing the controls and evidence needed for an independent assessment of the Studio systems we operate. An independent assessment is not currently scheduled. We will publish updates as milestones are completed and share a Studio SOC 2 report once one exists; a roadmap is not an attestation.',
  },
  {
    q: 'Can you share compliance documentation?',
    a: 'We can share underlying provider attestations under NDA and walk through our current operational controls during a Consultation. A Studio SOC 2 report will be shared when it exists.',
  },
] as const;
