import type { SpikeStep, Project } from './types';

export const spikeSteps: SpikeStep[] = [
  {
    id: '01',
    title: 'Build context',
    summary: 'Add project material, choose what is included, and chat against the current working context.',
  },
  {
    id: '02',
    title: 'Review evidence',
    summary: 'Review claims, inspect evidence, search the web, and attach live sources when needed.',
  },
  {
    id: '03',
    title: 'Create draft',
    summary: 'Turn the current chat and accepted context into a traceable draft artifact.',
  },
];

export const mockProject: Project = {
  id: 'project-01',
  title: 'Tender Response Prototype',
  status: 'step 01 ready',
  summary:
    'Fixture project for validating a card-first context model before claim functions and artifact generation are layered in.',
  items: [
    {
      id: 'item-01',
      title: 'Customer brief v1',
      type: 'file',
      priority: 'high',
      provenance: 'uploaded file',
      included: true,
      description: 'Primary scope and delivery constraints for the response draft.',
    },
    {
      id: 'item-02',
      title: 'Workshop notes',
      type: 'clipboard',
      priority: 'normal',
      provenance: 'clipboard text',
      included: true,
      description: 'Captured decisions, unresolved questions, and stakeholder tensions from the kickoff.',
    },
    {
      id: 'item-03',
      title: 'Pricing constraints memo',
      type: 'file',
      priority: 'high',
      provenance: 'uploaded file',
      included: true,
      description: 'Budget limits and margin guardrails that may conflict with requested delivery scope.',
    },
  ],
};

export const mockLinkedProjects: Project[] = [
  {
    id: 'project-02',
    title: 'Product Strategy Notes',
    status: 'reference',
    summary: 'Shared market direction, positioning assumptions, and feature themes that can inform other projects.',
    items: [
      {
        id: 'linked-item-01',
        title: 'Q3 positioning brief',
        type: 'file',
        priority: 'high',
        provenance: 'linked project source',
        included: true,
        description: 'Current positioning themes, target segments, and differentiation notes for the upcoming quarter.',
        content: 'Position the product around controlled automation, project transparency, and reviewable AI-assisted delivery. Stress explicit human approval for cross-project knowledge use.',
      },
      {
        id: 'linked-item-02',
        title: 'Go-to-market workshop summary',
        type: 'clipboard',
        priority: 'normal',
        provenance: 'linked project source',
        included: true,
        description: 'Summary of objections, decision criteria, and rollout sequencing discussed by the GTM team.',
        content: 'The GTM team expects strong messaging on auditability, visible scope control, and a main-chat-first interaction model. Early buyers care about reducing context confusion more than adding advanced automation.',
      },
    ],
  },
  {
    id: 'project-03',
    title: 'Policy Reference Pack',
    status: 'reference',
    summary: 'Operational policy snippets and delivery guardrails reusable across proposal and drafting work.',
    items: [
      {
        id: 'linked-item-03',
        title: 'Delivery governance baseline',
        type: 'file',
        priority: 'high',
        provenance: 'linked project source',
        included: true,
        description: 'Baseline governance rules for traceability, review checkpoints, and scope control.',
        content: 'Every generated artifact must retain a visible basis trail to accepted findings and active source material. Cross-project context must be attached explicitly and remain reversible.',
      },
      {
        id: 'linked-item-04',
        title: 'AI review checklist',
        type: 'clipboard',
        priority: 'normal',
        provenance: 'linked project source',
        included: true,
        description: 'Short checklist used before sharing AI-generated drafts externally.',
        content: 'Verify scope, confirm unresolved assumptions, preserve source traceability, and state when external live information influenced the final draft.',
      },
    ],
  },
];