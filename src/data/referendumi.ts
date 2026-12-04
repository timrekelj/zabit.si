import data from './referendumi.json';

export type Arg = { arg: string; by: string; src: string };
export type Org = { name: string; stance: string; src?: string; note?: string };
export type Result = {
  turnout: number; yes: number; no: number;
  votes_yes?: number; votes_no?: number; eligible?: number; voted?: number; invalid?: number;
  quorum_met: boolean | null; quorum_note?: string; outcome: string; status?: string; src?: string;
};
export type Ref = {
  slug: string; date: string; type: string; title: string; full_title?: string; summary?: string;
  question: string; question_src?: string; initiator: string;
  what: string[]; if_yes: string; if_no: string; for: Arg[]; against: Arg[];
  parties: { party: string; stance: string; src?: string; note?: string }[];
  organisations?: { name: string; stance: string; src?: string; note?: string }[];
  orgs?: { org: string; stance: string; src?: string; note?: string }[];
  timeline?: string[]; official_act?: string; voting?: { point: string; src: string }[];
  result: Result | null;
  unverified?: string[];
  aftermath?: string; after_note?: string; after_note_src?: string[]; sources: string[];
};
export type Archived = { date: string; topic: string; outcome: string; turnout: number | null; src: string };

export const latest = data.latest as Ref[];
export const upcoming = (data.upcoming ?? []) as Ref[];
export const archive = (data.archive ?? []) as Archived[];
export const all = [...upcoming, ...latest];
export const notes = (data.notes ?? []) as string[];
export const researchedAt = data.researched_at as string;
export const isUnofficial = (r: Ref) => !!r.result?.status?.startsWith('neuradni');

export const typeLabel = (r: Ref) => (r.type === 'posvetovalni' ? 'Posvetovalni referendum' : 'Zakonodajni referendum');

// The two JSON shapes (`organisations` with `name`, `orgs` with `org`) are read as one list.
export const orgsOf = (r: Ref): Org[] => [
  ...(r.organisations ?? []),
  ...(r.orgs ?? []).map((o) => ({ name: o.org, stance: o.stance, src: o.src, note: o.note })),
];

// A stance string may carry a comment after the first word ("ZA zakon (pobudnik)").
export const stanceClass = (s: string) =>
  /^ZA\b/.test(s) ? 'za' : /^PROTI\b/.test(s) ? 'proti' : 'none';
export const stanceWord = (s: string) =>
  /^ZA\b/.test(s) ? 'ZA' : /^PROTI\b/.test(s) ? 'PROTI' : 'Brez stališča';
export const stanceRest = (s: string) => s.replace(/^(ZA|PROTI)\b\s*/, '').replace(/^zakonu?\s*/, '').replace(/^\((.*)\)$/, '$1').trim();

export const pct = (n: number) => n.toLocaleString('sl-SI', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + ' %';
export const num = (n: number) => n.toLocaleString('sl-SI', { useGrouping: 'always' } as Intl.NumberFormatOptions);
export const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return 'vir'; } };
