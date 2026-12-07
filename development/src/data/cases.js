// Case studies. All figures come from AutoFlow Studio's published portfolio
// (autoflowstudio.net/portfolio). Clients other than Homemade are anonymised
// there, so they stay anonymised here. One source of truth for every number on the site.

export const cases = [
  {
    id: 'logistics',
    client: 'European logistics provider',
    sector: 'Logistics · Field sales',
    title: 'One real-time CRM for warehouse and field sales',
    summary:
      'Coordination ran through phone calls, spreadsheets and a shared inbox. We built a custom real-time CRM with automated hand-offs between warehouse and field teams and AI lead scoring.',
    built: ['Custom CRM', 'Workflow automation', 'AI lead scoring'],
    solution: 'custom-crm',
    metrics: [
      { value: '€80K+', label: 'Saved per year' },
      { value: '−90%', label: 'Manual coordination' },
      { value: '2.1×', label: 'Lead conversion' },
    ],
  },
  {
    id: 'homemade',
    client: 'Homemade',
    sector: 'Food delivery · Netherlands',
    title: 'Restaurant-grade food photos, generated in-house',
    summary:
      'Every home cook needed professional photos before going live, which meant photographers, scheduling and weeks of delay. We built a custom photo-enhancement tool that turns a phone snapshot into a listing-ready image.',
    built: ['Custom software', 'AI image pipeline'],
    solution: 'custom-software',
    metrics: [
      { value: '€45K+', label: 'Saved per year' },
      { value: '1,000+', label: 'Hours saved' },
      { value: '5×', label: 'Faster expansion' },
    ],
  },
  {
    id: 'leadgen',
    client: 'B2B consulting firm',
    sector: 'Professional services',
    title: 'A lead engine that researches while the team sleeps',
    summary:
      'Consultants spent their mornings finding and qualifying prospects by hand. We built a scraping and enrichment pipeline that delivers scored, verified leads straight into their CRM.',
    built: ['Lead generation engine', 'Data enrichment'],
    solution: 'lead-generation',
    metrics: [
      { value: '5–7×', label: 'Qualified leads' },
      { value: '90%+', label: 'Data accuracy' },
      { value: '−75%', label: 'Cost per lead' },
    ],
  },
  {
    id: 'outreach',
    client: 'B2B SaaS company',
    sector: 'Software',
    title: 'Personal outreach at ten times the volume',
    summary:
      'Personalised emails worked, but each one took a rep fifteen minutes. We built an outreach system that researches every prospect and drafts a message a human would write, then waits for approval.',
    built: ['Outreach automation', 'AI agents'],
    solution: 'lead-generation',
    metrics: [
      { value: '10×', label: 'Outreach volume' },
      { value: '−90%', label: 'Time per email' },
      { value: '5×', label: 'Pipeline' },
    ],
  },
  {
    id: 'support',
    client: 'Consumer brand',
    sector: 'E-commerce · Support',
    title: 'Support questions answered in seconds, not hours',
    summary:
      'A small team was buried in repetitive questions about orders, returns and opening hours. We built an AI support agent trained on their own knowledge base that hands real issues to a human.',
    built: ['AI chatbot', 'AI agents', 'Integrations'],
    solution: 'ai-agents',
    metrics: [
      { value: '−70%', label: 'Support workload' },
      { value: 'Instant', label: 'First response' },
      { value: '300+', label: 'Conversations a day' },
    ],
  },
];

export const caseById = Object.fromEntries(cases.map((c) => [c.id, c]));
