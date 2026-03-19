/* ══════════════════════════════════════════════
   DATA LAYER
   Users + Task data
   
   TODO (Juan): Replace SAMPLE_TASKS with Airtable 
   API calls to the Revenue Command Center base.
   User auth should eventually hit a real backend.
   ══════════════════════════════════════════════ */

const USERS = {
  mario:   { pass: 'Mango#Reef7',  name: 'Mario',   email: 'mario@happenventures.com' },
  milos:   { pass: 'Cobalt!Pine3', name: 'Milos',   email: 'milos@happenventures.com' },
  danny:   { pass: 'Anchor$Wave9', name: 'Danny',   email: 'danny@happenventures.com' },
  ivan:    { pass: 'Prism@Bolt5',  name: 'Ivan',    email: 'ivan@happenventures.com' },
  jessica: { pass: 'Happen!CEO22', name: 'Jessica', email: 'jessica@happenventures.com' }
};

const SAMPLE_TASKS = [
  {
    id: 't1',
    type: 'email',
    priority: 'high',
    contact: 'Sarah Chen',
    company: 'Target Corporation',
    phone: '+16125551234',
    linkedin: 'https://linkedin.com/in/sarahchen',
    deal: 'https://app.hubspot.com/contacts/deal/12345',
    contactLink: 'https://app.hubspot.com/contacts/contact/67890',
    agent: 'Reply Router',
    reason: 'Inbound reply — prospect asked about pricing. Time-sensitive follow-up needed.',
    subject: 'Re: Waste Audit Proposal — Pricing Details',
    body: 'Hey Sarah —\n\nGreat question on pricing. For a chain your size, we typically see $2.50–3.50 per store/month depending on volume.\n\nWant to hop on a quick 15-min call this week to walk through the numbers?\n\nBest,\nHappen Ventures'
  },
  {
    id: 't2',
    type: 'email',
    priority: 'normal',
    contact: 'Mike Rodriguez',
    company: 'Home Depot',
    phone: '+14045559876',
    linkedin: 'https://linkedin.com/in/mikerodriguez',
    deal: 'https://app.hubspot.com/contacts/deal/12346',
    contactLink: 'https://app.hubspot.com/contacts/contact/67891',
    agent: 'Deal Mover',
    reason: 'Deal stalled in Discovery for 8 days. Auto-follow-up to re-engage.',
    subject: 'Following up — waste diversion pilot',
    body: 'Hey Mike —\n\nWanted to circle back on the waste diversion pilot we discussed. We just wrapped a similar project with another big-box retailer and the results were strong.\n\nAre you still the right person for this, or should I loop someone else in?\n\nBest,\nHappen Ventures'
  },
  {
    id: 't3',
    type: 'call',
    priority: 'high',
    contact: 'Lisa Park',
    company: 'Costco Wholesale',
    phone: '+14255557654',
    linkedin: 'https://linkedin.com/in/lisapark',
    deal: 'https://app.hubspot.com/contacts/deal/12347',
    contactLink: 'https://app.hubspot.com/contacts/contact/67892',
    agent: 'Sales Manager',
    reason: 'VP Sustainability responded to cold outreach. Flagged as Tier 1 callback.',
    subject: '',
    body: 'Call script: Reference her LinkedIn post about plastic reduction goals. Ask about current waste vendor contract renewal timeline. Pitch Benefit Box as a quick win.'
  },
  {
    id: 't4',
    type: 'email',
    priority: 'normal',
    contact: 'James Wilson',
    company: 'Sprouts Farmers Market',
    phone: '+14805553210',
    linkedin: 'https://linkedin.com/in/jameswilson',
    deal: 'https://app.hubspot.com/contacts/deal/12348',
    contactLink: 'https://app.hubspot.com/contacts/contact/67893',
    agent: 'Lead Generator',
    reason: 'New ICP match from Apollo enrichment. Auto-generated intro email.',
    subject: 'Reducing waste costs at Sprouts',
    body: 'Hey James —\n\nI saw Sprouts recently published sustainability targets for 2027. We help retailers like yours divert 90%+ of waste from landfill — and it actually saves money.\n\nWorth a 10-minute intro call?\n\nBest,\nHappen Ventures'
  },
  {
    id: 't5',
    type: 'fix',
    priority: 'normal',
    contact: 'David Kim',
    company: 'Burlington Stores',
    phone: '',
    linkedin: '',
    deal: 'https://app.hubspot.com/contacts/deal/12349',
    contactLink: 'https://app.hubspot.com/contacts/contact/67894',
    agent: 'Deal Mover',
    reason: 'Data hygiene — deal in Proposal stage with no decision maker contact attached.',
    subject: '',
    body: 'Action: Add the decision maker contact to this deal in HubSpot. Deal is in Proposal stage but has no VP+ contact associated.'
  },
  {
    id: 't6',
    type: 'email',
    priority: 'high',
    contact: 'Rachel Torres',
    company: 'Walmart',
    phone: '+14795558901',
    linkedin: 'https://linkedin.com/in/racheltorres',
    deal: 'https://app.hubspot.com/contacts/deal/12350',
    contactLink: 'https://app.hubspot.com/contacts/contact/67895',
    agent: 'Reply Router',
    reason: 'Prospect replied "Let\'s discuss next steps" — hot lead, immediate follow-up.',
    subject: 'Re: Next steps on R3 partnership',
    body: 'Hey Rachel —\n\nExcited to move this forward. I have availability Thursday at 2pm or Friday at 10am ET — either work for a 30-min call to finalize scope?\n\nI\'ll bring our standard service agreement so we can review together.\n\nBest,\nHappen Ventures'
  },
  {
    id: 't7',
    type: 'call',
    priority: 'normal',
    contact: 'Tom Bradley',
    company: 'Dollar General',
    phone: '+16155554567',
    linkedin: 'https://linkedin.com/in/tombradley',
    deal: 'https://app.hubspot.com/contacts/deal/12351',
    contactLink: 'https://app.hubspot.com/contacts/contact/67896',
    agent: 'Lead Generator',
    reason: 'New hire in VP Sustainability role (< 90 days). Prime outreach window.',
    subject: '',
    body: 'Call script: Congratulate on new role. Ask about first 90-day priorities for waste management. Position Happen Ventures as an easy early win.'
  },
  {
    id: 't8',
    type: 'email',
    priority: 'normal',
    contact: 'Amanda Foster',
    company: 'Kroger',
    phone: '+15135552345',
    linkedin: 'https://linkedin.com/in/amandafoster',
    deal: 'https://app.hubspot.com/contacts/deal/12352',
    contactLink: 'https://app.hubspot.com/contacts/contact/67897',
    agent: 'Deal Mover',
    reason: 'Scheduled demo was a no-show. Auto-generated reschedule email.',
    subject: 'Missed you today — want to reschedule?',
    body: 'Hey Amanda —\n\nLooked like our schedules didn\'t align today. No worries at all.\n\nWant to try again? I\'m flexible this week. Just pick a time that works.\n\nBest,\nHappen Ventures'
  }
];
