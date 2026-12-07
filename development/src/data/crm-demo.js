// Sample data for the CRM product mock. Fictional companies and people.

export const team = {
  LJ: { name: 'Lotte Jansen', hue: 268 },
  DB: { name: 'Daan Bakker', hue: 200 },
  SV: { name: 'Sanne de Vries', hue: 150 },
};

export const stages = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won'];

export const deals = [
  { id: 'd1', name: 'Office refit, 2 floors', company: 'Koffie Lab', value: 18400, stage: 'Proposal', owner: 'LJ', due: 'Fri', hot: true },
  { id: 'd2', name: 'Annual maintenance', company: 'Smit Fysio', value: 4200, stage: 'Qualified', owner: 'DB', due: 'Mon' },
  { id: 'd3', name: 'Showroom lighting', company: 'Studio Noord', value: 9600, stage: 'Negotiation', owner: 'SV', due: 'Today', hot: true },
  { id: 'd4', name: 'Warehouse shelving', company: 'Bakker Logistics', value: 26800, stage: 'Lead', owner: 'DB', due: '12 Dec' },
  { id: 'd5', name: 'Reception redesign', company: 'Mulder Bouw', value: 7300, stage: 'Lead', owner: 'LJ', due: '15 Dec' },
  { id: 'd6', name: 'Kitchen fit-out', company: 'Bos Catering', value: 12900, stage: 'Won', owner: 'SV', due: 'Done' },
  { id: 'd7', name: 'Meeting pods ×4', company: 'Visser Installaties', value: 15200, stage: 'Qualified', owner: 'LJ', due: 'Wed' },
  { id: 'd8', name: 'Acoustic panels', company: 'De Haan Advocaten', value: 5400, stage: 'Proposal', owner: 'SV', due: 'Thu' },
  { id: 'd9', name: 'Retail fixtures', company: 'Linde Mode', value: 21700, stage: 'Won', owner: 'DB', due: 'Done' },
];

export const contacts = [
  { name: 'Sanne Peters', company: 'Koffie Lab', email: 'sanne@koffielab.nl', status: 'Customer', last: '2h ago', owner: 'LJ', value: 18400 },
  { name: 'Ruben Smit', company: 'Smit Fysio', email: 'ruben@smitfysio.nl', status: 'Lead', last: 'Yesterday', owner: 'DB', value: 4200 },
  { name: 'Mila Visser', company: 'Visser Installaties', email: 'mila@visser-inst.nl', status: 'Lead', last: '3 days ago', owner: 'LJ', value: 15200 },
  { name: 'Noah Mulder', company: 'Mulder Bouw', email: 'noah@mulderbouw.nl', status: 'Lead', last: 'Today', owner: 'LJ', value: 7300 },
  { name: 'Emma Bos', company: 'Bos Catering', email: 'emma@boscatering.nl', status: 'Customer', last: 'Last week', owner: 'SV', value: 12900 },
  { name: 'Julia de Haan', company: 'De Haan Advocaten', email: 'j.dehaan@dhadvocaten.nl', status: 'Customer', last: '4h ago', owner: 'SV', value: 5400 },
  { name: 'Thijs Bakker', company: 'Bakker Logistics', email: 'thijs@bakkerlogistics.nl', status: 'Lead', last: '5 days ago', owner: 'DB', value: 26800 },
  { name: 'Fleur Linde', company: 'Linde Mode', email: 'fleur@lindemode.nl', status: 'Customer', last: 'Yesterday', owner: 'DB', value: 21700 },
];

export const tasks = [
  { title: 'Send revised quote to Koffie Lab', due: 'Today', who: 'LJ', done: false, tag: 'Deal' },
  { title: 'Call Mila about meeting pods', due: 'Today', who: 'LJ', done: false, tag: 'Follow-up' },
  { title: 'Confirm install date with Bos Catering', due: 'Today', who: 'SV', done: true, tag: 'Project' },
  { title: 'Site visit, Studio Noord showroom', due: 'Tomorrow', who: 'SV', done: false, tag: 'Meeting' },
  { title: 'Chase signed contract, Linde Mode', due: 'Tomorrow', who: 'DB', done: true, tag: 'Deal' },
  { title: 'Prepare shelving options for Bakker', due: 'Thu', who: 'DB', done: false, tag: 'Deal' },
  { title: 'Quarterly check-in, Smit Fysio', due: 'Fri', who: 'DB', done: false, tag: 'Follow-up' },
];

export const activity = [
  { who: 'SV', text: 'moved <b>Showroom lighting</b> to Negotiation', when: '12m' },
  { who: 'LJ', text: 'logged a call with <b>Sanne Peters</b>', when: '48m' },
  { who: 'DB', text: 'won <b>Retail fixtures</b> · €21,700', when: '2h' },
  { who: 'LJ', text: 'added <b>Noah Mulder</b> from web form', when: '3h' },
];

// Weekly revenue (k€), last 12 weeks
export const revenue = [14, 18, 16, 22, 19, 26, 24, 31, 28, 34, 30, 42];

export const eur = (n) => '€' + n.toLocaleString('en-US').replace(/,/g, ',');
