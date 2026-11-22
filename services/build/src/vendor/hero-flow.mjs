// Delivered with the design (handoff tools/hero-flow.mjs) and kept as it came,
// outside this project's conventions. One change: the pause control line in
// html() is removed, because the site has one pause control for both hero
// animations (src/components/hero-illustration.js). CSS_THEME is not used;
// styles.css sets the --fl-* colours.
//
// hero-flow.mjs: generates the wide hero animation (16 s loop) as static HTML + CSS.
// Lifted from the design prototype. Positions are in units of 1/820 of the container
// width (--u), so the whole animation scales with its column without JavaScript at runtime.
// Run at build time (for example from an Eleventy shortcode or data file); ship only the output.
//
//   node hero-flow.mjs > hero-flow.html   writes a standalone demo with both themes
//
// Theme colours come from CSS custom properties (see CSS_THEME below); part colours are fixed.

const CROP = 40; // the stage is cropped from 820x460 to 820x380 around the moving parts

function data() {

const C = { nav: '#6A7084', hero: '#9AA1B2', media: '#7F8FB0', details: '#A3AEA0', card: '#C3C8D2', tabs: '#8A8FA8', row: '#B8BECC', footer: '#565C6E', btn: '#B3EACA' };
const A = { x: 130, y: 95, w: 240, h: 270, parts: [['nav',8,8,224,18],['hero',8,34,130,90],['media',146,34,86,90],['card',8,132,70,90],['card',85,132,70,90],['card',162,132,70,90],['footer',8,230,224,32],['btn',16,104,50,12]] };
const B = { x: 450, y: 79, w: 240, h: 302, parts: [['nav',8,8,224,18],['media',8,34,110,110],['details',126,34,106,110],['tabs',8,152,224,18],['row',8,176,224,22],['row',8,204,224,22],['row',8,232,224,22],['footer',8,262,224,32],['btn',134,124,60,14]] };
const slot = { nav: [130,80,224,18], footer: [420,80,224,32], hero: [130,160,130,90], media: [280,160,100,90], details: [400,160,106,90], btn: [526,160,60,14], card: [130,302,70,90], tabs: [230,302,224,18], row: [230,352,224,22] };
const count = { nav: 2, footer: 2, hero: 1, media: 2, details: 1, btn: 2, card: 3, tabs: 1, row: 3 };
const block = { x: 30, y: 185, w: 132, h: 84 };
const s = 0.22;
const mini = k => { const v = slot[k]; return [Math.round(block.x + 9 + (v[0] - 130) * s), Math.round(block.y + 9 + (v[1] - 80) * s), Math.max(3, Math.round(v[2] * s)), Math.max(3, Math.round(v[3] * s))]; };
const seen = {};
const orig = [];
[A, B].forEach(pg => {
const cx = pg.w / 2, cy = pg.h / 2, f = 0.32;
pg.parts.forEach(([k, x, y, w, h]) => {
const v = slot[k], m = mini(k);
const first = !seen[k];
seen[k] = true;
orig.push({
bg: C[k],
x1: pg.x + x, y1: pg.y + y, w1: w, h1: h,
x3: Math.round(pg.x + x + (x + w / 2 - cx) * f), y3: Math.round(pg.y + y + (y + h / 2 - cy) * f),
x4: v[0], y4: v[1], w4: v[2], h4: v[3],
x6: m[0], y6: m[1], w6: m[2], h6: m[3], o4: first ? 1 : 0
});
});
});
const labels = Object.keys(slot).map(k => ({ x: slot[k][0], y: slot[k][1] + slot[k][3] + 8, text: k.toUpperCase() + (count[k] > 1 ? ' ×' + count[k] : '') }));
const pages = [
{ cls: 'dk-np1', pcls: 'dk-new1', label: 'PAGE 1', x: 210, y: 120, w: 180, h: 210, parts: [['nav',8,8,164,14],['hero',8,28,100,70],['media',114,28,58,70],['card',8,104,50,64],['card',65,104,50,64],['card',122,104,50,64],['footer',8,176,164,26],['btn',14,82,40,10]] },
{ cls: 'dk-np2', pcls: 'dk-new2', label: 'PAGE 2', x: 410, y: 135, w: 180, h: 180, parts: [['nav',8,8,164,14],['tabs',8,28,164,14],['row',8,48,164,18],['row',8,72,164,18],['row',8,96,164,18],['row',8,120,164,18],['footer',8,146,164,26]] },
{ cls: 'dk-np3', pcls: 'dk-new3', label: 'PAGE 3', x: 610, y: 116, w: 180, h: 218, parts: [['nav',8,8,164,14],['media',8,28,80,80],['details',94,28,78,80],['card',8,116,78,60],['card',94,116,78,60],['footer',8,184,164,26],['btn',100,92,50,10]] }
];
const fresh = [];
pages.forEach(pg => pg.parts.forEach(([k, x, y, w, h]) => {
const m = mini(k);
fresh.push({ cls: pg.pcls, bg: C[k], x6: m[0], y6: m[1], w6: m[2], h6: m[3], x5: pg.x + x, y5: pg.y + y, w5: w, h5: h });
}));
const u = n => `calc(${n} * var(--u))`;
const conv = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v !== 'number' || k === 'o4' ? v : u(/^y\d?$/.test(k) ? v - CROP : v)]));

return {
block: conv(block),
oldPages: [{ label: 'DESIGN 1', x: A.x, y: A.y, w: A.w, h: A.h }, { label: 'DESIGN 2', x: B.x, y: B.y, w: B.w, h: B.h }].map(conv),
newPages: pages.map(p => conv({ cls: p.cls.replace('dk-', 'fl-'), label: p.label, x: p.x, y: p.y, w: p.w, h: p.h })),
orig: orig.map(conv), fresh: fresh.map(f => conv({ ...f, cls: f.cls.replace('dk-', 'fl-') })), labels: labels.map(conv)
};
}

export const CSS = `@keyframes fl-orig{
0%,10.5%{transform:translate(var(--x1),var(--y1));width:var(--w1);height:var(--h1);opacity:1;box-shadow:none}
13.1%,22.75%{transform:translate(var(--x1),var(--y1));width:var(--w1);height:var(--h1);opacity:1;box-shadow:inset 0 0 0 2px var(--fl-cut)}
29.75%{transform:translate(var(--x3),var(--y3));width:var(--w1);height:var(--h1);opacity:1;box-shadow:inset 0 0 0 2px var(--fl-cut)}
40.25%,47.25%{transform:translate(var(--x4),var(--y4));width:var(--w4);height:var(--h4);opacity:var(--o4);box-shadow:none}
54.25%,96%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:var(--o4);box-shadow:none}
100%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:0;box-shadow:none}
}
@keyframes fl-new1{
0%,59.4%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:0}
60.9%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:1}
71.28%,96%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:1}
100%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:0}
}
@keyframes fl-np1{0%,64.15%{opacity:0}71.28%,96%{opacity:1}100%{opacity:0}}
.fl-new1{animation:fl-new1 16s ease-in-out infinite}
.fl-np1{animation:fl-np1 16s ease-in-out infinite}
@keyframes fl-new2{
0%,66.53%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:0}
68.03%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:1}
78.4%,96%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:1}
100%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:0}
}
@keyframes fl-np2{0%,71.28%{opacity:0}78.4%,96%{opacity:1}100%{opacity:0}}
.fl-new2{animation:fl-new2 16s ease-in-out infinite}
.fl-np2{animation:fl-np2 16s ease-in-out infinite}
@keyframes fl-new3{
0%,73.65%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:0}
75.15%{transform:translate(var(--x6),var(--y6));width:var(--w6);height:var(--h6);opacity:1}
85.53%,96%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:1}
100%{transform:translate(var(--x5),var(--y5));width:var(--w5);height:var(--h5);opacity:0}
}
@keyframes fl-np3{0%,78.4%{opacity:0}85.53%,96%{opacity:1}100%{opacity:0}}
.fl-new3{animation:fl-new3 16s ease-in-out infinite}
.fl-np3{animation:fl-np3 16s ease-in-out infinite}
@keyframes fl-oldpage{0%,22.75%{opacity:1}29.75%,100%{opacity:0}}
@keyframes fl-label{0%,40.25%{opacity:0}43.75%,47.25%{opacity:1}50.75%,100%{opacity:0}}
@keyframes fl-block{0%,50.75%{opacity:0}55.1%,96%{opacity:1}100%{opacity:0}}
.fl-orig{animation:fl-orig 16s ease-in-out infinite}
.fl-oldpage{animation:fl-oldpage 16s ease-in-out infinite}
.fl-label{animation:fl-label 16s ease-in-out infinite}
.fl-block{animation:fl-block 16s ease-in-out infinite}
.fl-wrap{container-type:inline-size;--u:calc(100cqi / 820);position:relative}
.fl-stage{position:relative;width:100%;aspect-ratio:820/380;font-family:'IBM Plex Mono',ui-monospace,monospace}
.fl-stage>div{position:absolute;inset:0;overflow:hidden}
.fl-part{position:absolute;left:0;top:0}
.fl-frame{position:absolute}
.fl-frame>span{position:absolute;left:0;top:calc(-22 * var(--u));display:flex;align-items:center;gap:calc(8 * var(--u));font-size:calc(11 * var(--u));letter-spacing:0.08em;color:var(--fl-ink);white-space:nowrap}
.fl-frame>span::before{content:'';width:0.25em;height:1em;background:var(--fl-mint)}
.fl-label{position:absolute;font-size:calc(11 * var(--u));letter-spacing:0.06em;color:var(--fl-faint);white-space:nowrap;opacity:0}
/* pause: CSS-only checkbox version from the prototype; see BRIEF.md for the button alternative */
.fl-wrap:has(.fl-input:checked) *{animation-play-state:paused !important}
@media (prefers-reduced-motion: reduce){.fl-wrap{display:none}}
`;

export const CSS_THEME = `
.fl-wrap{--fl-ink:#F2F4F7;--fl-faint:#AEB4C0;--fl-mint:#B3EACA;--fl-cut:#B3EACA;--fl-lib:#505668;--fl-libline:#6A7084;--fl-page:#F2F4F7;--fl-design:#E4E6EB;--fl-edge:none}
[data-theme=light] .fl-wrap{--fl-ink:#1E222B;--fl-faint:#5B6172;--fl-mint:#1F7A4D;--fl-lib:#E4E6EB;--fl-libline:#CDD1DA;--fl-page:#FFFFFF;--fl-edge:inset 0 0 0 1px #CDD1DA}
`;

export function html({ label = 'Two served designs are cut into pieces, collected in a library of reusable parts, and assembled into three new pages.' } = {}) {
  const d = data();
  const st = o => Object.entries(o).map(([k, v]) => `${k}: ${v}`).join('; ');
  const frame = (pg, cls, bg, extra = '') => `<div class="fl-frame ${cls}" style="${st({ left: pg.x, top: pg.y, width: pg.w, height: pg.h })}; background: ${bg}; ${extra}"><span>${pg.label}</span></div>`;
  return `<div class="fl-wrap">
<div class="fl-stage" role="img" aria-label="${label}"><div aria-hidden="true">
${d.oldPages.map(p => frame(p, 'fl-oldpage', 'var(--fl-design)', 'box-shadow: var(--fl-edge)')).join('\n')}
${frame({ ...d.block, label: 'LIBRARY' }, 'fl-block', 'var(--fl-lib)', 'box-shadow: inset 0 0 0 1px var(--fl-libline); opacity: 0')}
${d.newPages.map(p => frame(p, p.cls, 'var(--fl-page)', 'box-shadow: var(--fl-edge); opacity: 0')).join('\n')}
${d.orig.map(it => `<span class="fl-part fl-orig" style="background: ${it.bg}; --x1: ${it.x1}; --y1: ${it.y1}; --w1: ${it.w1}; --h1: ${it.h1}; --x3: ${it.x3}; --y3: ${it.y3}; --x4: ${it.x4}; --y4: ${it.y4}; --w4: ${it.w4}; --h4: ${it.h4}; --x6: ${it.x6}; --y6: ${it.y6}; --w6: ${it.w6}; --h6: ${it.h6}; --o4: ${it.o4}; transform: translate(${it.x1}, ${it.y1}); width: ${it.w1}; height: ${it.h1}"></span>`).join('\n')}
${d.fresh.map(it => `<span class="fl-part ${it.cls}" style="background: ${it.bg}; --x6: ${it.x6}; --y6: ${it.y6}; --w6: ${it.w6}; --h6: ${it.h6}; --x5: ${it.x5}; --y5: ${it.y5}; --w5: ${it.w5}; --h5: ${it.h5}; transform: translate(${it.x6}, ${it.y6}); width: ${it.w6}; height: ${it.h6}; opacity: 0"></span>`).join('\n')}
${d.labels.map(l => `<span class="fl-label" style="left: ${l.x}; top: ${l.y}">${l.text}</span>`).join('\n')}
</div></div>
</div>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.stdout.write(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Hero flow demo</title>
<style>body{margin:0;font-family:system-ui}section{padding:40px;max-width:820px}section[data-theme=dark]{background:#3A4150;color:#F2F4F7}section[data-theme=light]{background:#F3F4F6;color:#1E222B}${CSS}${CSS_THEME}</style>
<section data-theme="dark">${html()}</section><section data-theme="light">${html()}</section>
<section data-theme="dark" style="max-width:600px">${html()}</section></html>`);
}
