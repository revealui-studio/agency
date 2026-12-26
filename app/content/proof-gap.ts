/**
 * Proof-gap checklist lead magnet. Soft ask. not a quote form.
 * H1 and gate copy locked 2026-09-18.
 * PROOF = receipted action. The price line includes Care and the extra-domain line.
 */

import {
  CARE,
  CONSULTATION,
  CONSULTATION_DELIVERABLE,
  LAUNCH,
  PILOT,
  SETUP_ON_ONE_DOMAIN,
} from '../lib/engagements.ts';

/** Eyebrow above the proof-gap H1. 2027 rewrite. */
export const PROOF_GAP_EYEBROW = 'Free 24-point self-audit' as const;

export const PROOF_GAP_PATH = '/proof-gap' as const;

export const PROOF_GAP_PDF_HREF = '/proof-gap-checklist.pdf' as const;

export const PROOF_GAP_H1 = 'Can you prove what your agents did last week?' as const;

export const PROOF_GAP_DOCUMENT_TITLE = 'Proof-gap checklist | RevealUI Studio' as const;

export const PROOF_GAP_META_DESCRIPTION =
  'Can you prove what your agents did last week? Use this free 24-point checklist to audit workflow ownership, action records, and human approval gates.' as const;

export const PROOF_GAP_OFFER_NAME = 'Proof-gap checklist' as const;

export const PROOF_GAP_SUB =
  'Use this free checklist to review who owns your workflow, which actions leave verifiable records, and where human approval is required. Pick one gap to fix first.' as const;

/** Known-for identity. Subline only. Never this page's H1. */
export const PROOF_GAP_KNOWN_FOR =
  'RevealUI Studio builds self-hosted AI agent setups that technical founders and small teams operate on their own domain. Existing tools report in, and you keep your stack.' as const;

export const PROOF_GAP_PROOF_LINE =
  'An action record names who acted, what changed, and when. It helps you inspect what ran; it does not by itself prove the business outcome was correct.' as const;

export const PROOF_GAP_CTA = 'Ask about a checklist review' as const;

export const PROOF_GAP_BULLETS = [
  'Accounts and ownership: Whose domain, whose credentials, and whose infrastructure run the workflow.',
  'Critical path: Who owns booking, invoicing, and agent execution when something breaks.',
  'Receipted actions (PROOF): Whether supported actions leave concrete records you can inspect.',
  'Human approval gates: Whether money, outgoing messages, and deletes require human review before firing.',
  'Client and stakeholder updates: Whether status reports cite real action records instead of guesswork.',
  'Pricing and availability honesty: Whether public claims, documentation, and checkout terms match reality.',
] as const;

export const PROOF_GAP_THANKS_TITLE = 'Review request received' as const;

export const PROOF_GAP_THANKS_LEAD =
  'Your review request is in. We reply within 1 business day. If you have not heard back, email founder@revealui.com.' as const;

export const PROOF_GAP_THANKS_BODY =
  'Count the checks marked No or Partial, pick the single gap affecting your workflow most, and bring it to our reply.' as const;

export const PROOF_GAP_THANKS_CONSULT =
  'Want to walk through your score live? Book a Consultation at $300 per hour (1 to 8 hours).' as const;

export const PROOF_GAP_DOWNLOAD_LABEL = 'Download the PDF' as const;

export const PROOF_GAP_LADDER =
  `${CONSULTATION.name} ${CONSULTATION.price}/hr (1 to 8 hours) | ${PILOT.name} ${PILOT.price} | ${LAUNCH.name} ${LAUNCH.price} | ${CARE.name} ${CARE.price}. ${SETUP_ON_ONE_DOMAIN}` as const;

export const PROOF_GAP_REQUEST_TOPIC = 'general' as const;

export const PROOF_GAP_REQUEST_MESSAGE =
  'I would like help reviewing the proof-gap checklist. Please contact me about the appropriate next step.' as const;

export const PROOF_GAP_HOW_TO = [
  'Walk through each section and mark every check Yes, Partial, or No.',
  'Count your No and Partial answers to spot where ownership or auditability is thin. This is a planning aid, not a validated risk assessment.',
  'Pick the single gap that carries the highest operational risk and close it first.',
] as const;

export interface ProofGapCheck {
  readonly id: string;
  readonly text: string;
}

export interface ProofGapSection {
  readonly title: string;
  readonly checks: readonly ProofGapCheck[];
  readonly redFlag: string;
}

export const PROOF_GAP_SECTIONS: readonly ProofGapSection[] = [
  {
    title: '1) Accounts and ownership',
    checks: [
      {
        id: '1.1',
        text: 'Agents run on your domain / infra (or a named client’s), not a black-box host you can’t export',
      },
      {
        id: '1.2',
        text: 'You can name who holds payments processor / DNS / source host / database keys for the path that matters',
      },
      {
        id: '1.3',
        text: 'You could leave a vendor and still keep the workflow (data + receipts), even if painful',
      },
      {
        id: '1.4',
        text: '“AI features” aren’t locked to one chat UI you’ll lose if the subscription ends',
      },
    ],
    redFlag: 'The work happened in agency tools, with no record on the client accounts.',
  },
  {
    title: '2) Workflow connections',
    checks: [
      {
        id: '2.1',
        text: 'Booking, invoices, and agent work aren’t three tabs with no shared truth',
      },
      {
        id: '2.2',
        text: 'You know which service or component operates the critical path',
      },
      {
        id: '2.3',
        text: 'Failures surface somewhere humans look. not only in a vendor dashboard',
      },
      {
        id: '2.4',
        text: 'You’re not one undocumented glue automation away from “nobody knows how leads get booked”',
      },
    ],
    redFlag: 'Glue automation owns the revenue path; agents are a side demo.',
  },
  {
    title: '3) Action records',
    checks: [
      {
        id: '3.1',
        text: 'When an agent acts, something durable is written (log / receipt / audit row). not only chat',
      },
      {
        id: '3.2',
        text: 'A non-engineer can open one link and see what ran',
      },
      {
        id: '3.3',
        text: 'Action records identify who acted, what they changed, and when.',
      },
      {
        id: '3.4',
        text: 'You can show a client “this action happened” without screen-sharing your IDE',
      },
      {
        id: '3.5',
        text: 'Failed / refused actions are visible too (fail closed > silent skip)',
      },
    ],
    redFlag: 'The only evidence of the action is the agent response.',
  },
  {
    title: '4) Human approvals',
    checks: [
      {
        id: '4.1',
        text: 'Money moves, sends, and deletes need a named human gate',
      },
      {
        id: '4.2',
        text: 'Outbound (email provider / team chat) isn’t auto-fired from a prompt without review',
      },
      {
        id: '4.3',
        text: 'Secrets aren’t pasted into chats as the normal path',
      },
      {
        id: '4.4',
        text: 'Plan rules for agents match plan rules for humans (no “agent-only god mode”)',
      },
    ],
    redFlag: 'Outgoing messages can be sent without the required human review.',
  },
  {
    title: '5) Client updates',
    checks: [
      {
        id: '5.1',
        text: 'Weekly update can cite receipts or links, not only narrative',
      },
      {
        id: '5.2',
        text: 'Agencies: you can disclose work without inventing activity',
      },
      {
        id: '5.3',
        text: 'Stakeholders understand which features and limits apply to each plan.',
      },
      {
        id: '5.4',
        text: 'System diagrams describe the software and connections that actually run.',
      },
    ],
    redFlag: 'Updates describe activity without links to action records.',
  },
  {
    title: '6) Pricing and availability',
    checks: [
      { id: '6.1', text: 'Public prices match checkout' },
      { id: '6.2', text: '“Coming soon” isn’t sold as live' },
      {
        id: '6.3',
        text: 'Public certification claims have supporting documentation.',
      },
      {
        id: '6.4',
        text: 'The product description explains who operates the software and holds the accounts.',
      },
    ],
    redFlag: 'Catalog and checkout tell different stories.',
  },
] as const;

export const PROOF_GAP_SCORE_BANDS = [
  {
    band: '0 to 3',
    meaning: 'Review the remaining gaps and inspect your action records on a regular schedule.',
  },
  {
    band: '4 to 8',
    meaning: 'Choose one ownership or action-record gap to close before adding new workflows.',
  },
  { band: '9+', meaning: 'Pause expansion and close your core control and approval gaps first.' },
] as const;

export const PROOF_GAP_CHECK_COUNT = PROOF_GAP_SECTIONS.reduce(
  (total, section) => total + section.checks.length,
  0,
);

export const PROOF_GAP_SCORE_PROMPT = `My score: ____ / ${PROOF_GAP_CHECK_COUNT} checks marked No or Partial.`;

export const PROOF_GAP_ONE_GAP_PROMPT = 'The one gap I will fix this week:' as const;

export const PROOF_GAP_NEXT_STEPS = [
  'Fix it yourself: Close that one gap inside your current stack and re-check Section 3 until you can inspect one real action record.',
  `Review it with the Studio: Book a Consultation at $300 per hour (1 to 8 hours on a video call). Bring your checklist and system. ${CONSULTATION_DELIVERABLE}`,
  'Prove one governed slice: Pilot ($3,997) sets up RevealUI on one domain with 1 Adapter, human approval gates, a runbook, and a local action log. 100% of the Pilot price credits toward Launch within 45 days.',
] as const;

export const PROOF_GAP_REFUSALS = [
  'This checklist is a planning aid, not a certification or validated risk score.',
  'An action record shows what ran; it does not establish that a business outcome was correct.',
  'Your selected services, software licenses, and maintenance responsibilities still apply.',
] as const;
