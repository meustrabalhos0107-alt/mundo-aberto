{
/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today = () => fmt(new Date());
const addDays = n => { const d = new Date(); d.setDate(d.getDate()+n); return fmt(d); };
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.random()*(i+1)|0; [a[i],a[j]] = [a[j],a[i]]; } return a; };
const pick = a => a[Math.random()*a.length|0];
const strip = h => h.replace(/<[^>]+>/g,'');

const ICON = {
  home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',
  map:'<path d="M5 19c3 0 3-6 7-6s4-6 7-6"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="7" r="2"/>',
  cards:'<rect x="4" y="6" width="13" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/>',
  spark:'<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  medal:'<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  sound:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>',
  slow:'<path d="M4 16h13a3 3 0 0 0 3-3V11M6 16a5 5 0 0 1 10 0"/><circle cx="20" cy="9" r="1.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  ear:'<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5 2"/><path d="M10 10a2 2 0 0 1 4 0"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  coin:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3 3 7 3s7-1.3 7-3v-6"/>',
  pie:'<path d="M12 3v9h9"/><circle cx="12" cy="12" r="9"/>',
  bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  down:'<path d="M12 4v12M6 10l6 6 6-6M5 20h14"/>'
};
const ico = (n, cls='') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- dados salvos ---------- */
const KEY = 'inglesfacil.v1';
let db = null;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!db || !Array.isArray(db.profiles)) db = { profiles: [], current: null };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Não foi possível salvar neste navegador.'); } };
const P = () => db.profiles.find(p => p.id === db.current);
const AVATARS = ['🦊','🐼','🦁','🐸','🐙','🦉','🐯','🐨','🚀','🌻','🐬','🦄'];
const newProfile = (name, mode, avatar) => ({
  id: 'p'+Date.now().toString(36), name, mode, avatar, course: 'en', voice: 'en-US', rate: mode === 'kid' ? .8 : .9,
  goal: mode === 'kid' ? 30 : 50, xp: 0, streak: 0, lastDay: null, done: {}, cards: {}, days: {}, stamps: {}, daily: {}, tests: []
});

/* ---------- cursos ---------- */
const COURSES = {
  en: { t: 'Inglês', n: 'inglês', logo: 'En', cc: '#2350C8', hi: 'Hello! Nice to meet you.', free: 'How are you today?' },
  es: { t: 'Espanhol', n: 'espanhol', logo: 'Es', cc: '#D23A2C', hi: '¡Hola! Mucho gusto.', free: '¿Cómo estás hoy?' },
  it: { t: 'Italiano', n: 'italiano', logo: 'It', cc: '#11845A', hi: 'Ciao! Piacere di conoscerti.', free: 'Come stai oggi?' },
  ko: { t: 'Coreano', n: 'coreano', logo: '한', cc: '#7A3FD1', hi: '안녕하세요! 만나서 반갑습니다.', free: '안녕하세요' },
  fin: { t: 'Finanças', n: 'finanças', logo: 'R$', cc: '#C98A0B', hi: 'Olá! Vamos cuidar bem do seu dinheiro.' }
};
const ALL = {};
MODULES.forEach(m => { m.course = m.course || 'en'; m.lessons.forEach((l, i) => { l.m = m; l.i = i; ALL[l.id] = l; }); });
/* Expert usa tinta escura: no tema escuro ela sumiria, então clareamos. */
const modColor = m => m.color === '#17192B' ? 'light-dark(#14204A,#C9D2F5)' : m.color;

/* ---------- arte do bilhete: guilhoché (como em passaportes e cédulas) e código de barras ---------- */
const ART = {};
function guilloche(seed = 7) {
  if (ART[seed]) return ART[seed];
  let paths = '';
  for (let j = 0; j < 16; j++) {
    const R = 46 + j * 8.5, a = 5 + (j % 4) * 1.6, n = seed + (j % 3) * 2, ph = j * .37;
    let d = '';
    for (let s = 0; s <= 360; s++) {
      const t = s / 360 * Math.PI * 2, r = R + a * Math.sin(n * t + ph) + a * .5 * Math.cos((n + 5) * t);
      d += (s ? 'L' : 'M') + (200 + r * Math.cos(t)).toFixed(1) + ' ' + (200 + r * Math.sin(t)).toFixed(1);
    }
    paths += `<path d="${d}Z" stroke-width="${j % 4 === 0 ? 1.1 : .6}" opacity="${(.35 + (j % 5) * .13).toFixed(2)}"/>`;
  }
  return ART[seed] = `<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">${paths}</svg>`;
}
function barcode(str) {
  let h = 2166136261, x = 4, bars = '';
  const next = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) % 4 + 1; };
  for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  while (x < 156) { const w = next(); bars += `<rect x="${x}" y="0" width="${w}" height="40"/>`; x += w + next(); }
  return `<svg class="barcode" viewBox="0 0 160 40" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">${bars}</svg>`;
}
const isEn = () => (P()?.course || 'en') === 'en';
const isLang = () => (P()?.course || 'en') !== 'fin';
const isKo = () => P()?.course === 'ko';
const CN = () => COURSES[P()?.course || 'en'];
const kid = () => P()?.mode === 'kid';
const modsOf = c => { const p = P(), ms = MODULES.filter(m => m.course === c); const first = ms.find(m => !m.kid); return ms.filter(m => p.mode === 'kid' ? (m.kid || m === first) : !m.kid); };
const mods = () => modsOf(P().course);
const lessons = () => mods().flatMap(m => m.lessons);
const nextLesson = () => { const p = P(); return lessons().find(l => !p.done[l.id]) || lessons()[0]; };
const lang = () => ({ en: P()?.voice || 'en-US', es: P()?.esv || 'es-ES', it: 'it-IT', ko: 'ko-KR' })[P()?.course] || 'pt-BR';

/* ---------- XP, sequência, revisão espaçada ---------- */
function addXP(n) {
  const p = P(), t = today();
  if (p.lastDay !== t) { p.streak = p.lastDay === addDays(-1) ? p.streak + 1 : 1; p.lastDay = t; }
  const before = p.days[t] || 0;
  p.xp += n; p.days[t] = before + n; p.best = Math.max(p.best || 0, p.streak); save();
  if (before < p.goal && p.days[t] >= p.goal) setTimeout(() => { toast(`Meta de hoje cumprida: ${p.goal} XP!`); confetti(); }, run ? 600 : 0);
}
const track = ok => { const a = P().acc = P().acc || [0, 0]; a[1]++; if (ok) a[0]++; };

/* ---------- tema ---------- */
const applyTheme = () => { const t = db.theme || 'auto'; if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; };
applyTheme();
const flag = k => { const p = P(), t = today(); p.daily[t] = p.daily[t] || {}; p.daily[t][k] = true; save(); };
const INT = [0, 1, 2, 4, 7, 15, 30, 60];
const cardOf = k => { const [lid, a] = k.split('|'); const l = ALL[lid]; return l && l.c.find(c => c[0] === a); };
function addCards(l) { const p = P(); l.c.forEach(c => { const k = l.id+'|'+c[0]; if (!p.cards[k]) p.cards[k] = { b: 1, due: addDays(1) }; }); }
function grade(k, g) {
  const c = P().cards[k]; if (!c) return;
  if (g === 0) { c.b = 1; c.due = addDays(1); }
  else if (g === 1) { c.due = addDays(Math.max(1, INT[c.b] >> 1)); }
  else { c.b = Math.min(7, c.b + 1); c.due = addDays(INT[c.b]); }
}
const myCards = () => { const p = P(); return Object.keys(p.cards).filter(k => cardOf(k) && ALL[k.split('|')[0]].m.course === p.course); };
const dueCards = () => { const t = today(), p = P(); return myCards().filter(k => p.cards[k].due <= t); };

/* ---------- voz: ouvir e falar ---------- */
let voices = [];
const loadVoices = () => { voices = speechSynthesis.getVoices(); };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function say(text, slow) {
  if (!('speechSynthesis' in window) || !text) return;
  const L = lang(), u = new SpeechSynthesisUtterance(strip(text).replace(/→/g, ','));
  const same = v => v.lang.replace('_', '-') === L;
  u.voice = voices.find(v => same(v) && /natural|google|online|premium|enhanced/i.test(v.name)) || voices.find(same) || voices.find(v => v.lang.startsWith(L.slice(0, 2))) || null;
  u.lang = L; u.rate = (P()?.rate || .9) * (slow ? .6 : 1);
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

const NUMS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const EXP = [[/\bcan't\b/g,'can not'],[/\bcannot\b/g,'can not'],[/\bwon't\b/g,'will not'],[/n't\b/g,' not'],[/'m\b/g,' am'],[/'re\b/g,' are'],[/'ll\b/g,' will'],[/'ve\b/g,' have'],[/'d\b/g,' would'],[/\b(it|he|she|that|what|there|where|who|here|how)'s\b/g,'$1 is'],[/\blet's\b/g,'let us']];
function toks(s) {
  s = ' '+String(s).toLowerCase().replace(/[’‘`]/g, "'")+' ';
  const en = isEn();
  if (en) EXP.forEach(([r, v]) => { s = s.replace(r, v); });
  s = s.normalize('NFC').replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/'/g, en ? '' : ' ');
  if (!en) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  return s.split(/\s+/).filter(Boolean).map(t => en && /^\d+$/.test(t) && +t <= 20 ? NUMS[+t] : t);
}
function lev(a, b) {
  const d = Array.from({ length: a.length+1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+(a[i-1] === b[j-1] ? 0 : 1));
  return d[a.length][b.length];
}
const near = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && lev(a, b) <= 1);
function lcs(a, b) {
  const n = a.length, m = b.length, d = Array.from({ length: n+1 }, () => new Array(m+1).fill(0));
  for (let i = n-1; i >= 0; i--) for (let j = m-1; j >= 0; j--) d[i][j] = near(a[i], b[j]) ? d[i+1][j+1]+1 : Math.max(d[i+1][j], d[i][j+1]);
  const ma = new Array(n).fill(false), mb = new Array(m).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (near(a[i], b[j])) { ma[i] = mb[j] = true; i++; j++; } else if (d[i+1][j] >= d[i][j+1]) i++; else j++; }
  return [ma, mb];
}
/* marca palavra por palavra do alvo que foi dita/escrita */
function compare(target, said) {
  const words = target.split(/\s+/).filter(Boolean), tt = [], own = [];
  words.forEach((w, i) => toks(w).forEach(t => { tt.push(t); own.push(i); }));
  const st = toks(said), [mt, ms] = lcs(tt, st);
  const good = words.map((w, i) => own.every((o, x) => o !== i || mt[x]));
  const extra = st.filter((t, j) => !ms[j]);
  return { words, good, extra, pct: good.filter(Boolean).length / (words.length || 1) };
}
const koL = w => [...w].map(ch => ch.charCodeAt(0) - 0xAC00).filter(c => c >= 0 && c < 11172).map(c => Math.floor(c / 588));
const TIPS = {
  es: [[/rr|^r/, 'RR / R inicial: vibre a ponta da língua várias vezes.'], [/j|g[ei]/, 'J e G (antes de e/i) soam como um “r” forte do português: jamón = “ramón”.'], [/ll|y/, 'LL e Y soam como “i” ou “j” suave: llamo = “iamo/jamo”.'], [/^h/, 'O H é mudo: hola = “ola”.'], [/z|c[ei]/, 'Na Espanha, Z e C (antes de e/i) soam como “th” inglês; na América Latina, como “s”.'], [/v/, 'V soa quase como B: vaca = “baca”.']],
  it: [[/c[ei]/, 'CI/CE soam “tchi/tche”: ciao = “tchao”.'], [/ch[ei]/, 'CHI/CHE soam “qui/que”: che = “que”.'], [/gli/, 'GLI soa como “lh”: famiglia = “família”.'], [/gn/, 'GN soa como “nh”: gnocchi = “nhóqui”.'], [/([bcdfglmnprstvz])\1/, 'Consoante dupla: segure o som um pouco mais (notte, gatto).'], [/^h/, 'O H é mudo: ho = “ó”.'], [/r/, 'R italiano é vibrado, como no “caro” bem pronunciado.']],
  ko: [[w => koL(w).some(l => [1, 4, 8, 10, 13].includes(l)), 'Consoante dupla (ㄲ ㄸ ㅃ ㅆ ㅉ): som tenso, sem soltar ar.'], [w => koL(w).some(l => [0, 3, 7].includes(l)), 'ㄱ ㄷ ㅂ no início soam suaves, entre g/k, d/t, b/p.'], [w => koL(w).includes(5), 'ㄹ: entre “r” e “l”, com um toque leve da língua.'], [() => true, 'Fale com ritmo regular: o coreano não tem sílaba tônica forte.']]
};
function tip(w) {
  const c = P()?.course;
  if (TIPS[c]) { const lw = w.toLowerCase(), t = TIPS[c].find(([r]) => typeof r === 'function' ? r(lw) : r.test(lw)); return t ? t[1] : 'Ouça devagar e imite o ritmo de cada sílaba.'; }
  w = w.toLowerCase().replace(/[^a-z']/g, '');
  if (/th/.test(w)) return 'TH: ponta da língua entre os dentes e sopre. Não vire “f”, “t” ou “d”.';
  if (/[^e]ed$/.test(w) || /[td]ed$/.test(w)) return 'Final -ED: só soa “id” depois de t/d (wanted). Senão, sem vogal: worked = “uôrkt”.';
  if (/^h/.test(w)) return 'H inicial soa como um “r” aspirado suave: house = “ráus”.';
  if (/^s[ptkcmnlw]/.test(w)) return 'Não ponha “e” antes do S: school, não “eschool”.';
  if (/^r/.test(w)) return 'R inglês: enrole a língua para trás sem tocar no céu da boca.';
  if (/[bdgkpt]$/.test(w)) return 'Não acrescente “i” no fim: big, não “bigui”.';
  if (/^w/.test(w)) return 'W soa como “u” rápido: water = “uó-ter”.';
  if (/(ee|ea)/.test(w)) return 'EE/EA costuma ser um “i” longo: sheep, meat.';
  return 'Ouça devagar e imite o ritmo e a sílaba mais forte.';
}

/* widget de pronúncia com correção ao vivo */
function pron(el, target, done) {
  const words = target.split(/\s+/).filter(Boolean);
  el.innerHTML = `<div class="pw">
    <p class="pw-t" lang="${lang()}">${words.map((w, i) => `<span data-i="${i}">${esc(w)}</span>`).join(' ')}</p>
    <div class="row">
      <button class="btn ghost" data-a="hear">${ico('sound')} Ouvir</button>
      <button class="btn ghost" data-a="slow">${ico('slow')} Devagar</button>
      <button class="btn mic" data-a="mic">${ico('mic')} <span>Falar</span></button>
    </div>
    <p class="pw-heard" aria-live="polite"></p><div class="pw-fb" aria-live="polite"></div></div>`;
  const spans = [...el.querySelectorAll('.pw-t span')], heard = el.querySelector('.pw-heard'), fb = el.querySelector('.pw-fb'), mic = el.querySelector('[data-a=mic]');
  el.querySelector('[data-a=hear]').onclick = () => say(target);
  el.querySelector('[data-a=slow]').onclick = () => say(target, true);
  let rec = null, best = { pct: 0, text: '' }, live = '';
  const paint = (text, final) => {
    const r = compare(target, text);
    spans.forEach((s, i) => { s.className = r.good[i] ? 'ok' : final ? 'bad' : ''; });
    return r;
  };
  const finish = () => {
    mic.classList.remove('on'); mic.querySelector('span').textContent = 'Falar de novo';
    if (!best.text) { fb.innerHTML = '<p class="warn">Não ouvi nada. Aproxime-se do microfone e fale depois de tocar em Falar.</p>'; return; }
    const r = paint(best.text, true), pct = Math.round(r.pct * 100);
    heard.innerHTML = `Entendi: <i>“${esc(best.text)}”</i>`;
    const miss = r.words.filter((w, i) => !r.good[i]);
    fb.innerHTML = `<div class="score ${pct >= 85 ? 'hi' : pct >= 60 ? 'mid' : 'lo'}"><b>${pct}%</b> ${pct >= 85 ? 'Excelente pronúncia!' : pct >= 60 ? 'Quase lá! Treine as palavras em vermelho.' : 'Vamos de novo, devagar.'}</div>` +
      (miss.length ? `<ul class="fix">${[...new Set(miss)].slice(0, 4).map(w => `<li><button class="chip" data-w="${esc(w)}">${ico('sound')} ${esc(w)}</button> ${esc(tip(w))}</li>`).join('')}</ul>` : '');
    fb.querySelectorAll('[data-w]').forEach(b => b.onclick = () => say(b.dataset.w, true));
    done && done(r.pct);
  };
  if (!SR) {
    mic.disabled = true;
    fb.innerHTML = '<p class="warn">Este navegador não reconhece fala. Use Chrome ou Edge (no iPhone, Safari atualizado). Ouça, repita em voz alta e avalie você mesmo:</p><div class="row"><button class="btn ghost" data-s="0.5">Preciso treinar</button><button class="btn" data-s="1">Falei bem</button></div>';
    fb.querySelectorAll('[data-s]').forEach(b => b.onclick = () => done && done(+b.dataset.s));
    return;
  }
  mic.onclick = () => {
    if (rec) { rec.stop(); return; }
    speechSynthesis.cancel();
    best = { pct: 0, text: '' }; live = ''; fb.innerHTML = ''; heard.textContent = 'Ouvindo…'; paint('', false);
    rec = new SR(); rec.lang = lang(); rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
    rec.onresult = e => {
      live = [...e.results].map(r => r[0].transcript).join(' ');
      heard.textContent = live; paint(live, false);
      [...e.results].forEach(r => { if (r.isFinal) [...r].forEach(alt => { const t = [...e.results].filter(x => x !== r).map(x => x[0].transcript).concat(alt.transcript).join(' '); const s = compare(target, t).pct; if (s >= best.pct) best = { pct: s, text: t }; }); });
      if (!best.text) best = { pct: compare(target, live).pct, text: live };
    };
    rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') fb.innerHTML = '<p class="warn">O microfone foi bloqueado. Libere o acesso no cadeado da barra de endereço e abra o app pelo endereço http://localhost (veja o LEIA-ME).</p>'; };
    rec.onend = () => { rec = null; if (!best.text && live) best = { pct: compare(target, live).pct, text: live }; finish(); };
    mic.classList.add('on'); mic.querySelector('span').textContent = 'Parar';
    try { rec.start(); } catch (err) { rec = null; mic.classList.remove('on'); }
  };
}

/* correção de escrita */
function writeCheck(target, answer) {
  const r = compare(target, answer);
  const html = `<p class="diff">${r.words.map((w, i) => `<span class="${r.good[i] ? 'ok' : 'bad'}">${esc(w)}</span>`).join(' ')}</p>` +
    (r.extra.length ? `<p class="small">Sobrou na sua resposta: ${r.extra.map(t => `<s>${esc(t)}</s>`).join(' ')}</p>` : '');
  return { ok: r.pct === 1 && r.extra.length === 0, pct: r.pct, html };
}
const RULES = [
  [/(^|[\s"(])i(?=[\s'’,.!?]|$)/, 'Escreva “I” (eu) sempre com letra maiúscula.', true],
  [/\bi have \d+ years\b/i, 'Idade usa to be: “I am 30 years old”.'],
  [/\bpeople is\b/i, '“People” é plural: people are.'],
  [/\b(he|she|it) (don't|do not)\b/i, 'Com he/she/it use doesn’t.'],
  [/\b(he|she|it) have\b/i, 'Com he/she/it use has: she has.'],
  [/\bmore (better|bigger|easier|faster|cheaper|older)\b/i, 'Não use “more” com comparativo -er: better, bigger…'],
  [/\b(did|didn't|does|doesn't) \w+(ed|es)\b/i, 'Depois de did/does o verbo volta à forma base: Did you work?'],
  [/\bmake a question\b/i, 'Em inglês se diz “ask a question”.'],
  [/\bexplain me\b/i, 'Use “explain to me”.'],
  [/\bthe (life|nature|people in general) is\b/i, 'Generalização sem “the”: Life is…'],
  [/\b(in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, 'Dias da semana usam “on”: on Monday.'],
  [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december|english|brazil|portuguese)\b/, 'Dias, meses, idiomas e países começam com maiúscula.', true],
  [/\bis (\w+ing)\b.*\bnow\b/i, null],
  [/\bdepend of\b/i, 'O certo é “depend on”.'],
  [/\bstay (happy|sad|angry|tired|nervous)\b/i, '“Ficar + sentimento” = get/be: I got nervous.']
];
function writingTips(text) {
  const out = [];
  RULES.forEach(([r, m, cs]) => { if (m && (cs ? r : new RegExp(r.source, 'i')).test(text)) out.push(m); });
  text.split(/(?<=[.!?])\s+/).forEach(s => { if (/^[a-z]/.test(s.trim())) out.push(`Comece a frase com maiúscula: “${esc(s.trim().slice(0, 25))}…”`); });
  if (text.trim() && !/[.!?]$/.test(text.trim())) out.push('Termine com ponto final.');
  return [...new Set(out)];
}

/* ---------- sons e toast ---------- */
let actx;
function beep(ok) {
  if (P()?.vib !== false && navigator.vibrate) try { navigator.vibrate(ok ? 18 : [30, 50, 30]); } catch (e) {}
  if (P()?.sfx === false) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    (ok ? [660, 990] : [260, 200]).forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), s = t + i * .11;
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(.18, s + .02); g.gain.exponentialRampToValueAtTime(.0001, s + .2);
      o.connect(g).connect(actx.destination); o.start(s); o.stop(s + .22);
    });
  } catch (e) {}
}
let tt;
function toast(m, action, fn) {
  const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt);
  if (action) { const b = document.createElement('button'); b.textContent = action; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
  tt = setTimeout(() => t.hidden = true, action ? 8000 : 2800);
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti';
  box.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random()*100}%;background:${['#E63B2E','#1F4FD1','#FFC531','#18A86B'][i%4]};animation-delay:${Math.random()*.4}s;transform:rotate(${Math.random()*360}deg)"></i>`).join('');
  document.body.append(box); setTimeout(() => box.remove(), 2200);
}

/* ---------- navegação ---------- */
const NAV = [['home','Início','home'],['trilha','Trilha','map'],['revisar','Revisar','cards'],['praticar','Praticar','spark'],['provas','Provas','medal'],['progresso','Progresso','chart'],['metodo','Método','book'],['perfil','Perfil','user']];
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
function shell() {
  const p = P(), due = dueCards().length, xpT = p.days[today()] || 0;
  document.body.classList.toggle('kid', p.mode === 'kid');
  document.body.dataset.course = p.course;
  const cur = location.hash.slice(1) || 'home';
  $('#nav').innerHTML = `<a class="brand" href="#home"><span class="logo">${CN().logo}</span><span>Mundo<br>Aberto</span></a>` +
    NAV.map(([id, t, i]) => `<a href="#${id}" class="${cur === id ? 'on' : ''}" ${cur === id ? 'aria-current="page"' : ''}>${ico(i)}<span>${t}</span>${id === 'revisar' && due ? `<em>${due}</em>` : ''}</a>`).join('') +
    `<div class="navfoot small">${installEvt ? `<button class="btn ghost sm" id="inst">${ico('down')} Instalar app</button>` : 'Estude 15 minutos por dia.'}</div>`;
  $('#top').innerHTML = `<div class="seg" role="group" aria-label="Curso">${Object.entries(COURSES).map(([k, c]) => `<button data-course="${k}" aria-pressed="${p.course === k}">${c.t}</button>`).join('')}</div>
    <div class="stats">
      <button class="search" id="srch" aria-label="Buscar aula">${ico('search')}<span>Buscar aula</span><kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd></button>
      <a class="stat fire" href="#progresso" title="Dias seguidos estudando">${ico('flame')} ${p.streak}</a>
      <a class="stat xp" href="#progresso" title="XP de hoje: ${xpT} de ${p.goal}"><span class="mini-ring" style="--p:${Math.min(100, xpT / p.goal * 100)}"></span>${xpT}/${p.goal} XP</a>
      <a href="#perfil" class="ava" title="Perfil de ${esc(p.name)}">${p.avatar}</a></div>`;
  $('#top').querySelectorAll('[data-course]').forEach(b => b.onclick = () => setCourse(b.dataset.course));
  $('#srch').onclick = openCmd;
  $('#inst') && ($('#inst').onclick = install);
}
const setCourse = c => { P().course = c; save(); route(); };
function route() {
  const go = () => {
    if (!P()) { document.body.classList.remove('kid'); $('#app').classList.add('solo'); return welcome(); }
    $('#app').classList.remove('solo');
    const v = location.hash.slice(1) || 'home';
    shell();
    (VIEWS[v] || VIEWS.home)();
    $('#view').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  if (document.startViewTransition && !run && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
}
addEventListener('hashchange', route);

/* ---------- busca rápida (Ctrl/⌘ K) ---------- */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function cmdItems() {
  const p = P(), out = NAV.map(([id, t]) => ({ g: 'Ir para', t, s: '', go: () => { location.hash = id; } }));
  Object.entries(COURSES).forEach(([c, C]) => {
    if (c !== p.course) out.push({ g: 'Trocar de curso', t: 'Estudar ' + C.t, s: '', col: C.cc, go: () => setCourse(c) });
    modsOf(c).forEach(m => {
      m.lessons.forEach(l => out.push({ g: 'Aulas', t: l.t, s: `${C.t} · ${m.t}${p.done[l.id] ? ' · feita' : ''}`, col: modColor(m), hay: l.c.map(x => x[0] + ' ' + x[1]).join(' '),
        go: () => { if (p.course !== c) { p.course = c; save(); route(); } startLesson(l); } }));
      out.push({ g: 'Provas', t: 'Prova: ' + m.t, s: C.t, col: modColor(m), go: () => { if (p.course !== c) { p.course = c; save(); route(); } startTest(m); } });
    });
  });
  return out;
}
function openCmd() {
  if (!P() || run) return;
  let dlg = $('#cmd');
  if (!dlg) {
    dlg = document.createElement('dialog'); dlg.id = 'cmd'; dlg.setAttribute('aria-label', 'Buscar');
    dlg.innerHTML = `<div class="cmd-in">${ico('search')}<input id="cmdq" placeholder="Busque uma aula, palavra, prova ou tela" autocomplete="off" role="combobox" aria-controls="cmdl" aria-expanded="true"></div>
      <ul id="cmdl" role="listbox"></ul><div class="cmd-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> navegar</span><span><kbd>Enter</kbd> abrir</span><span><kbd>Esc</kbd> fechar</span></div>`;
    document.body.append(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }
  const items = cmdItems(), q = $('#cmdq'), list = $('#cmdl');
  let shown = [], sel = 0;
  const draw = () => {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    shown = items.filter(it => words.every(w => norm(it.t + ' ' + it.s + ' ' + (it.hay || '')).includes(w)));
    if (!words.length) { const nl = nextLesson(); shown = items.filter(it => it.g === 'Ir para' || it.g === 'Trocar de curso'); shown.unshift({ g: 'Continuar', t: nl.t, s: CN().t + ' · ' + nl.m.t, col: modColor(nl.m), go: () => startLesson(nl) }); }
    shown = shown.slice(0, 40); sel = Math.min(sel, Math.max(0, shown.length - 1));
    let g = '';
    list.innerHTML = shown.length ? shown.map((it, i) => (it.g !== g ? `<li class="grp" role="presentation">${g = it.g}</li>` : '') +
      `<li role="option" id="co${i}" data-i="${i}" aria-selected="${i === sel}" style="--c:${it.col || 'var(--muted)'}"><i></i><span>${esc(it.t)}</span><small>${esc(it.s)}</small></li>`).join('')
      : `<li class="grp">Nada encontrado para “${esc(q.value)}”. Tente outra palavra.</li>`;
    q.setAttribute('aria-activedescendant', shown.length ? 'co' + sel : '');
    list.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
  };
  const pickIt = i => { const it = shown[i]; if (!it) return; dlg.close(); it.go(); };
  q.value = ''; q.oninput = () => { sel = 0; draw(); };
  q.onkeydown = e => {
    if (e.key === 'ArrowDown') { sel = Math.min(shown.length - 1, sel + 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    else if (e.key === 'Enter') pickIt(sel);
  };
  list.onclick = e => { const li = e.target.closest('[data-i]'); li && pickIt(+li.dataset.i); };
  draw(); dlg.showModal(); q.focus();
}
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
  else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && !$('#cmd')?.open) { e.preventDefault(); openCmd(); }
});

/* ---------- instalar e atualizar ---------- */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (P() && !run) shell(); });
function install() { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; P() && shell(); }); }

/* ---------- telas ---------- */
function welcome() {
  let av = AVATARS[0], mode = 'adult';
  $('#view').innerHTML = `<section class="welcome">
    <div class="ticket hero-ticket"><div class="tk-art">${guilloche(9)}</div><div class="tk-main">
      <p class="tk-from">Cartão de embarque</p><h1>Mundo Aberto</h1>
      <p class="lead">Inglês, espanhol, italiano, coreano e educação financeira em aulas curtas, com áudio, pronúncia corrigida na hora, revisão inteligente e provas. Para adultos e crianças.</p></div>
      <div class="tk-stub"><span>Destino</span><b>Fluência</b><span>Idiomas</span><b>4 + finanças</b>${barcode('mundo-aberto')}</div></div>
    <form id="np" class="panel">
      <h2>Crie seu perfil</h2>
      <label>Nome<input id="nm" required maxlength="24" autocomplete="nickname" placeholder="Ex.: Ana"></label>
      <fieldset><legend>Quem vai estudar?</legend><div class="seg big" id="md"><button type="button" data-m="adult" aria-pressed="true">Adulto</button><button type="button" data-m="kid" aria-pressed="false">Criança</button></div></fieldset>
      <fieldset><legend>Escolha um avatar</legend><div class="avs">${AVATARS.map((a, i) => `<button type="button" data-a="${a}" aria-pressed="${!i}" aria-label="Avatar ${a}">${a}</button>`).join('')}</div></fieldset>
      <button class="btn big">Criar perfil e começar</button>
      <p class="small">Cada pessoa da família pode ter o próprio perfil. O progresso fica salvo neste aparelho.</p>
    </form></section>`;
  $('#md').onclick = e => { const b = e.target.closest('button'); if (!b) return; mode = b.dataset.m; $('#md').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  document.querySelector('.avs').onclick = e => { const b = e.target.closest('button'); if (!b) return; av = b.dataset.a; document.querySelectorAll('.avs button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('#np').onsubmit = e => {
    e.preventDefault();
    const p = newProfile($('#nm').value.trim() || 'Estudante', mode, av);
    db.profiles.push(p); db.current = p.id; save(); location.hash = 'home'; route();
  };
}

function ticketHTML(l, label) {
  const p = P(), m = l.m, n = m.lessons.length, done = m.lessons.filter(x => p.done[x.id]).length;
  const seed = 5 + MODULES.indexOf(m) % 6;
  return `<div class="ticket" style="--mc:${modColor(m)}"><div class="tk-art">${guilloche(seed)}</div>
    <div class="tk-main"><p class="tk-from">${label}</p><h1>${esc(l.t)}</h1>
      <p class="lead">${esc(m.t)}, aula ${l.i + 1} de ${n}</p>
      <div class="tk-prog"><i><b style="width:${done / n * 100}%"></b></i><span>${done}/${n} no módulo</span></div>
      <div class="row"><button class="btn big" data-go="${l.id}">${p.done[l.id] ? 'Refazer aula' : 'Começar aula'}</button><a class="btn ghost" href="#trilha">Ver trilha</a></div></div>
    <div class="tk-stub"><span>Nível</span><b>${esc(m.lvl)}</b><span>Cartões novos</span><b>${l.c.length}</b><span>Duração</span><b>~${Math.max(3, Math.round((l.c.length * 2 + l.q.length) / 2.5))} min</b>${barcode(l.id)}</div></div>`;
}
function bindGo(root = document) { root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => startLesson(ALL[b.dataset.go])); }

function weekBars() {
  const p = P(), ds = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const vals = ds.map(d => p.days[fmt(d)] || 0), mx = Math.max(p.goal, ...vals);
  return `<div class="week">${ds.map((d, i) => `<div class="${i === 6 ? 'now' : ''}" title="${d.toLocaleDateString('pt-BR', { weekday: 'long' })}: ${vals[i]} XP"><i style="height:${Math.round(vals[i] / mx * 100)}%;animation-delay:${i * 45}ms" class="${vals[i] >= p.goal ? 'hit' : ''}"></i><span>${'DSTQQSS'[d.getDay()]}</span></div>`).join('')}</div>`;
}
const courseDone = c => { const ls = modsOf(c).flatMap(m => m.lessons); return [ls.filter(l => P().done[l.id]).length, ls.length]; };
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };

const VIEWS = {
  home() {
    const p = P(), l = nextLesson(), due = dueCards().length, t = today(), xpT = p.days[t] || 0, d = p.daily[t] || {};
    const pct = Math.min(100, Math.round(xpT / p.goal * 100));
    const tasks = [
      ['review', due ? `Revisar ${due} ${due > 1 ? 'cartões' : 'cartão'}` : 'Revisão em dia', '#revisar'],
      ['lesson', 'Fazer 1 aula nova', null],
      isLang() ? ['speak', 'Treinar pronúncia', '#praticar'] : ['quiz', 'Quiz relâmpago', '#praticar']
    ];
    const left = tasks.filter(([k]) => !d[k] && !(k === 'review' && !due)).length;
    $('#view').innerHTML = `<div class="hello"><h1>${kid() ? 'Oi' : greet()}, ${esc(p.name)}!</h1><span>${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
      ${ticketHTML(l, kid() ? 'Próxima aventura' : 'Próxima parada')}
      <section class="grid2">
        <div class="panel"><div class="ph2"><h2>Missão de hoje</h2><span class="small">${left ? `faltam ${left}` : 'tudo feito'}</span></div>
          <div class="goal"><div class="ring" style="--p:${pct}" role="img" aria-label="${xpT} de ${p.goal} XP hoje"><b>${xpT}</b><span>de ${p.goal} XP</span></div>
          <ul class="tasks">${tasks.map(([k, txt, href]) => `<li class="${d[k] || (k === 'review' && !due) ? 'done' : ''}">${href ? `<a href="${href}">${txt}</a>` : `<button class="link" data-go="${l.id}">${txt}</button>`}</li>`).join('')}</ul></div></div>
        <div class="panel"><div class="ph2"><h2>Sua semana</h2><a class="small" href="#progresso">Ver progresso</a></div>${weekBars()}
          <p class="small">${p.streak ? `${p.streak} ${p.streak > 1 ? 'dias seguidos' : 'dia'} estudando. Volte amanhã para manter a sequência.` : 'Estude hoje para começar sua sequência de dias.'}</p></div>
      </section>
      <section class="courses" aria-label="Seus cursos">${Object.entries(COURSES).map(([c, C]) => { const [dn, tot] = courseDone(c); return `<button class="course" data-c="${c}" style="--cc:${C.cc}" aria-pressed="${p.course === c}"><span class="cl"><i>${C.logo}</i>${C.t}</span><span class="meter"><b style="width:${tot ? dn / tot * 100 : 0}%"></b></span><small>${dn} de ${tot} aulas</small></button>`; }).join('')}</section>
      <section class="panel"><div class="ph2"><h2>Passaporte de ${CN().t}</h2><span class="small">${mods().filter(m => p.stamps[m.id]).length} de ${mods().length} carimbos</span></div><div class="stamps">${mods().map(m => stamp(m)).join('')}</div>
        <p class="small">Cada módulo vira um carimbo quando você passa na prova (70% ou mais).</p></section>`;
    bindGo();
    document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => setCourse(b.dataset.c));
  },
  trilha() {
    const p = P(), nx = nextLesson();
    $('#view').innerHTML = `<h1 class="title">Trilha de ${COURSES[p.course].t}</h1><p class="sub">Siga as aulas em ordem ou escolha qualquer uma. As estrelas mostram como você foi em cada aula.</p>` + mods().map(m => {
      const done = m.lessons.filter(l => p.done[l.id]).length;
      return `<section class="route" style="--mc:${modColor(m)}">
        <header><div><h2>${esc(m.t)} <small>${esc(m.lvl)}</small></h2><p>${esc(m.desc)}</p></div>
          <div class="rt-side"><span class="meter" style="--cc:var(--mc)"><b style="width:${done / m.lessons.length * 100}%"></b></span><span>${done}/${m.lessons.length}</span>${p.stamps[m.id] ? stamp(m, true) : ''}<a class="btn ghost sm" href="#provas" data-test="${m.id}">Fazer prova</a></div></header>
        <ol class="stops">${m.lessons.map(l => `<li class="${p.done[l.id] ? 'done' : l === nx ? 'next' : ''}"><button data-go="${l.id}" aria-label="${esc(l.t)}${p.done[l.id] ? `, ${p.done[l.id]} estrelas` : ''}"><i>${p.done[l.id] ? '★'.repeat(p.done[l.id]) : l.i + 1}</i><span>${esc(l.t)}</span></button></li>`).join('')}</ol></section>`;
    }).join('');
    bindGo();
    document.querySelectorAll('[data-test]').forEach(a => a.onclick = e => { e.preventDefault(); startTest(MODULES.find(m => m.id === a.dataset.test)); });
  },
  revisar() {
    const due = dueCards(), all = myCards();
    $('#view').innerHTML = `<h1 class="title">Revisar</h1><p class="sub">Os cartões voltam no dia certo para você não esquecer. Poucos minutos por dia bastam.</p>
      <div class="panel center"><p class="bignum">${due.length}</p><p>${due.length ? 'cartões para revisar hoje' : 'Nada pendente. Sua revisão está em dia!'}</p>
      <div class="row center">${due.length ? '<button class="btn big" id="rv">Revisar agora</button>' : ''}${all.length ? '<button class="btn ghost" id="rx">Treinar cartões aleatórios</button>' : ''}</div>
      ${all.length ? '' : '<p class="small">Faça uma aula para ganhar seus primeiros cartões.</p>'}</div>
      <div class="panel"><h2>Como funciona</h2><p>Cada cartão volta no momento certo: se você errou, volta amanhã; se acertou, o intervalo cresce (1, 2, 4, 7, 15, 30, 60 dias). É a <b>repetição espaçada</b> — a forma mais eficiente de guardar vocabulário na memória de longo prazo.</p>
      <div class="boxes">${[1,2,3,4,5,6,7].map(b => `<div style="--b:${b}"><b>${all.filter(k => P().cards[k].b === b).length}</b><span>caixa ${b}</span></div>`).join('')}</div></div>`;
    $('#rv') && ($('#rv').onclick = () => startReview(due));
    $('#rx') && ($('#rx').onclick = () => startReview(shuffle(all).slice(0, 12), true));
  },
  praticar() {
    const en = isLang(), ko = isKo(), have = myCards().length;
    const TI = { speak: 'mic', free: 'chat', dict: 'ear', write: 'pen', guided: 'book', memory: 'grid', quiz: 'bolt', interest: 'coin', budget: 'pie' };
    const tools = en ? [
      ['speak', 'Treino de pronúncia', 'Frases das suas aulas com correção na hora, palavra por palavra.'],
      ['free', 'Pronúncia livre', 'Digite qualquer frase, ouça e fale. O app mostra o que acertou.'],
      ...(ko ? [] : [['dict', 'Ditado', 'Ouça e escreva. Treina compreensão auditiva e ortografia.'],
      ['write', 'Tradução escrita', `Escreva em ${CN().n} e veja a correção palavra por palavra.`]]),
      ...(isEn() ? [['guided', 'Escrita guiada', 'Textos curtos por nível, com dicas de erros comuns.']] : []),
      ['memory', 'Jogo da memória', 'Encontre os pares. Ótimo para crianças.']
    ].filter(Boolean) : [
      ['quiz', 'Quiz relâmpago', 'Termos e conceitos das suas aulas.'],
      ['interest', 'Simulador de juros compostos', 'Veja seu dinheiro crescer com o tempo.'],
      ['budget', 'Orçamento 50-30-20', 'Divida sua renda em necessidades, desejos e futuro.'],
      ['memory', 'Jogo da memória', 'Encontre os pares de termo e significado.']
    ];
    $('#view').innerHTML = `<h1 class="title">Praticar</h1><p class="sub">Treinos rápidos com o que você já aprendeu em ${CN().t}. Escolha um.</p><div class="tools">${tools.map(([k, t, d]) => `<button class="tool" data-t="${k}" aria-pressed="false">${ico(TI[k])}<b>${t}</b><span>${d}</span></button>`).join('')}</div><div id="tool"></div>`;
    document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { document.querySelectorAll('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b && !['speak', 'dict', 'write', 'quiz'].includes(b.dataset.t))); TOOLS[b.dataset.t](have); });
  },
  provas() {
    const p = P();
    $('#view').innerHTML = `<h1 class="title">Provas</h1><p class="sub">Uma prova por módulo, sem dicas. Com 70% ou mais você ganha o carimbo no passaporte.</p>
      ${isEn() && !kid() ? `<div class="panel"><h2>Teste de nivelamento</h2><p>20 perguntas de todos os níveis. No fim, indicamos por qual módulo começar.</p><button class="btn" id="place">Fazer teste de nivelamento</button>${p.level ? `<p class="small">Último resultado: comece em <b>${esc(p.level)}</b>.</p>` : ''}</div>` : ''}
      <div class="tests">${mods().map(m => `<div class="panel" style="--mc:${modColor(m)}"><div class="tst"><div><h2>${esc(m.t)}</h2><p class="small">${m.lessons.length} aulas, ${m.kid ? 8 : 15} questões</p></div>${stamp(m)}</div>
        <button class="btn ${p.stamps[m.id] ? 'ghost' : ''}" data-m="${m.id}">${p.stamps[m.id] ? `Refazer (melhor: ${p.stamps[m.id]}%)` : 'Fazer prova'}</button></div>`).join('')}</div>
      ${p.tests.length ? `<div class="panel"><h2>Histórico</h2><ul class="hist">${p.tests.slice(-8).reverse().map(t => `<li><span>${esc(t.t)}</span><span>${t.d.split('-').reverse().join('/')}</span><b class="${t.s >= 70 ? 'pass' : 'fail'}">${t.s}%</b></li>`).join('')}</ul></div>` : ''}`;
    document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startTest(MODULES.find(m => m.id === b.dataset.m)));
    $('#place') && ($('#place').onclick = startPlacement);
  },
  progresso() {
    const p = P(), WEEKS = 26, end = new Date(), start = new Date(); start.setDate(end.getDate() - end.getDay() - (WEEKS - 1) * 7);
    const days = Object.keys(p.days).filter(k => p.days[k] > 0), cells = [];
    for (let d = new Date(start); cells.length < WEEKS * 7; d.setDate(d.getDate() + 1)) {
      const k = fmt(d), v = p.days[k] || 0, fut = k > today();
      const lv = !v ? 0 : v < p.goal / 2 ? 1 : v < p.goal ? 2 : v < p.goal * 2 ? 3 : 4;
      cells.push(`<i class="l${lv}${k === today() ? ' today' : ''}${fut ? ' fut' : ''}" title="${d.toLocaleDateString('pt-BR')}: ${v} XP"></i>`);
    }
    const acc = p.acc && p.acc[1] ? Math.round(p.acc[0] / p.acc[1] * 100) + '%' : '—';
    const mine = myCards(), master = mine.filter(k => p.cards[k].b >= 5).length;
    const lessonsDone = Object.keys(p.done).length, best = Math.max(p.best || 0, p.streak);
    const passed = Object.keys(p.stamps).length;
    $('#view').innerHTML = `<h1 class="title">Progresso</h1><p class="sub">Tudo o que ${esc(p.name)} já estudou, em todos os cursos.</p>
      <div class="kpis">
        <div><span>XP total</span><b>${p.xp.toLocaleString('pt-BR')}</b><small>${days.length} ${days.length === 1 ? 'dia' : 'dias'} de estudo</small></div>
        <div><span>Sequência</span><b>${p.streak} ${p.streak === 1 ? 'dia' : 'dias'}</b><small>recorde: ${best}</small></div>
        <div><span>Aulas concluídas</span><b>${lessonsDone}</b><small>${passed} ${passed === 1 ? 'carimbo' : 'carimbos'}</small></div>
        <div><span>Acertos nos exercícios</span><b class="acc">${acc}</b><small>${p.acc ? p.acc[1] : 0} respostas</small></div>
        <div><span>Cartões dominados</span><b>${master}</b><small>de ${mine.length} em ${CN().t}</small></div>
      </div>
      <div class="panel"><div class="ph2"><h2>Calendário de estudo</h2><span class="small">últimas ${WEEKS} semanas</span></div>
        <div class="heat"><div class="wd" aria-hidden="true">${['D', '', 'T', '', 'Q', '', 'S'].map(x => `<span>${x}</span>`).join('')}</div><div class="cells" role="img" aria-label="Dias estudados nas últimas ${WEEKS} semanas: ${cells.filter(c => !c.includes('l0')).length}">${cells.join('')}</div></div>
        <div class="legend">Menos <i style="background:var(--soft)"></i><i style="background:color-mix(in srgb,var(--ok) 30%,var(--soft))"></i><i style="background:color-mix(in srgb,var(--ok) 55%,var(--soft))"></i><i style="background:color-mix(in srgb,var(--ok) 80%,var(--soft))"></i><i style="background:var(--ok)"></i> Mais. A cor mais forte marca os dias de meta batida.</div></div>
      <div class="panel"><h2>Aulas por curso</h2><div class="cprog">${Object.entries(COURSES).map(([c, C]) => { const [dn, tot] = courseDone(c); return `<div><b>${C.t}</b><span class="meter" style="--cc:${C.cc}"><b style="width:${tot ? dn / tot * 100 : 0}%"></b></span><span>${dn} de ${tot} (${tot ? Math.round(dn / tot * 100) : 0}%)</span></div>`; }).join('')}</div></div>
      ${p.tests.length ? `<div class="panel"><h2>Últimas provas</h2><ul class="hist">${p.tests.slice(-6).reverse().map(t => `<li><span>${esc(t.t)}</span><span>${t.d.split('-').reverse().join('/')}</span><b class="${t.s >= 70 ? 'pass' : 'fail'}">${t.s}%</b></li>`).join('')}</ul></div>` : ''}`;
    const hc = document.querySelector('.heat .cells'); hc.scrollLeft = hc.scrollWidth;
  },
  metodo() { $('#view').innerHTML = $('#tpl-metodo').innerHTML; },
  perfil() {
    const p = P();
    $('#view').innerHTML = `<h1 class="title">Perfil</h1><p class="sub">Perfis da família, voz, metas, aparência e backup.</p>
      <div class="panel"><h2>Quem está estudando</h2><div class="profiles">${db.profiles.map(x => `<button data-p="${x.id}" aria-pressed="${x.id === p.id}"><span class="ava">${x.avatar}</span>${esc(x.name)}<small>${x.mode === 'kid' ? 'Criança' : 'Adulto'} · ${x.xp} XP</small></button>`).join('')}
        <button id="addp"><span class="ava">＋</span>Novo perfil</button></div></div>
      <form class="panel" id="cfg"><h2>Configurações de ${esc(p.name)}</h2>
        <label>Nome<input id="c-nm" value="${esc(p.name)}" maxlength="24"></label>
        <label>Modo<select id="c-md"><option value="adult">Adulto</option><option value="kid">Criança (botões maiores, figuras, aulas curtas)</option></select></label>
        <label>Sotaque do inglês<select id="c-vc"><option value="en-US">Americano</option><option value="en-GB">Britânico</option></select></label>
        <label>Sotaque do espanhol<select id="c-es"><option value="es-ES">Espanha</option><option value="es-MX">México / América Latina</option></select></label>
        <label>Velocidade da voz: <output id="c-ro">${p.rate}</output><input type="range" id="c-rt" min="0.5" max="1.2" step="0.05" value="${p.rate}"></label>
        <label>Meta diária<select id="c-gl">${[20, 30, 50, 80, 120].map(g => `<option value="${g}">${g} XP (${Math.round(g / 5)} min)</option>`).join('')}</select></label>
        <div class="row"><button class="btn">Salvar</button><button type="button" class="btn ghost" id="tv">${ico('sound')} Testar voz</button></div></form>
      <div class="panel"><h2>Aparência e sons</h2>
        <fieldset><legend>Tema</legend><div class="seg" id="th" style="display:inline-flex">${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']].map(([k, t]) => `<button type="button" data-th="${k}" aria-pressed="${(db.theme || 'auto') === k}">${t}</button>`).join('')}</div></fieldset>
        <label class="switch">Sons de acerto e erro<input type="checkbox" id="sfx" ${p.sfx !== false ? 'checked' : ''}></label>
        <label class="switch">Vibrar no celular<input type="checkbox" id="vib" ${p.vib !== false ? 'checked' : ''}></label>
        ${installEvt ? `<div class="row"><button class="btn" id="inst2">${ico('down')} Instalar o app neste aparelho</button></div>` : ''}
        <p class="small" style="margin-top:12px">Atalhos no computador: <kbd>${isMac ? '⌘' : 'Ctrl'} K</kbd> busca qualquer aula. Nas aulas, <kbd>1</kbd>–<kbd>4</kbd> escolhem a resposta e <kbd>Enter</kbd> continua.</p></div>
      <div class="panel"><h2>Backup do progresso</h2><p class="small">O progresso fica salvo neste aparelho. Para levar para outro (celular, tablet), copie o código e cole no outro aparelho.</p>
        <div class="row"><button class="btn ghost" id="exp">Copiar backup</button><button class="btn ghost" id="dl">Baixar arquivo</button></div>
        <label>Colar backup<textarea id="imp" rows="3" placeholder="Cole aqui o código do backup"></textarea></label>
        <div class="row"><button class="btn ghost" id="impb">Restaurar backup</button><button class="btn danger" id="del">Apagar este perfil</button></div></div>`;
    $('#c-md').value = p.mode; $('#c-vc').value = p.voice; $('#c-es').value = p.esv || 'es-ES'; $('#c-gl').value = p.goal;
    $('#c-rt').oninput = e => $('#c-ro').textContent = e.target.value;
    $('#th').onclick = e => { const b = e.target.closest('[data-th]'); if (!b) return; db.theme = b.dataset.th; save(); applyTheme(); $('#th').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    $('#sfx').onchange = e => { p.sfx = e.target.checked; save(); if (p.sfx) beep(true); };
    $('#vib').onchange = e => { p.vib = e.target.checked; save(); };
    $('#inst2') && ($('#inst2').onclick = install);
    $('#tv').onclick = () => { p.rate = +$('#c-rt').value; p.voice = $('#c-vc').value; p.esv = $('#c-es').value; say(CN().hi); };
    $('#cfg').onsubmit = e => { e.preventDefault(); Object.assign(p, { name: $('#c-nm').value.trim() || p.name, mode: $('#c-md').value, voice: $('#c-vc').value, esv: $('#c-es').value, rate: +$('#c-rt').value, goal: +$('#c-gl').value }); save(); toast('Configurações salvas.'); route(); };
    document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { db.current = b.dataset.p; save(); location.hash = 'home'; route(); });
    $('#addp').onclick = () => { db.current = null; route(); };
    const blob = () => JSON.stringify(db);
    $('#exp').onclick = () => navigator.clipboard.writeText(blob()).then(() => toast('Backup copiado.'), () => { $('#imp').value = blob(); toast('Selecione e copie o texto do campo.'); });
    $('#dl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([blob()], { type: 'application/json' })); a.download = 'mundo-aberto-backup.json'; a.click(); };
    $('#impb').onclick = () => { try { const d = JSON.parse($('#imp').value); if (!Array.isArray(d.profiles)) throw 0; db = d; save(); toast('Backup restaurado.'); route(); } catch (e) { toast('Código de backup inválido.'); } };
    const del = $('#del'); del.onclick = () => {
      if (del.dataset.c) { db.profiles = db.profiles.filter(x => x.id !== p.id); db.current = db.profiles[0]?.id || null; save(); location.hash = 'home'; route(); }
      else { del.dataset.c = 1; del.textContent = 'Toque de novo para confirmar'; }
    };
  }
};
function stamp(m, mini) {
  const s = P().stamps[m.id];
  return `<span class="stamp ${s ? 'got' : ''} ${mini ? 'mini' : ''}" style="--mc:${modColor(m)}" title="${esc(m.t)}${s ? ' — ' + s + '%' : ''}"><b>${esc(m.t)}</b><small>${s ? s + '%' : esc(m.lvl)}</small></span>`;
}

/* ---------- ferramentas ---------- */
const TOOLS = {
  speak(have) { const c = poolCards(have); startDrill('Treino de pronúncia', shuffle(c).slice(0, 6).map(([k, c]) => ({ type: 'speak', a: c[0], b: c[1], k })), 'speak'); },
  dict(have) { const c = poolCards(have).filter(([, c]) => c[0].split(' ').length <= 7); startDrill('Ditado', shuffle(c).slice(0, 8).map(([k, c]) => ({ type: 'dict', a: c[0], b: c[1], k }))); },
  write(have) { const c = poolCards(have).filter(([, c]) => c[0].split(' ').length >= 2); startDrill('Tradução escrita', shuffle(c).slice(0, 8).map(([k, c]) => ({ type: 'write', a: c[0], b: c[1], k }))); },
  quiz(have) { const c = poolCards(have); startDrill('Quiz relâmpago', shuffle(c).slice(0, 10).map(([k, c]) => choiceFrom(pick(['ab', 'ba']), c, k, c.length ? ALL[k.split('|')[0]].m : null)), 'quiz'); },
  free() {
    const el = $('#tool'), sug = shuffle(poolCards(myCards().length)).slice(0, 4).map(([, c]) => c[0]);
    el.innerHTML = `<div class="panel"><h2>Pronúncia livre</h2><label>Frase em ${CN().n}<input id="ft" lang="${lang()}" value="${esc(sug[0] || CN().free)}"></label>
      <div class="row">${sug.map(s => `<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div><div id="fw"></div></div>`;
    const go = () => pron($('#fw'), $('#ft').value.trim() || 'Hello', pct => { if (pct >= .6) { addXP(3); flag('speak'); } });
    $('#ft').onchange = go; el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { $('#ft').value = b.dataset.s; go(); });
    go(); el.scrollIntoView({ behavior: 'smooth' });
  },
  guided() {
    const el = $('#tool');
    el.innerHTML = `<div class="panel"><h2>Escrita guiada</h2><div class="row">${WRITING.map((w, i) => `<button class="chip" data-w="${i}">${w.lvl} · ${esc(w.t)}</button>`).join('')}</div><div id="gw"></div></div>`;
    const open = i => {
      const w = WRITING[i];
      $('#gw').innerHTML = `<p class="prompt">${esc(w.p)}</p><textarea id="gt" rows="5" lang="en" spellcheck="false" placeholder="Escreva aqui, em inglês…"></textarea>
        <div class="row"><button class="btn" id="gc">Corrigir</button><button class="btn ghost" id="gm">Ver exemplo</button></div><div id="gr" aria-live="polite"></div>`;
      $('#gc').onclick = () => {
        const t = $('#gt').value, n = (t.match(/[A-Za-z']+/g) || []).length;
        const tips = writingTips(t), miss = w.need.filter(r => !new RegExp(r, 'i').test(t));
        $('#gr').innerHTML = `<p><b>${n} palavras.</b> ${n < 12 ? 'Tente escrever pelo menos 12 palavras.' : 'Bom tamanho!'}</p>` +
          (miss.length ? `<p class="warn">Use a estrutura pedida no tema (ex.: ${esc(miss[0].split('|')[0])}).</p>` : '') +
          (tips.length ? `<ul class="fix">${tips.map(x => `<li>${x}</li>`).join('')}</ul>` : '<p class="okmsg">Não encontrei erros comuns. Ótimo trabalho!</p>') +
          `<button class="btn ghost" id="gs">${ico('sound')} Ouvir meu texto</button>`;
        $('#gs').onclick = () => say(t);
        if (n >= 12) { addXP(8); toast('+8 XP pela escrita'); }
      };
      $('#gm').onclick = () => { $('#gr').innerHTML = `<p class="small">Exemplo de resposta:</p><p class="model" lang="en">${esc(w.model)}</p>`; say(w.model); };
    };
    el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => open(+b.dataset.w)); open(0);
    el.scrollIntoView({ behavior: 'smooth' });
  },
  memory(have) {
    const el = $('#tool'), c = shuffle(poolCards(have)).slice(0, kid() ? 4 : 6);
    const tiles = shuffle(c.flatMap(([k, x], i) => [{ i, t: x[0], en: isLang() }, { i, t: kid() && x[2] ? x[2] : x[1] }]));
    el.innerHTML = `<div class="panel"><h2>Jogo da memória</h2><p class="small">Encontre o par de cada cartão.</p><div class="mem">${tiles.map((t, j) => `<button data-j="${j}" aria-label="Carta escondida"><span>${esc(t.t)}</span></button>`).join('')}</div><p id="mm" aria-live="polite"></p></div>`;
    let open = [], found = 0, tries = 0;
    el.querySelectorAll('.mem button').forEach(b => b.onclick = () => {
      const t = tiles[b.dataset.j]; if (b.classList.contains('up') || open.length > 1) return;
      b.classList.add('up'); b.removeAttribute('aria-label'); if (t.en) say(t.t); open.push(b);
      if (open.length === 2) {
        tries++;
        const [x, y] = open.map(o => tiles[o.dataset.j]);
        if (x.i === y.i) { open.forEach(o => o.classList.add('match')); open = []; found++; beep(true);
          if (found === c.length) { $('#mm').textContent = `Parabéns! ${tries} tentativas. +10 XP`; addXP(10); if (kid()) confetti(); } }
        else setTimeout(() => { open.forEach(o => { o.classList.remove('up'); o.setAttribute('aria-label', 'Carta escondida'); }); open = []; }, 900);
      }
    });
    el.scrollIntoView({ behavior: 'smooth' });
  },
  interest() {
    const el = $('#tool');
    el.innerHTML = `<div class="panel"><h2>Simulador de juros compostos</h2><div class="form4">
      <label>Valor inicial (R$)<input type="number" id="ci" value="1000" min="0" inputmode="decimal"></label>
      <label>Aporte mensal (R$)<input type="number" id="cm" value="300" min="0" inputmode="decimal"></label>
      <label>Rendimento ao ano (%)<input type="number" id="cr" value="10" step="0.1" inputmode="decimal"></label>
      <label>Prazo (anos)<input type="number" id="cy" value="10" min="1" max="50"></label></div><div id="co"></div>
      <p class="small">Simulação educativa, sem impostos, taxas e inflação.</p></div>`;
    const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
    const calc = () => {
      const c0 = +$('#ci').value || 0, am = +$('#cm').value || 0, r = (+$('#cr').value || 0) / 100, y = Math.min(50, Math.max(1, +$('#cy').value || 1));
      const i = Math.pow(1 + r, 1 / 12) - 1; let bal = c0, inv = c0; const rows = [];
      for (let m = 1; m <= y * 12; m++) { bal = bal * (1 + i) + am; inv += am; if (m % 12 === 0) rows.push([m / 12, bal, inv]); }
      const mx = bal, step = Math.ceil(rows.length / 10);
      $('#co').innerHTML = `<div class="kpis"><div><span>Total no fim</span><b>${brl(bal)}</b></div><div><span>Você investiu</span><b>${brl(inv)}</b></div><div><span>Juros ganhos</span><b class="acc">${brl(bal - inv)}</b></div></div>
        <div class="bars">${rows.filter((r, k) => (k + 1) % step === 0 || k === rows.length - 1).map(([a, b, v]) => `<div><span>Ano ${a}</span><p><i style="width:${v / mx * 100}%"></i><i class="j" style="width:${(b - v) / mx * 100}%"></i></p><b>${brl(b)}</b></div>`).join('')}</div>
        <p class="small"><span class="key inv"></span>investido <span class="key j"></span>juros</p>`;
    };
    el.querySelectorAll('input').forEach(x => x.oninput = calc); calc(); el.scrollIntoView({ behavior: 'smooth' });
  },
  budget() {
    const el = $('#tool');
    el.innerHTML = `<div class="panel"><h2>Orçamento 50-30-20</h2><label>Sua renda mensal líquida (R$)<input type="number" id="br" value="3000" min="0" inputmode="decimal"></label><div id="bo"></div></div>`;
    const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const calc = () => { const r = +$('#br').value || 0;
      $('#bo').innerHTML = `<div class="split">${[[50, 'Necessidades', 'moradia, comida, transporte, saúde', '#1F4FD1'], [30, 'Desejos', 'lazer, compras, restaurantes', '#FFC531'], [20, 'Futuro', 'reserva, investimentos, dívidas', '#18A86B']].map(([p, t, d, c]) => `<div style="flex:${p};--c:${c}"><b>${p}%</b><span>${t}</span><strong>${brl(r * p / 100)}</strong><small>${d}</small></div>`).join('')}</div>`; };
    $('#br').oninput = calc; calc(); el.scrollIntoView({ behavior: 'smooth' });
  }
};
function poolCards(have) {
  const p = P();
  let keys = myCards();
  if (keys.length < 6) keys = lessons().slice(0, 3).flatMap(l => l.c.map(c => l.id + '|' + c[0]));
  return keys.map(k => [k, cardOf(k)]).filter(x => x[1]);
}

/* ---------- construção de exercícios ---------- */
function distract(c, m, field, n = 2) {
  const own = m.lessons.find(l => l.c.includes(c));
  const pool = [...shuffle(own ? own.c : []), ...shuffle(m.lessons.filter(l => l !== own).flatMap(l => l.c))].map(x => x[field]).filter(v => v && v !== c[field]);
  return [...new Set(pool)].slice(0, n);
}
function choiceFrom(kind, c, k, m) {
  const en = isLang(), L = lang();
  if (kind === 'pic' || kind === 'listenpic') {
    return { type: 'choice', k, say: c[0], prompt: kind === 'pic' ? `<p class="ask">Qual é…</p><p class="big" lang="${lang()}">${esc(c[0])}</p>` : `<p class="ask">Ouça e escolha a figura</p>`,
      listen: kind === 'listenpic', opts: shuffle([c[2], ...distract(c, m, 2, kid() ? 2 : 3)]), a: c[2], pic: true, show: c[0] + ' = ' + c[1] };
  }
  const show = c[0] + ' = ' + c[1];
  if (kind === 'ab') return { type: 'choice', k, show, say: en ? c[0] : null, prompt: `<p class="ask">${en ? 'O que significa' : 'O que é'}</p><p class="big" ${en ? `lang="${L}"` : ''}>${esc(c[0])}</p>`, opts: shuffle([c[1], ...distract(c, m, 1)]), a: c[1] };
  if (kind === 'ba') return { type: 'choice', k, show, after: en ? c[0] : null, prompt: `<p class="ask">${en ? 'Como se diz em ' + CN().n : 'Qual termo corresponde a'}</p><p class="big">${esc(c[1])}</p>`, opts: shuffle([c[0], ...distract(c, m, 0)]), a: c[0] };
  return { type: 'choice', k, show, say: c[0], listen: true, prompt: '<p class="ask">Ouça e escolha o que foi dito</p>', opts: shuffle([c[0], ...distract(c, m, 0)]), a: c[0], after: null };
}
const quizStep = q => ({ type: 'choice', prompt: `<p class="big q">${esc(q[0])}</p>`, opts: shuffle(q[1]), a: q[1][0], why: q[2] });
function buildExercises(l) {
  const en = isLang(), k = kid(), m = l.m, out = [];
  const types = en
    ? (k ? ['pic', 'listenpic', 'speak', 'ab'] : isKo() ? ['ab', 'ba', 'listen', 'build', 'speak', 'ba'] : ['ab', 'ba', 'listen', 'build', 'speak', 'write', 'dict'])
    : (k ? ['pic', 'ab', 'ba'] : ['ab', 'ba', 'ab', 'ba']);
  shuffle(l.c).forEach((c, i) => {
    const key = l.id + '|' + c[0], words = c[0].split(' ').length;
    let t = types[i % types.length];
    if ((t === 'pic' || t === 'listenpic') && !c[2]) t = 'ab';
    if ((t === 'pic' || t === 'listenpic') && /^[0-9A-Za-z]/.test(c[2])) t = 'ab';
    if (t === 'build' && words < 3) t = 'ba';
    if (t === 'speak' && !en) t = 'ab';
    if (t === 'dict' && words > 6) t = 'listen';
    if (t === 'write' && words > 8) t = 'build';
    if (['ab', 'ba', 'listen', 'pic', 'listenpic'].includes(t)) out.push(choiceFrom(t, c, key, m));
    else out.push({ type: t, a: c[0], b: c[1], k: key });
  });
  const q = l.q.map(quizStep);
  return shuffle([...out.slice(0, k ? 6 : 9), ...q]);
}

/* ---------- player (aulas, provas, treinos) ---------- */
let run = null;
function openPlayer(r) {
  run = Object.assign({ i: 0, ok: 0, bad: 0, wrong: [], xp: 0, streak: 0, top: 0, t0: Date.now() }, r);
  $('#player').hidden = false; document.body.classList.add('playing');
  $('#player').innerHTML = `<div class="ph"><button class="x" id="px" aria-label="Sair">${ico('x')}</button><div class="pbar" role="progressbar" aria-label="Progresso da atividade"><i id="pb"></i></div><span class="combo" id="cb" aria-live="polite"></span><span id="pc"></span></div><div id="pbody" class="pbody"></div><div id="pfoot" class="pfoot"></div>`;
  $('#px').onclick = askLeave;
  step();
}
/* sair no meio pede confirmação, para não perder a aula sem querer */
function askLeave() {
  if (!run || run.i === 0 || run.i >= run.steps.length || $('#leave')) return closePlayer();
  const what = { lesson: 'aula', test: 'prova', place: 'teste', review: 'revisão', drill: 'treino' }[run.kind];
  const box = document.createElement('div'); box.className = 'leave'; box.id = 'leave';
  box.innerHTML = `<div class="panel" role="alertdialog" aria-labelledby="lvt"><h2 id="lvt">Sair ${what === 'revisão' ? 'da' : 'do'} ${what}?</h2><p>${run.kind === 'review' ? 'Os cartões que você já respondeu ficam salvos.' : 'O que você fez até aqui não será contado.'}</p>
    <div class="row"><button class="btn" id="lvn">Continuar estudando</button><button class="btn ghost" id="lvy">Sair</button></div></div>`;
  $('#player').append(box);
  $('#lvn').onclick = () => box.remove(); $('#lvy').onclick = closePlayer; $('#lvn').focus();
}
function closePlayer() { speechSynthesis.cancel(); run = null; $('#player').hidden = true; $('#player').innerHTML = ''; document.body.classList.remove('playing'); route(); }
function startLesson(l) {
  const steps = [{ type: 'intro', l }, ...l.c.map(c => ({ type: 'learn', c, l })), ...buildExercises(l)];
  openPlayer({ kind: 'lesson', l, steps, title: l.t });
}
function startDrill(title, steps, fl) {
  if (!steps.length) { toast('Faça uma aula primeiro para liberar este treino.'); return; }
  openPlayer({ kind: 'drill', steps, title, fl });
}
function testSteps(m, n) {
  const en = m.course !== 'fin', qs = shuffle(m.lessons.flatMap(l => l.q.map(quizStep)));
  const cards = shuffle(m.lessons.flatMap(l => l.c.map(c => [l, c])));
  const extra = cards.map(([l, c], i) => {
    const t = en && !m.kid ? ['ab', 'ba', 'listen', m.course === 'ko' ? 'ba' : 'write'][i % 4] : ['ab', 'ba'][i % 2];
    if (t === 'write') return c[0].split(' ').length <= 6 ? { type: 'write', a: c[0], b: c[1] } : choiceFrom('ba', c, null, m);
    return choiceFrom(t, c, null, m);
  });
  return shuffle([...qs.slice(0, Math.ceil(n * .6)), ...extra].slice(0, n));
}
function startTest(m) {
  const steps = testSteps(m, m.kid ? 8 : 15);
  openPlayer({ kind: 'test', m, steps, title: 'Prova: ' + m.t });
}
function startPlacement() {
  const order = ['b1', 'b2', 'int', 'adv', 'exp'], steps = [];
  order.forEach(id => { const m = MODULES.find(x => x.id === id); shuffle(m.lessons.flatMap(l => l.q)).slice(0, 4).forEach(q => steps.push(Object.assign(quizStep(q), { mod: id }))); });
  openPlayer({ kind: 'place', steps, title: 'Nivelamento', byMod: {} });
}
function startReview(keys, extra) {
  const steps = keys.map(k => ({ type: 'flash', k, c: cardOf(k) })).filter(s => s.c);
  openPlayer({ kind: 'review', steps, title: 'Revisão', extra });
}

function step() {
  const r = run, st = r.steps[r.i];
  $('#pb').style.width = (r.i / r.steps.length * 100) + '%';
  $('#pb').parentNode.setAttribute('aria-valuenow', Math.round(r.i / r.steps.length * 100));
  $('#pc').textContent = `${Math.min(r.i + 1, r.steps.length)}/${r.steps.length}`;
  const body = $('#pbody'), foot = $('#pfoot');
  foot.innerHTML = ''; foot.className = 'pfoot';
  if (!st) return finish();
  body.className = 'pbody t-' + st.type;
  const next = (lbl = 'Continuar') => { foot.innerHTML = `<button class="btn big" id="nx">${lbl}</button>`; $('#nx').onclick = advance; $('#nx').focus(); };
  const en = isLang(), L = lang();
  if (st.type === 'intro') {
    body.innerHTML = `<div class="intro" style="--mc:${modColor(st.l.m)}"><p class="tk-from">${esc(st.l.m.t)} · aula ${st.l.i + 1}</p><h1>${esc(st.l.t)}</h1><div class="explain">${st.l.intro}</div>
      <p class="small">${kid() ? 'Ouça, repita em voz alta e divirta-se!' : 'Primeiro você vê e ouve os exemplos; depois pratica até fixar.'}</p></div>`;
    return next('Vamos lá');
  }
  if (st.type === 'learn') {
    const [a, b, e] = st.c;
    body.innerHTML = `<div class="learn">${e ? `<div class="emo">${e}</div>` : ''}<p class="big" ${en ? `lang="${L}"` : ''}>${esc(a)}</p><p class="tr">${esc(b)}</p>
      <div class="row center"><button class="btn ghost" id="ls">${ico('sound')} Ouvir</button><button class="btn ghost" id="lw">${ico('slow')} Devagar</button>${en ? `<button class="btn ghost" id="lp">${ico('mic')} Treinar pronúncia</button>` : ''}</div><div id="lpw"></div></div>`;
    $('#ls').onclick = () => say(a); $('#lw').onclick = () => say(a, true);
    $('#lp') && ($('#lp').onclick = () => { $('#lp').remove(); pron($('#lpw'), a, pct => { if (pct >= .85) beep(true); }); });
    say(a); return next();
  }
  if (st.type === 'flash') {
    const [a, b, e] = st.c;
    body.innerHTML = `<div class="flash"><div class="fc" id="fc"><div class="front">${e ? `<div class="emo">${e}</div>` : ''}<p class="big" ${en ? `lang="${L}"` : ''}>${esc(a)}</p></div><div class="back" hidden><p class="tr big">${esc(b)}</p></div></div>
      <button class="btn ghost" id="fs">${ico('sound')} Ouvir</button></div>`;
    $('#fs').onclick = () => say(a); if (en) say(a);
    foot.innerHTML = `<button class="btn big" id="show">Mostrar resposta</button>`;
    $('#show').onclick = () => {
      $('#fc .back').hidden = false; $('#fc').classList.add('open');
      foot.innerHTML = kid()
        ? `<button class="btn big bad" data-g="0">Não lembrei</button><button class="btn big good" data-g="2">Lembrei!</button>`
        : `<button class="btn bad" data-g="0">Errei</button><button class="btn mid" data-g="1">Difícil</button><button class="btn good" data-g="2">Fácil</button>`;
      foot.querySelectorAll('[data-g]').forEach(btn => btn.onclick = () => {
        const g = +btn.dataset.g; if (!run.extra) grade(st.k, g); run.xp += 2;
        if (g) run.ok++; else { run.bad++; run.wrong.push(st.c); }
        advance();
      });
    };
    return;
  }
  if (st.type === 'choice') {
    body.innerHTML = `<div class="ex">${st.prompt}${st.say || st.listen ? `<button class="btn ghost hear" id="hs">${ico('sound')} Ouvir</button>` : ''}
      <div class="opts ${st.pic ? 'pics' : ''}">${st.opts.map((o, j) => `<button data-o="${j}" data-k="${j + 1}" ${!st.pic && en && st.a === st.after ? `lang="${L}"` : ''}>${esc(o)}</button>`).join('')}</div></div>`;
    if (st.say) { $('#hs').onclick = () => say(st.say); say(st.say); }
    body.querySelectorAll('[data-o]').forEach(btn => btn.onclick = () => {
      const v = st.opts[+btn.dataset.o], ok = v === st.a;
      body.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (r.kind !== 'test' && r.kind !== 'place' && st.opts[+x.dataset.o] === st.a) x.classList.add('right'); });
      btn.classList.add(ok ? (r.kind === 'test' || r.kind === 'place' ? 'picked' : 'right') : (r.kind === 'test' || r.kind === 'place' ? 'picked' : 'wrong'));
      if (st.after && r.kind !== 'test') say(st.after);
      answer(ok, st.show || st.a, st.why);
    });
    return;
  }
  if (st.type === 'build') {
    const tiles = shuffle(st.a.replace(/[.?!,]$/, '').split(' ')); let pickd = [];
    body.innerHTML = `<div class="ex"><p class="ask">Monte a frase em ${CN().n}</p><p class="big">${esc(st.b)}</p><div class="line" id="bl" lang="${L}"></div><div class="tiles" id="bt" lang="${L}"></div></div>`;
    const draw = () => {
      $('#bl').innerHTML = pickd.map((j, x) => `<button data-x="${x}">${esc(tiles[j])}</button>`).join('') || '<span class="ph">Toque nas palavras abaixo</span>';
      $('#bt').innerHTML = tiles.map((t, j) => `<button data-j="${j}" ${pickd.includes(j) ? 'disabled' : ''}>${esc(t)}</button>`).join('');
      $('#bl').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { pickd.splice(+b.dataset.x, 1); draw(); });
      $('#bt').querySelectorAll('[data-j]').forEach(b => b.onclick = () => { pickd.push(+b.dataset.j); say(tiles[+b.dataset.j]); draw(); });
    };
    draw();
    foot.innerHTML = `<button class="btn big" id="ck">Verificar</button>`;
    $('#ck').onclick = () => { const said = pickd.map(j => tiles[j]).join(' '); const ok = toks(said).join(' ') === toks(st.a).join(' '); say(st.a); answer(ok, st.a); };
    return;
  }
  if (st.type === 'write' || st.type === 'dict') {
    const d = st.type === 'dict';
    body.innerHTML = `<div class="ex"><p class="ask">${d ? 'Ouça e escreva em ' + CN().n : 'Escreva em ' + CN().n}</p>${d ? `<div class="row center"><button class="btn ghost" id="h1">${ico('sound')} Ouvir</button><button class="btn ghost" id="h2">${ico('slow')} Devagar</button></div>` : `<p class="big">${esc(st.b)}</p>`}
      <input id="wa" lang="${L}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Digite aqui"><div id="wr" aria-live="polite"></div></div>`;
    if (d) { $('#h1').onclick = () => say(st.a); $('#h2').onclick = () => say(st.a, true); say(st.a); }
    $('#wa').focus();
    foot.innerHTML = `<button class="btn big" id="ck">Verificar</button>`;
    const check = () => {
      const res = writeCheck(st.a, $('#wa').value);
      $('#wa').disabled = true;
      if (r.kind !== 'test') $('#wr').innerHTML = `<p class="small">Correção palavra por palavra:</p>${res.html}`;
      if (r.kind !== 'test') say(st.a);
      answer(res.ok, st.a + (d ? ' — ' + st.b : ''));
    };
    $('#ck').onclick = check; $('#wa').onkeydown = e => { if (e.key === 'Enter') check(); };
    return;
  }
  if (st.type === 'speak') {
    if (r.noMic) { r.i++; return step(); }
    body.innerHTML = `<div class="ex"><p class="ask">Fale em voz alta</p><p class="tr">${esc(st.b)}</p><div id="sw"></div></div>`;
    let tried = false;
    pron($('#sw'), st.a, pct => {
      tried = true;
      if (pct >= .6) { foot.innerHTML = `<button class="btn big" id="sk">Continuar</button>`; $('#sk').onclick = () => { answer(true, st.a, null, true); }; beep(true); }
      else foot.innerHTML = `<button class="btn ghost" id="sn">Pular</button>`;
      $('#sn') && ($('#sn').onclick = () => { answer(false, st.a, 'Treine de novo no Treino de pronúncia.', true); });
    });
    say(st.a);
    if (!tried) { foot.innerHTML = `<button class="btn ghost" id="nm">Não posso falar agora</button>`; $('#nm').onclick = () => { r.noMic = true; r.i++; step(); }; }
    return;
  }
}
function answer(ok, correct, why, quiet) {
  const r = run, st = r.steps[r.i];
  if (r.kind === 'place') { const b = r.byMod[st.mod] = r.byMod[st.mod] || [0, 0]; b[1]++; if (ok) b[0]++; }
  if (ok) r.ok++; else { r.bad++; r.wrong.push([correct, why || '']); }
  if (r.kind !== 'place') track(ok);
  r.streak = ok ? r.streak + 1 : 0; r.top = Math.max(r.top, r.streak);
  const cb = $('#cb');
  if (cb && r.kind !== 'test' && r.kind !== 'place') { cb.innerHTML = r.streak >= 3 ? `${ico('flame')}${r.streak}` : ''; cb.title = r.streak >= 3 ? `${r.streak} acertos seguidos` : ''; cb.classList.remove('bump'); void cb.offsetWidth; r.streak >= 3 && cb.classList.add('bump'); }
  if (st.k && P().cards[st.k] && r.kind !== 'test') grade(st.k, ok ? 2 : 0);
  if (r.kind === 'test' || r.kind === 'place') { setTimeout(advance, 350); return; }
  if (!quiet) beep(ok);
  if (!ok && r.kind === 'lesson' && !st.retry) r.steps.push(Object.assign({}, st, { retry: true, opts: st.opts && shuffle(st.opts) }));
  if (ok) r.xp += st.retry ? 1 : 2;
  const foot = $('#pfoot');
  foot.className = 'pfoot ' + (ok ? 'good' : 'bad');
  const praise = r.streak >= 5 ? `${r.streak} seguidas!` : kid() ? pick(['Muito bem!', 'Incrível!', 'Você é demais!', 'Isso aí!']) : pick(['Correto!', 'Isso mesmo!', 'Perfeito!']);
  foot.innerHTML = `<div class="fb"><b>${ok ? praise : 'Resposta certa:'}</b>${ok ? '' : `<span>${esc(correct)}</span>`}${why ? `<small>${esc(why)}</small>` : ''}</div><span class="hint"><kbd>Enter</kbd></span><button class="btn big" id="nx">Continuar</button>`;
  $('#nx').onclick = advance; $('#nx').focus();
}
function advance() { run.i++; step(); }
function finish() {
  const r = run, p = P(), total = r.ok + r.bad, pct = total ? Math.round(r.ok / total * 100) : 100;
  const body = $('#pbody'), foot = $('#pfoot');
  $('#pb').style.width = '100%';
  let head = '', extra = '';
  if (r.kind === 'lesson') {
    const stars = r.bad === 0 ? 3 : r.bad <= 2 ? 2 : 1, xp = 10 + r.xp;
    p.done[r.l.id] = Math.max(p.done[r.l.id] || 0, stars); addCards(r.l); addXP(xp); flag('lesson');
    head = `<div class="stars">${[1, 2, 3].map(s => `<span class="${s <= stars ? 'on' : ''}">★</span>`).join('')}</div><h1>${kid() ? 'Aula concluída!' : 'Aula concluída'}</h1><p class="lead">+${xp} XP · ${r.l.c.length} cartões foram para a sua revisão.</p>`;
    const nx = lessons()[lessons().indexOf(r.l) + 1];
    foot.innerHTML = (nx ? `<button class="btn big" id="nl">Próxima aula</button>` : '') + `<button class="btn ghost" id="cl">Voltar</button>`;
    $('#nl') && ($('#nl').onclick = () => startLesson(nx));
    if (stars === 3 || kid()) confetti();
  } else if (r.kind === 'review') {
    addXP(r.xp); if (!r.extra) flag('review');
    head = `<h1>Revisão feita</h1><p class="lead">${r.ok} lembrados, ${r.bad} para rever amanhã. +${r.xp} XP</p>`;
    foot.innerHTML = `<button class="btn big" id="cl">Concluir</button>`;
  } else if (r.kind === 'drill') {
    const xp = 5 + r.xp; addXP(xp); if (r.fl) flag(r.fl);
    head = `<h1>Treino concluído</h1><p class="lead">${pct}% de acertos · +${xp} XP</p>`;
    foot.innerHTML = `<button class="btn big" id="cl">Concluir</button>`;
  } else if (r.kind === 'test') {
    const pass = pct >= 70;
    p.tests.push({ t: r.m.t, s: pct, d: today() });
    if (pass) p.stamps[r.m.id] = Math.max(p.stamps[r.m.id] || 0, pct);
    addXP(pass ? 30 : 10);
    head = `<div class="grade ${pass ? 'pass' : 'fail'}">${pct}%</div><h1>${pass ? 'Aprovado! Carimbo no passaporte.' : 'Ainda não foi desta vez'}</h1>
      <p class="lead">${r.ok} de ${total} certas. ${pass ? '' : 'Revise as aulas e tente de novo — você precisa de 70%.'}</p>`;
    if (pass) confetti();
    foot.innerHTML = `<button class="btn big" id="cl">Concluir</button>`;
  } else if (r.kind === 'place') {
    const order = ['b1', 'b2', 'int', 'adv', 'exp'];
    const start = order.find(id => { const b = r.byMod[id] || [0, 1]; return b[0] / b[1] < .75; }) || 'exp';
    const m = MODULES.find(x => x.id === start); p.level = m.t; save();
    head = `<div class="grade pass">${pct}%</div><h1>Comece pelo módulo ${esc(m.t)}</h1><p class="lead">Acertos por nível:</p>
      <div class="bars lv">${order.map(id => { const b = r.byMod[id] || [0, 1], mm = MODULES.find(x => x.id === id); return `<div><span>${esc(mm.t)}</span><p><i style="width:${b[0] / b[1] * 100}%;background:${modColor(mm)}"></i></p><b>${b[0]}/${b[1]}</b></div>`; }).join('')}</div>`;
    foot.innerHTML = `<button class="btn big" id="cl">Ver trilha</button>`;
    location.hash = 'trilha';
  }
  if (r.wrong.length && r.kind !== 'review') extra = `<div class="panel"><h2>Para revisar</h2><ul class="fix">${r.wrong.slice(0, 8).map(([c, w]) => `<li><button class="chip" data-w="${esc(String(c).split(' — ')[0].split(' = ')[0])}">${ico('sound')}</button> <b>${esc(c)}</b> ${w ? `<small>${esc(w)}</small>` : ''}</li>`).join('')}</ul></div>`;
  const secs = Math.round((Date.now() - r.t0) / 1000), mins = Math.floor(secs / 60);
  if (r.kind !== 'place' && total) head += `<div class="kpis"><div><span>Acertos</span><b>${pct}%</b></div><div><span>Melhor sequência</span><b>${r.top}</b></div><div><span>Tempo</span><b>${mins ? mins + ' min ' : ''}${secs % 60} s</b></div></div>`;
  body.className = 'pbody t-end';
  body.innerHTML = `<div class="end">${head}</div>${extra}`;
  body.querySelectorAll('[data-w]').forEach(b => b.onclick = () => say(b.dataset.w));
  $('#cl').onclick = closePlayer;
  save();
}

document.addEventListener('keydown', e => {
  if (!run) return;
  if (e.key === 'Escape') { if ($('#leave')) $('#leave').remove(); else askLeave(); return; }
  if ($('#leave')) return;
  if (e.key === 'Enter' && !e.repeat && !/BUTTON|TEXTAREA/.test(document.activeElement?.tagName) && document.activeElement?.id !== 'wa') {
    const b = $('#nx') || $('#ck') || $('#show') || $('#sk'); if (b) { e.preventDefault(); b.click(); }
  }
  if (/^[1-4]$/.test(e.key) && document.activeElement?.tagName !== 'INPUT') { const b = document.querySelector(`#pbody [data-o="${+e.key - 1}"]`); b && !b.disabled && b.click(); }
});

/* ---------- PWA ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
route();
}
