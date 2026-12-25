/**
 * Browser half of lead routing: ask GSR's system which sales manager gets this visitor, and build the
 * Telegram link that carries the one-off code. Owner, 2026-09-26; the contract is GSR's own
 * integration spec, summarised in README → «Mijozlarni menejerlarga taqsimlash». Its rules, which
 * every line below keeps:
 *
 *   - one call per final click, from the visitor's browser only (the server keys its limits and its
 *     CORS check on the browser's own request), never on page load, a step, or hover;
 *   - a plain fetch: no headers, no credentials, no body, no no-cors, or the CORS preflight fails;
 *   - 1.5 s, then give up, via AbortController + setTimeout (AbortSignal.timeout is missing on older
 *     iOS and in-app browsers);
 *   - ONE rule for the answer: a string of [A-Za-z0-9_] is a manager; anything else — null, 404,
 *     CORS or network error, timeout, not JSON — means the site's own list, silently, no retry;
 *   - the code is GSR- + 10 characters of a 32-letter alphabet from crypto.getRandomValues, minted
 *     once per click, the SAME string in lead= and in the message, reused (sessionStorage, 60 min)
 *     only for the same team;
 *   - the message: "Kod: GSR-…" on the first line, one summary line under it (ending with the link the
 *     visitor came by, when it is known — `leadSource`), nothing that could read as a second code.
 *
 * Until GSR deploys the endpoint every call ends in the fallback. That is expected, and there is
 * deliberately no switch and no memory of failures: routing starts the moment the endpoint answers.
 *
 * A DIRECT team (`AssignConfig.direct`, from site.ts `leadDirect`) is the one exception: its requests ask GSR's
 * system nothing and open the team's own account at once. Owner, 2026-11-18: every purchasing request — the
 * buying team — goes to @sarvar_715ag. The message is the same as everywhere: the code line and the summary.
 */

export type LeadTeam = 'cargo' | 'buying' | 'general';

export interface AssignConfig {
  endpoint: string;
  /** The company account: the answer when a fallback list is empty. */
  company: string;
  /** The site's own per-team lists, used when GSR's system gives no manager — and always for a direct team. */
  fallback: Partial<Record<LeadTeam, readonly string[]>>;
  /** Teams that never ask GSR's system: their requests open their own list's account directly (owner, 2026-11-18: buying). */
  direct?: readonly LeadTeam[];
}

export interface LeadRequest {
  team: LeadTeam;
  /** GSR's `tag`: lowercase ASCII slug. Dropped here if it is not one. */
  topic?: string;
  /**
   * uz | ru | en | zh (zh-CN also accepted by GSR) — lib/leads.ts → assignLang. Anything else is left
   * out, and the Persian pages send none: GSR does not take fa, and no other language stands in for it.
   */
  lang?: string;
  /** The one line the manager reads on the lead, in the visitor's language. */
  summary: string;
  /** "Kod", "Код", "Code" (zh and fa keep the ASCII "Code") — the word in front of the code. */
  codeWord: string;
}

export interface LeadResult {
  username: string;
  text: string;
  url: string;
  code: string;
  /** true when GSR's system chose the manager, false when the site's own list did. */
  assigned: boolean;
  /** true when the team is a direct one (AssignConfig.direct): GSR's system was not asked. */
  direct: boolean;
}

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 characters: no I, O, 0, 1; 256 % 32 = 0, so no bias
const CODE_RE = /^GSR-[A-HJ-NP-Z2-9]{10}$/;
const USER_RE = /^[A-Za-z0-9_]+$/;
const TOPIC_RE = /^[a-z0-9][a-z0-9_-]{0,39}$/;
const LANGS = ['uz', 'ru', 'en', 'zh', 'zh-CN'];
const TIMEOUT_MS = 1500;
const REUSE_MS = 60 * 60 * 1000;
const STORE_KEY = 'gsr_code';
/** GSR shows the summary on the lead and asks for the whole message to stay near 300 characters. */
const SUMMARY_MAX = 280;

export function mintCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return 'GSR-' + Array.from(bytes, (b) => ALPHABET[b % 32]).join('');
}

/** The same visitor pressing again within the hour for the same team keeps their code; anything else gets a new one. */
export function codeFor(team: LeadTeam): string {
  try {
    const s = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
    if (s && s.team === team && typeof s.code === 'string' && CODE_RE.test(s.code) && Date.now() - s.at < REUSE_MS) return s.code;
  } catch { /* storage refused or garbled: mint */ }
  const code = mintCode();
  try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ code, team, at: Date.now() })); } catch { /* not remembered */ }
  return code;
}

export async function askManager(endpoint: string, q: { team: LeadTeam; code: string; topic?: string; lang?: string }): Promise<string | null> {
  const qs = new URLSearchParams({ team: q.team, lead: q.code, page: location.pathname });
  if (q.topic && TOPIC_RE.test(q.topic)) qs.set('tag', q.topic);
  if (q.lang && LANGS.includes(q.lang)) qs.set('lang', q.lang);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${endpoint}?${qs}`, { signal: ctrl.signal });
    const body = await res.json();
    const u = body && body.username;
    return typeof u === 'string' && USER_RE.test(u) ? u : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function fallbackUsername(cfg: AssignConfig, team: LeadTeam): string {
  const list = (cfg.fallback[team] || []).filter((u) => USER_RE.test(u));
  if (!list.length) return cfg.company;
  return list[crypto.getRandomValues(new Uint32Array(1))[0] % list.length];
}

/**
 * Bidi controls (LRM, RLM, ALM, embeddings, overrides, isolates). Telegram lays the message out by
 * itself and GSR's system matches the coded first line, so none of them may travel in the text —
 * not even one that slipped into a translated string. ZWNJ (U+200C) is Persian spelling and stays.
 */
const BIDI_CONTROLS = /[؜‎‏‪-‮⁦-⁩]/g;

/**
 * One line, never a second code: newlines and runs of spaces collapse (GSR shows them as spaces
 * anyway), anything shaped like "GSR-…" typed by the visitor loses its hyphen, and the line is cut
 * at a word so the whole message stays near 300 characters. A Chinese line has no spaces, so it is
 * cut at the character; a cut never ends on a separator (" · ", fa " • ", Chinese and Persian commas).
 */
export function oneLine(summary: string): string {
  let s = summary.replace(BIDI_CONTROLS, '').replace(/\s+/g, ' ').trim().replace(/GSR-(?=[A-Za-z0-9])/gi, 'GSR ');
  if (s.length > SUMMARY_MAX) {
    const cut = s.slice(0, SUMMARY_MAX - 1);
    const space = cut.lastIndexOf(' ');
    s = `${(space > SUMMARY_MAX * 0.6 ? cut.slice(0, space) : cut).replace(/[\s·•,;:–—\-،؛，、；：]+$/, '')}…`;
  }
  return s;
}

/**
 * "Kod: GSR-XXXXXXXXXX" alone on the first line: a space before the code, a newline (or the end) after
 * it. The code word stays ASCII on zh and fa ("Code"), so the first line is plain left-to-right text
 * whatever language the summary under it is in.
 */
export function composeMessage(codeWord: string, code: string, summary: string, source = ''): string {
  const word = codeWord.replace(BIDI_CONTROLS, '').trim();
  const line = [oneLine(summary), source].filter(Boolean).join(' • ');
  return line ? `${word}: ${code}\n${line}` : `${word}: ${code}`;
}

/**
 * Which of GSR's own links brought the visitor: `?utm_source=instagram` on a link in the Instagram bio
 * or an ad puts "Instagram" at the end of the message, so the manager sees where the client came from.
 * Only the names below count, so nothing from the address bar reaches the message as typed. Kept for
 * the tab (sessionStorage), because the visitor may open a few pages before writing.
 */
const SOURCES: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', telegram: 'Telegram', google: 'Google', yandex: 'Yandex', olx: 'OLX' };
const SOURCE_KEY = 'gsr_source';
const knownSource = (v: string | null): string => (v && Object.hasOwn(SOURCES, v) ? v : '');

/** Called once per page load; a page opened without a known utm_source keeps the one already remembered. */
export function rememberSource(): void {
  const source = knownSource(new URLSearchParams(location.search).get('utm_source')?.toLowerCase() ?? null);
  if (!source) return;
  try { sessionStorage.setItem(SOURCE_KEY, source); } catch { /* not remembered */ }
}

export function leadSource(): string {
  try { return SOURCES[knownSource(sessionStorage.getItem(SOURCE_KEY))] ?? ''; } catch { return ''; }
}

export const telegramUrl = (username: string, text: string) => 'https://t.me/' + username + '?text=' + encodeURIComponent(text);

/** A direct team asks GSR's system nothing (site.ts `leadDirect`). */
export const isDirect = (cfg: AssignConfig, team: LeadTeam): boolean => !!cfg.direct?.includes(team);

export async function assign(cfg: AssignConfig, req: LeadRequest): Promise<LeadResult> {
  const code = codeFor(req.team);
  const direct = isDirect(cfg, req.team);
  const fromSystem = direct ? null : await askManager(cfg.endpoint, { team: req.team, code, topic: req.topic, lang: req.lang });
  const username = fromSystem || fallbackUsername(cfg, req.team);
  const text = composeMessage(req.codeWord, code, req.summary, leadSource());
  return { username, text, url: telegramUrl(username, text), code, assigned: !!fromSystem, direct };
}

/**
 * Open the connection to GSR's system as soon as a visitor heads for a chat button, so the one real
 * call does not also pay for DNS and TLS. A preconnect sends no request to the endpoint. crossorigin
 * because fetch() without credentials uses the anonymous connection pool.
 */
let warmed = false;
export function warm(endpoint: string): void {
  if (warmed) return;
  warmed = true;
  try {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = new URL(endpoint).origin;
    link.crossOrigin = 'anonymous';
    document.head.append(link);
  } catch { /* a hint, nothing more */ }
}
