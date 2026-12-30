// Home page. Content comes from the admin-editable settings / offers / works / faqs.
// Sections alternate between three themes built from the admin colours: ink (dark), paper (light), gold (accent).
import { offices, parcels, site, chip, honeycomb } from './art.js';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ARROW = svg('<path d="M7 17 17 7M8 7h9v9"/>');
const split = (s) => String(s || '').split('|').map((x) => x.trim());
const BOOK = '/book';
// Motion (WebGL hero, pinned sections, scroll effects) is for tablets and desktops without reduced motion.
// Phones never download it: they get the finished artwork, already in the HTML.
const BOOT = `<script>if(matchMedia('(min-width:768px) and (prefers-reduced-motion:no-preference)').matches){document.documentElement.classList.add('js');var g=document.createElement('script');g.src='/hero-gl.js?v=9';g.async=false;document.head.appendChild(g)}</script>`;

export const homeCss = `<style>
:root{--c-bg:var(--bg);--c-txt:var(--txt);--c-acc:var(--acc);--c-surf:var(--surf)}
.t{background:var(--bg);color:var(--txt);--mut:color-mix(in srgb,var(--txt) 70%,var(--bg));--line:color-mix(in srgb,var(--txt) 18%,var(--bg))}
.ink{--bg:var(--c-bg);--txt:var(--c-txt);--hl:var(--c-acc);--on:var(--c-bg)}
.paper{--bg:var(--c-txt);--txt:var(--c-bg);--hl:var(--c-bg);--on:var(--c-txt)}
.gold{--bg:var(--c-acc);--txt:var(--c-bg);--hl:var(--c-bg);--on:var(--c-acc)}
.gold.t{--mut:color-mix(in srgb,var(--txt) 84%,var(--bg));--line:color-mix(in srgb,var(--txt) 30%,var(--bg))}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font-family:var(--fb),system-ui,sans-serif;color:var(--txt);background:var(--bg);-webkit-font-smoothing:antialiased;line-height:1.55;overflow-x:hidden}
a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}ul,ol{list-style:none}
:focus-visible{outline:2px solid var(--hl,var(--acc));outline-offset:3px;border-radius:.2rem}
h1,h2,h3{font-family:var(--fh),var(--fb),sans-serif;font-weight:600;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.sh{width:min(100% - 2.5rem,82rem);margin-inline:auto}
.skip{position:fixed;left:1rem;top:-4rem;z-index:60;background:var(--c-acc);color:var(--c-bg);padding:.7rem 1rem;border-radius:.5rem}.skip:focus{top:1rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.65rem;border:1px solid var(--hl);background:var(--hl);color:var(--on);border-radius:.6rem;padding:.9rem 1.4rem;font-size:1rem;font-weight:600;line-height:1.2;white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
.btn svg{width:1.05rem;height:1.05rem;transition:transform .25s}.btn:hover{background:var(--txt);border-color:var(--txt);color:var(--bg)}.btn:hover svg{transform:translate(2px,-2px)}
.btn.line{background:transparent;border-color:color-mix(in srgb,var(--txt) 45%,transparent);color:var(--txt)}.btn.line:hover{background:var(--txt);border-color:var(--txt);color:var(--bg)}
.paper .btn:not(.line):hover{background:var(--c-acc);border-color:var(--c-acc);color:var(--c-bg)}
.btn.sm{padding:.62rem 1rem;font-size:.9375rem}
/* header: takes the theme of the section under it */
header{position:fixed;inset:0 0 auto;z-index:30;transition:background .25s,color .25s}header.t.top{background:transparent;transition:color .25s}
.hn{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:1rem;height:4.25rem}
.wmk{display:block;height:1.45rem;aspect-ratio:2029/352;background:currentColor;-webkit-mask:url(/logo.svg) center/contain no-repeat;mask:url(/logo.svg) center/contain no-repeat}
.hn>a{justify-self:start}.hr{display:flex;justify-content:flex-end;gap:.5rem}
.cn{display:flex;gap:2rem;font-weight:500}.cn a{padding:.4rem 0;border-bottom:2px solid transparent;transition:border-color .2s}.cn a:hover{border-color:var(--hl)}.cn{transition:opacity .2s}@media(min-width:901px){.mid .cn{opacity:0;pointer-events:none}}
.mb{display:none;width:2.6rem;height:2.6rem;border-radius:.6rem;border:1px solid color-mix(in srgb,var(--txt) 45%,transparent);place-items:center}.mb svg{width:1.2rem;height:1.2rem}
/* hero: pinned while the block grows and becomes the next section */
.hero{position:relative;height:100svh}.js .hero{height:200svh}
.hv{position:sticky;top:0;height:100svh;min-height:34rem;overflow:hidden;isolation:isolate;touch-action:pan-y}
#hgl{position:absolute;inset:0;width:100%;height:100%;display:block;z-index:-1;opacity:0;transition:opacity .4s}.gl-on #hgl{opacity:1}
.hi{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:4.75rem 2.6vw 1.5rem}
.hh{margin:auto 0;font-family:var(--fh),var(--fb),sans-serif;font-weight:600;font-size:min(13.3vw,30svh);line-height:.9;letter-spacing:-.06em}.hh span{display:block;padding-bottom:.06em}.hh span+span{text-align:right}
.hb{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:1.5rem 3rem}.hb p{max-width:32rem;font-size:clamp(1.0625rem,1.4vw,1.3125rem);line-height:1.45;text-wrap:balance}.ac{display:flex;flex-wrap:wrap;gap:.75rem}
.hi .btn.line:not(:hover){background:var(--bg)}
.inv{position:absolute;inset:0;pointer-events:none;color:var(--txt);clip-path:polygon(0 0,0 0,0 0);--k:calc(var(--z,0)*100%);
background:conic-gradient(from var(--ca,0deg) at var(--cx,50%) var(--cy,50%),color-mix(in srgb,var(--bg) var(--k),color-mix(in srgb,var(--c-acc) 80%,#fff)) 0 120deg,color-mix(in srgb,var(--bg) var(--k),var(--c-acc)) 0 240deg,color-mix(in srgb,var(--bg) var(--k),color-mix(in srgb,var(--c-acc) 84%,#7a3d00)) 0)}
.inv .btn.line{background:transparent}html:not(.js) :is(.inv,.hlab,#hgl){display:none}
.hh{position:relative}.a-hc{position:absolute;z-index:-1;right:-4vw;top:-9vw;width:26vw;pointer-events:none}.js .a-hc{display:none}.a-hc .hf{fill:var(--c-acc)}.a-hc .hs{fill:none;stroke:var(--c-acc);stroke-width:1.4}.a-hc .c1{fill:color-mix(in srgb,var(--c-acc) 78%,#fff)}.a-hc .c2{fill:var(--c-acc)}.a-hc .c3{fill:color-mix(in srgb,var(--c-acc) 84%,#7a3d00)}
.hlab{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .6s .3s}.gl-on .hlab{opacity:1}
.hlab span{position:absolute;left:0;top:0;margin-top:-1rem;white-space:nowrap;font-size:.875rem;font-weight:500;line-height:1;padding:.5rem .7rem;border-radius:.4rem;background:var(--bg)}
.hlab em{font-style:normal;font-weight:700;color:var(--hl);font-variant-numeric:tabular-nums;margin-left:.45rem}
/* sections */
.pad{padding:clamp(4.5rem,9vw,8.5rem) 0}
h2.big{font-size:clamp(2.3rem,5.4vw,5rem)}h2.big.flip{color:var(--mut)}h2.big.flip span{color:var(--txt)}
.sm{font-family:var(--fh),var(--fb),sans-serif;font-weight:600;letter-spacing:-.035em;line-height:1.08;font-size:clamp(2.1rem,5.6vw,5.4rem);text-wrap:pretty}
.sm .chip{display:inline-block;height:.86em;width:auto;margin:0 .06em 0 .14em;vertical-align:-.13em}.sm i{font-style:normal;color:var(--mut)}.sm i.m{color:var(--txt)}.js .sm i{opacity:.2}
/* drawings */
.art{display:block;overflow:visible}.art .t{fill:var(--at)}.art .l{fill:var(--al)}.art .r{fill:var(--ar)}.art .wi{fill:var(--aw)}.art .li,.art .tp{fill:var(--c-acc)}.art .lb{fill:var(--c-bg)}
.art .gr .t{fill:var(--gt)}.art .gr .l,.art .gr .r{fill:var(--gs)}
.f{--q:clamp(0,(var(--p,1) - var(--s))*5,1);opacity:var(--q);transform:translateY(calc((var(--q) - 1)*130px - var(--n)*var(--e,0px)));transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.chip,.a-off,.a-site{--at:color-mix(in srgb,var(--c-bg) 62%,var(--c-txt));--al:color-mix(in srgb,var(--c-bg) 86%,var(--c-txt));--ar:var(--c-bg);--aw:color-mix(in srgb,var(--c-bg) 66%,var(--c-txt))}
.chip .tp{fill:var(--c-txt)!important}
/* services: full-screen panels that stack over each other */
.svh{padding-bottom:clamp(2.5rem,5vw,4.5rem)!important}
.sv{position:sticky;top:4.25rem;display:grid;grid-template-columns:1fr 1fr;min-height:calc(100svh - 4.25rem)}
.sv:after{content:"";position:absolute;inset:0;background:var(--c-bg);opacity:calc(var(--c,0)*.55);pointer-events:none}
.sx{display:flex;flex-direction:column;justify-content:space-between;gap:2rem;padding:clamp(1.5rem,3vw,3.25rem) clamp(1.25rem,3vw,3.5rem) clamp(1.5rem,3vw,3rem) max(1.25rem,calc((100vw - 82rem)/2))}
.sx h3{font-size:clamp(2.6rem,5.6vw,5.5rem);line-height:.96;letter-spacing:-.045em}.sx .ds{margin-top:1.1rem;max-width:32rem;font-size:1.1875rem;color:var(--mut)}
.sx li{padding:.62rem 0;border-top:1px solid var(--line);font-weight:500}.sx .btn{margin-top:1.5rem}
.sa{display:grid;place-items:center;overflow:hidden;padding:2.5rem;min-width:0}.sa .art{width:min(100%,36rem);height:auto;max-height:calc(100svh - 10rem)}
.sa.k0{background:var(--c-acc);--gt:color-mix(in srgb,var(--c-acc) 82%,var(--c-bg));--gs:color-mix(in srgb,var(--c-acc) 62%,var(--c-bg))}
.sa.k1{background:var(--c-surf);--at:var(--c-txt);--al:color-mix(in srgb,var(--c-txt) 80%,var(--c-bg));--ar:color-mix(in srgb,var(--c-txt) 60%,var(--c-bg));--gt:color-mix(in srgb,var(--c-surf) 86%,var(--c-txt));--gs:color-mix(in srgb,var(--c-surf) 70%,#000)}
@media(hover:hover){.sa:hover{--e:9px}}
/* process: a pinned site that gets built by the scroll (--w runs 0 to 4) */
.pc{position:relative}.pc.t{background:color-mix(in srgb,var(--c-bg) var(--nt,0%),var(--c-acc));--gt:color-mix(in srgb,var(--c-surf) var(--nt,0%),color-mix(in srgb,var(--c-acc) 80%,var(--c-bg)));--gs:color-mix(in srgb,#060a18 var(--nt,0%),color-mix(in srgb,var(--c-acc) 58%,var(--c-bg)))}
.pc.night{--txt:var(--c-txt);--bg:var(--c-bg);--mut:color-mix(in srgb,var(--c-txt) 72%,var(--c-bg));--hl:var(--c-acc)}
.js .pc{height:520svh}.pv{padding:clamp(4.5rem,9vw,8.5rem) 0}
.js .pv{position:sticky;top:0;height:100svh;min-height:34rem;overflow:hidden;padding:0}
.pv .sh{position:relative;height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:6.25rem 0 2rem;z-index:1}
.pc h2{font-size:clamp(1.5rem,2.2vw,2.1rem);letter-spacing:-.03em}
.pc .a-site{position:absolute;right:max(-2vw,calc((100vw - 96rem)/2));top:50%;transform:translateY(-50%);width:min(56vw,92svh);height:auto;--at:color-mix(in srgb,var(--c-bg) 58%,var(--c-txt));--al:color-mix(in srgb,var(--c-bg) calc(86% - var(--nt,0%)*.12),var(--c-txt));--ar:color-mix(in srgb,var(--c-bg) calc(100% - var(--nt,0%)*.12),var(--c-txt))}
.q{--q:clamp(0,(var(--w,4) - var(--s))*4,1);opacity:var(--q)}
.a-site .gd{fill:none;stroke:var(--txt);stroke-width:1;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--q));opacity:.45}
.a-site .ft{fill:color-mix(in srgb,var(--c-txt) 55%,transparent);stroke:var(--c-bg);stroke-width:2.5;stroke-dasharray:8 6}.a-site .fo{opacity:calc(var(--q)*clamp(0,(2.6 - var(--w,4))*2,1))}
.a-site .wr{fill:color-mix(in srgb,var(--c-txt) 14%,transparent);stroke:var(--c-bg);stroke-width:1.8;stroke-linejoin:round}.a-site .wf{opacity:calc(var(--q)*clamp(0,(3 - var(--w,4))*4,1));transform:translateY(calc((1 - var(--q))*34px))}
.a-site .fl{transform:translateY(calc((var(--q) - 1)*110px))}
.ps{position:relative}.ps li+li{margin-top:1.5rem}.js .ps li+li{margin-top:0}
.ps h3{font-size:clamp(3.4rem,10vw,10.5rem);line-height:.92;letter-spacing:-.06em}.ps p{margin-top:1rem;max-width:23rem;font-size:clamp(1.0625rem,1.4vw,1.3125rem);line-height:1.45;color:var(--mut)}
.js .ps{height:clamp(12rem,24vw,21rem)}.js .ps li{position:absolute;left:0;top:0;opacity:0;transform:translateY(3rem);transition:opacity .3s,transform .5s cubic-bezier(.2,.8,.2,1)}.js .ps li.past{transform:translateY(-3rem)}.js .ps li.on{opacity:1;transform:none}
.pb{display:none}.js .pb{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem}.pb button{position:relative;padding-top:.9rem;text-align:left;font-weight:600;color:var(--mut)}.pb .on{color:var(--txt)}
.pb button:before,.pb button:after{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:currentColor;opacity:.3}.pb button:after{opacity:1;background:var(--txt);transform-origin:0 0;transform:scaleX(clamp(0,var(--w,0) - var(--i),1))}
/* faq */
.fqg{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(2rem,6vw,6rem);align-items:start}.fqh{position:sticky;top:7rem}
.fq{border-top:1px solid var(--line)}.fq details{border-bottom:1px solid var(--line)}.fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:1.5rem;align-items:center;padding:1.35rem 0;font-size:clamp(1.125rem,1.5vw,1.3125rem);font-weight:600;letter-spacing:-.01em}
.fq summary::-webkit-details-marker{display:none}.fq summary svg{width:1.3rem;height:1.3rem;flex:none;transition:transform .25s}.fq details[open] summary svg{transform:rotate(45deg)}
.fq p{padding:0 2.5rem 1.5rem 0;max-width:42rem;color:var(--mut);font-size:1.0625rem}
/* call to action: the two lines slide together */
.cta{overflow:hidden}.cta h2{font-size:clamp(2.75rem,10.4vw,11rem);line-height:.95;letter-spacing:-.055em}.cta h2 span{display:block;width:fit-content;max-width:100%;transform:translateX(calc(var(--m,0)*20vw))}.cta h2 span+span{margin-left:auto;color:var(--hl);transform:translateX(calc(var(--m,0)*-20vw))}
.cb{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:2rem;margin-top:clamp(2rem,4.5vw,4rem)}.cb p{max-width:34rem;font-size:1.1875rem;color:var(--mut)}
/* portfolio: sticky index that follows the scrolling visuals */
.pad.pf{padding-bottom:0}.mkw{overflow:hidden}
.mk{font-size:clamp(3.6rem,16vw,18rem);line-height:.98;letter-spacing:-.06em;white-space:nowrap;padding:0 1.25rem .08em;width:max-content;transform:translateX(calc(var(--m,0)*100vw))}
.pfg{display:grid;grid-template-columns:minmax(16rem,25rem) 1fr;gap:clamp(2rem,5vw,5rem)}
.pfs{position:sticky;top:0;height:100svh;display:flex;flex-direction:column;justify-content:space-between;padding:7rem 0 4rem}
.pfn{font-family:var(--fh),var(--fb);font-weight:600;font-size:clamp(5rem,9vw,8.5rem);line-height:1;letter-spacing:-.05em}
.pfn b{position:relative;display:inline-block;overflow:hidden;height:1em;padding-right:.08em;font-weight:inherit}.pfn b span{display:block;transition:transform .6s cubic-bezier(.7,0,.2,1)}.pfn b span.out{position:absolute;inset:0}
.pfi{display:grid;gap:.1rem;margin-top:1.25rem}.pfi button{display:flex;align-items:center;gap:.65rem;padding:.3rem 0;color:var(--mut);text-align:left;transition:color .3s}.pfi button:before{content:"";width:.6rem;height:2px;background:currentColor;transition:width .35s}
.pfi .on button{color:var(--txt);font-weight:600}.pfi .on button:before{width:1.5rem}
.pfm h3{font-size:clamp(1.9rem,3vw,2.8rem)}.pfm p{margin-top:.6rem;max-width:22rem;color:var(--mut)}.pfm small{display:block;margin-top:.8rem;font-size:.9375rem;color:var(--mut)}
.pfm.sw{animation:sw .5s cubic-bezier(.2,.8,.2,1)}@keyframes sw{from{opacity:0;transform:translateY(12px)}}
.pfl{display:grid;gap:14vh;padding:7rem 0 12vh}.pfc{display:block}
.pfc figure{position:relative;aspect-ratio:4/3;border-radius:.75rem;overflow:hidden;background:var(--c-bg);clip-path:inset(calc(var(--p,0)*6%) calc(var(--p,0)*8%) round .75rem)}
.pfc img,.mock{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(calc(1 + var(--p,0)*.12))}
.pfc .go{position:absolute;right:1.25rem;bottom:1.25rem;z-index:2;opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}.pfc:hover .go,.pfc:focus-visible .go{opacity:1;transform:none}.pfc .cap{display:none}
.smp{position:absolute;left:9.5%;top:8.5%;z-index:2;font-size:.875rem;font-weight:600;padding:.3rem .65rem;border-radius:.4rem;background:var(--c-txt);color:var(--c-bg)}
.mock{display:grid;place-items:center;background:var(--mb)}.mock .bw{width:76%;aspect-ratio:16/10;border-radius:.6rem;background:#fff;overflow:hidden;box-shadow:0 1.5rem 3.5rem -1rem rgba(5,9,24,.55)}
.mock .tb{display:flex;gap:.3rem;padding:.6rem .7rem;background:#e9e6de}.mock .tb i{width:.5rem;height:.5rem;border-radius:50%;background:#c3beb2}
.mock .pg{padding:5% 7%;display:grid;gap:.65rem}.mock .h{height:1rem;width:60%;border-radius:.2rem;background:var(--c-bg)}.mock .h.s{width:38%}.mock .l{height:.42rem;width:50%;border-radius:.2rem;background:#cfcabd}
.mock .bt{width:21%;height:1.25rem;border-radius:.25rem;background:var(--c-acc)}.mock .cs{display:grid;grid-template-columns:repeat(var(--c,3),1fr);gap:.55rem;margin-top:.5rem}.mock .cs b{aspect-ratio:var(--a,1.2);border-radius:.3rem;background:color-mix(in srgb,var(--c-bg) 16%,#fff)}.mock .cs b:first-child{background:color-mix(in srgb,var(--c-acc) 55%,#fff)}
/* footer */
.ft.ink{position:relative;z-index:2;--bg:color-mix(in srgb,var(--c-bg) 68%,#000);padding:clamp(3.5rem,7vw,5.5rem) 0 1.75rem}
.ftg{display:grid;grid-template-columns:1.7fr .6fr .6fr;gap:2.5rem}
.fe{font-family:var(--fh),var(--fb);font-size:clamp(1.5rem,3.2vw,2.75rem);font-weight:600;letter-spacing:-.035em;color:var(--hl);text-decoration:underline transparent;text-underline-offset:.18em;text-decoration-thickness:2px;transition:text-decoration-color .2s}.fe:hover{text-decoration-color:var(--hl)}
.fc p{margin-top:1rem;max-width:27rem;color:var(--mut)}.fp{display:block;margin-top:.5rem;font-size:1.25rem;font-weight:600}
.fl b{font-weight:600}.fl ul{margin-top:.6rem}.fl li a{display:inline-flex;align-items:center;gap:.35rem;padding:.28rem 0;color:var(--mut);transition:color .2s}.fl li a:hover{color:var(--txt)}.fl svg{width:.8rem;height:.8rem}
.fb{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.75rem 1.5rem;margin-top:clamp(2.5rem,5vw,4.5rem);padding-top:1.25rem;border-top:1px solid var(--line);font-size:.9375rem;color:var(--mut)}.fb div{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem}.fb a:hover,.fb button:hover{color:var(--txt)}
.fbd{position:relative;height:clamp(8rem,23vw,25rem);clip-path:inset(0)}.fbi{position:fixed;left:0;right:0;bottom:0;height:clamp(8rem,23vw,25rem);display:grid;align-items:center}
.fbi .wmk{width:100%;height:auto}
/* cookie notice */
.ck{position:fixed;left:1rem;bottom:1rem;z-index:50;max-width:25rem;padding:1.15rem;border-radius:.75rem;font-size:.9375rem;box-shadow:0 1rem 3rem -.75rem rgba(0,0,0,.6)}.ck[hidden]{display:none}.ck p{margin-bottom:.9rem}.ck p a{text-decoration:underline}.ck div{display:flex;gap:.5rem}
@media(max-width:900px){
.hn{grid-template-columns:1fr auto;height:4rem}.mb{display:grid}
.cn{position:absolute;left:0;right:0;top:100%;flex-direction:column;gap:0;padding:.25rem 1.25rem 1.25rem;background:var(--bg);display:none;font-size:1.375rem;font-weight:600}.open .cn{display:flex}.cn a{padding:.85rem 0;border-bottom:1px solid var(--line)}
header.t.top.open{background:var(--bg)}
.hh{font-size:min(20.5vw,15svh);line-height:.92;margin:auto 0}.hh span+span{text-align:left}.hi{padding:4.5rem 1.25rem 1.25rem}.a-hc{width:min(92vw,68svh);right:-24vw;top:50%;transform:translateY(-63.5%)}.hlab span{font-size:.75rem;padding:.35rem .45rem;margin-top:-.75rem}.fqg{grid-template-columns:1fr}.fqh{position:static}
.sv{position:relative;top:0;grid-template-columns:1fr;min-height:0}.sv:after{display:none}.sa{order:-1;padding:2rem 1.25rem}.sa .art{width:min(100%,22rem)}.sx{padding:1.75rem 1.25rem 2.25rem}
.pc .a-site{right:auto;left:50%;top:5.5rem;transform:translateX(-50%);width:min(112vw,54svh)}.pv .sh{padding:5rem 0 1.25rem}.js .ps{margin-top:auto;height:10.5rem}.ps h3{font-size:clamp(3.4rem,17vw,6rem)}.ps p{margin-top:.5rem}.pb button{font-size:.9375rem}
.pad.pf{padding-bottom:4.5rem}.pfg{grid-template-columns:minmax(0,1fr)}.pfs{display:none}.pfl{gap:3rem;padding:2.25rem 0 0}.pfc figure{clip-path:none}.pfc img,.mock{transform:none}.pfc .go{display:none}
.pfc .cap{display:block;margin-top:1rem}.cap b{display:block;font-family:var(--fh),var(--fb);font-size:1.625rem;letter-spacing:-.03em}.cap span,.cap small{display:block;font-size:1rem;color:var(--mut)}.cap small{margin-top:.2rem;font-size:.9375rem}
.ftg{grid-template-columns:1fr 1fr}.fc{grid-column:1/-1}.ck{right:1rem}}
@media(max-height:680px) and (min-width:901px){.sv{position:relative;top:0}.sv:after{display:none}}
@media(max-width:900px){html:not(.js) .pv{padding:4.5rem 0}html:not(.js) .pv .sh{height:auto;padding:0;display:block}html:not(.js) .pc h2{font-size:clamp(2.4rem,11vw,4rem);line-height:1}html:not(.js) .pc{overflow:hidden}html:not(.js) .pc .a-site{position:static;display:block;transform:none;width:100%;max-width:34rem;margin:0 auto 2rem;padding:0 1.25rem}html:not(.js) .ps{margin-top:2rem}html:not(.js) .ps li+li{margin-top:0}html:not(.js) .ps li{padding:1.1rem 0;border-top:1px solid color-mix(in srgb,var(--txt) 28%,transparent)}html:not(.js) .ps h3{font-size:2rem;line-height:1.05;letter-spacing:-.04em}html:not(.js) .ps p{margin-top:.35rem}}
html:not(.js) .fbi{position:absolute}@media(max-width:360px){h2.mk{font-size:3.1rem}}
@media(max-width:480px){.hi .btn{padding-inline:1.05rem}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
</style>`;

const words = (text, cls) => String(text || '').split(/\s+/).filter(Boolean).map((w) => `<i${cls ? ` class="${cls}"` : ''}>${esc(w)}${/^websites?\b/i.test(w) ? chip('site') : /^stores?\b/i.test(w) ? chip('store') : ''}</i> `).join('');

// Shown on localhost only, so the section can be previewed before real projects are added in Admin > Portfolio.
const SAMPLES = [
  { name: 'Sample corporate site', category: 'Corporate website', year: '2026', desc: 'Placeholder. Add your real projects in Admin, Portfolio.' },
  { name: 'Sample online store', category: 'Ecommerce store', year: '2026', desc: 'Placeholder. Add your real projects in Admin, Portfolio.' },
  { name: 'Sample service site', category: 'Corporate website', year: '2026', desc: 'Placeholder. Add your real projects in Admin, Portfolio.' },
];
function mock(i) {
  const cards = ['<div class="cs"><b></b><b></b><b></b></div>', '<div class="cs" style="--c:4;--a:.8"><b></b><b></b><b></b><b></b></div>', '<div class="cs" style="--c:2;--a:2.2"><b></b><b></b></div>'][i % 3];
  return `<div class="mock" style="--mb:${['var(--c-bg)', 'var(--c-acc)', 'color-mix(in srgb,var(--c-bg) 72%,var(--c-txt))'][i % 3]}"><div class="bw"><div class="tb"><i></i><i></i><i></i></div><div class="pg"><div class="h"></div><div class="h s"></div><div class="l"></div><div class="bt"></div>${cards}</div></div></div>`;
}
const worksOf = (c, preview) => { const l = (c.works || []).filter((w) => w && w.name); return l.length ? l : preview ? SAMPLES : []; };
function portfolio(list) {
  if (!list.length) return '';
  const cat = (w) => esc([w.category, w.year].filter(Boolean).join(', '));
  const items = list.map((w, i) => {
    const ext = /^https?:\/\//.test(w.url || '');
    const vis = /^(https?:\/\/|\/)[^\s"'<>]+$/.test(w.image || '') ? `<img src="${esc(w.image)}" alt="${esc([w.name, w.category].filter(Boolean).join(', '))}" loading="lazy" decoding="async">` : mock(i);
    return `<a class="pfc" href="${ext ? esc(w.url) : BOOK}"${ext ? ' target="_blank" rel="noopener"' : ''} data-n="${esc(w.name)}" data-d="${esc(w.desc || '')}" data-c="${cat(w)}"><figure>${list === SAMPLES ? '<span class="smp">Sample</span>' : ''}${vis}<span class="go btn sm">${ext ? 'Visit site' : 'Start a project like this'}${ARROW}</span></figure><div class="cap"><b>${esc(w.name)}</b><span>${esc(w.desc || '')}</span><small>${cat(w)}</small></div></a>`;
  }).join('');
  const f = list[0];
  return `<section class="t paper pad pf" id="work" data-t="paper"><div class="mkw"><h2 class="mk">Latest work</h2></div>
<div class="sh pfg"><aside class="pfs"><div><div class="pfn" aria-hidden="true"><b><span>01</span></b></div><ol class="pfi">${list.map((w, i) => `<li${i ? '' : ' class="on"'}><button type="button">${esc(w.name)}</button></li>`).join('')}</ol></div>
<div class="pfm"><h3>${esc(f.name)}</h3><p>${esc(f.desc || '')}</p><small>${cat(f)}</small></div></aside>
<div class="pfl">${items}</div></div></section>`;
}

export function homeBody(c, preview) {
  const S = c.settings, H = S.hero || {}, A = S.about || {}, F = S.footer || {}, B = S.brand || {};
  const name = (S.geo || {}).name || 'WeBringLeads', email = B.email || '', phone = (S.geo || {}).phone || '';
  const lines = H.lines && H.lines.length ? H.lines : ['Websites that', 'bring you leads.'];
  const list = worksOf(c, preview), book = esc(H.cta1 || 'Book a call');
  const offers = (c.offers || []).map((o, i) => `<article class="sv t ${i % 2 ? 'gold' : 'paper'}" id="${esc(o.slug || 'offer-' + i)}"><div class="sx"><div><h3>${esc(o.title)}</h3><p class="ds">${esc(o.desc)}</p></div>
<div><ul>${(o.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="${BOOK}?for=${esc(o.slug || '')}">${esc(o.cta || 'Book a call')}${ARROW}</a></div></div><div class="sa k${i % 2}">${i % 2 ? parcels() : offices()}</div></article>`).join('');
  const st = (S.process || []).map(split);
  const steps = st.map(([t, d], i) => `<li${i ? '' : ' class="on"'}><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('');
  const faqs = (c.faqs || []).map((f) => `<details><summary>${esc(f.q)}${svg('<path d="M12 5v14M5 12h14"/>')}</summary><p>${esc(f.a)}</p></details>`).join('');
  const soc = Object.entries(S.social || {}).filter(([, v]) => /^https?:\/\//.test(v || '')).map(([k, v]) => `<li><a href="${esc(v)}" target="_blank" rel="noopener">${esc({ x: 'X / Twitter', behance: 'Behance', dribbble: 'Dribbble', linkedin: 'LinkedIn', instagram: 'Instagram' }[k] || k)}${ARROW}</a></li>`).join('');
  const cta = F.cta && F.cta.length ? F.cta : ['Have a project in mind?', "Let's talk."];
  // drawn twice: the copy has inverted colours and shows only inside the moving block
  const hero = (copy) => { const t = copy ? 'div' : 'h1', a = (h, c, x) => (copy ? `<span class="${c}">${x}</span>` : `<a class="${c}" href="${h}">${x}</a>`);
    return `<div class="hi"><${t} class="hh">${copy ? '' : honeycomb()}${lines.map((l) => `<span>${esc(l)}</span>`).join(' ')}</${t}><div class="hb"><p>${esc(H.sub || '')}</p><div class="ac">${a(BOOK, 'btn', book + ARROW)}${a('#services', 'btn line', esc(H.cta2 || 'See our services'))}</div></div></div>`; };
  const nav = `<a href="#services">Services</a>${list.length ? '<a href="#work">Work</a>' : ''}<a href="#process">Process</a><a href="#faq">FAQ</a><a href="/blog">Blog</a>`;
  return `${BOOT}<a class="skip" href="#main">Skip to content</a>
<header class="t ink top" id="hd"><div class="sh hn"><a href="/" aria-label="${esc(name)} home"><span class="wmk"></span></a>
<nav class="cn" id="nav" aria-label="Main">${nav}</nav>
<div class="hr"><a class="btn sm" href="${BOOK}">${book}</a><button class="mb" id="mb" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav">${svg('<path d="M4 8h16M4 16h16"/>')}</button></div></div></header>
<main id="main">
<section class="hero t ink" id="home" data-t="ink"><div class="hv" id="hv"><canvas id="hgl" aria-hidden="true"></canvas>
<div class="hlab" aria-hidden="true"><span data-l="n0">Enquiry<em>0</em></span><span data-l="n1">Call booked<em>0</em></span><span data-l="n2">Order<em>0</em></span></div>
${hero(0)}<div class="inv paper" id="inv" aria-hidden="true">${hero(1)}</div></div></section>
<section class="t paper pad" id="about" data-t="paper"><div class="sh"><p class="sm" id="sm">${words(A.lead)}${words(A.muted, 'm')}</p></div></section>
<section class="t ink" id="services" data-t="ink"><div class="sh pad svh"><h2 class="big flip">Two ways we bring you <span>leads and sales.</span></h2></div>${offers}</section>
${portfolio(list)}
<section class="t gold pc" id="process" data-t="gold"><div class="pv">${site()}<div class="sh"><h2>How we work</h2><ol class="ps">${steps}</ol>
<div class="pb" style="grid-template-columns:repeat(${st.length || 1},1fr)">${st.map(([t], i) => `<button type="button" style="--i:${i}"${i ? '' : ' class="on"'}>${esc(t)}</button>`).join('')}</div></div></div></section>
<section class="t paper pad" id="faq" data-t="paper"><div class="sh fqg"><h2 class="big fqh">Questions, answered</h2><div class="fq">${faqs}</div></div></section>
<section class="t ink pad cta" id="contact" data-t="ink"><div class="sh"><h2>${cta.slice(0, 2).map((l) => `<span>${esc(l)}</span>`).join(' ')}</h2>
<div class="cb"><p>Tell us about your business on a short, free call. You leave with a clear plan for your corporate website or ecommerce store.</p><div class="ac"><a class="btn" href="${BOOK}">${book}${ARROW}</a>${email ? `<a class="btn line" href="mailto:${esc(email)}">Email us</a>` : ''}</div></div></div></section>
</main>
<footer class="ft t ink" data-t="ink"><div class="sh ftg"><div class="fc">${email ? `<a class="fe" href="mailto:${esc(email)}">${esc(email)}</a>` : ''}${phone ? `<a class="fp" href="tel:${esc(phone.replace(/[^+\d]/g, ''))}">${esc(phone)}</a>` : ''}<p>${esc(B.tagline || '')}</p></div>
<div class="fl"><b>Site</b><ul>${nav.replace(/<a /g, '<li><a ').replace(/<\/a>/g, '</a></li>')}</ul></div>${soc ? `<div class="fl"><b>Follow</b><ul>${soc}</ul></div>` : `<div class="fl"><b>Start</b><ul><li><a href="${BOOK}">Book a call</a></li>${email ? `<li><a href="mailto:${esc(email)}">Email us</a></li>` : ''}</ul></div>`}</div>
<div class="sh fb"><span>© ${new Date().getFullYear()} ${esc(name)}</span><div><a href="/privacy">Privacy policy</a><a href="/terms">Terms</a><button id="cks" type="button">Cookie settings</button></div></div></footer>
<div class="fbd t gold" aria-hidden="true"><div class="fbi t gold"><div class="sh"><span class="wmk"></span></div></div></div>
<div class="ck t paper" id="ck" role="dialog" aria-label="Privacy and cookies" hidden><p id="ckt"></p><div><button class="btn sm line" id="cke" type="button">Essential only</button><button class="btn sm" id="cka" type="button">Accept all</button></div></div>`;
}

export function homeJs(c) {
  const S = c.settings;
  const cfg = JSON.stringify({ ga: (S.seo || {}).ga || '', ck: S.cookieText || '' }).replace(/</g, '\\u003c');
  return `<script>(function(){var C=${cfg};
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))},RM=!document.documentElement.classList.contains('js');
/* header: theme of the section underneath, mobile menu */
var hd=$('#hd'),mb=$('#mb'),secs=all('[data-t]'),sm=$('#sm'),ws=all('#sm i');
function menu(o){hd.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){menu(!hd.classList.contains('open'))};all('#nav a').forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
/* portfolio */
var cards=all('.pfc'),pn=$('.pfn b'),pm=$('.pfm'),lis=all('.pfi li'),cur=0;
function setP(i){if(i===cur||!pn)return;var dir=i>cur?100:-100,k=cards[i].dataset,old=pn.lastElementChild,nw=document.createElement('span');cur=i;
while(pn.children.length>1)pn.firstElementChild.remove();nw.textContent=('0'+(i+1)).slice(-2);nw.style.transform='translateY('+dir+'%)';old.className='out';pn.appendChild(nw);void nw.offsetWidth;old.style.transform='translateY('+(-dir)+'%)';nw.style.transform='';
pm.children[0].textContent=k.n;pm.children[1].textContent=k.d;pm.children[2].textContent=k.c;pm.classList.remove('sw');void pm.offsetWidth;pm.classList.add('sw');lis.forEach(function(l,j){l.classList.toggle('on',j===i)})}
lis.forEach(function(l,k){l.firstElementChild.onclick=function(){cards[k].scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}});
/* process: scroll position drives the build */
var pc=$('#process'),pl=all('.ps li'),pbs=all('.pb button'),pi=0,pn4=pl.length||1;
pbs.forEach(function(b,k){b.onclick=function(){scrollTo({top:pc.offsetTop+(pc.offsetHeight-innerHeight)*(k+.72)/pn4,behavior:'smooth'})}});
function build(vh){var r=pc.getBoundingClientRect();if(r.top>vh||r.bottom<0)return;var p=lim(-r.top/(r.height-vh),0,1),en=lim(1-r.top/vh,0,1)*.3,w=Math.min(4,en+p*3.8),i=Math.min(pn4-1,Math.floor(w*pn4/4)),nt=lim((w-3.02)/.3,0,1);
pc.style.setProperty('--w',w.toFixed(3));pc.style.setProperty('--nt',(nt*100).toFixed(1)+'%');pc.classList.toggle('night',nt>.45);pc.dataset.t=nt>.45?'ink':'gold';
if(i!==pi){pi=i;pl.forEach(function(l,k){l.classList.toggle('on',k===i);l.classList.toggle('past',k<i)});pbs.forEach(function(l,k){l.classList.toggle('on',k===i)})}}
var sv=all('.sv'),mk=$('.mk'),ct=$('.cta'),lim=function(v,a,b){return Math.min(b,Math.max(a,v))};
/* one scroll loop for everything that follows the scroll */
var raf=0;function tick(){raf=0;var vh=innerHeight,i,r;if(!RM)build(vh);
for(i=secs.length;i--;)if(secs[i].getBoundingClientRect().top<=34)break;i=Math.max(0,i);var pin=secs[0].offsetHeight-vh,th=secs[i].dataset.t;if(i===0&&pin>0&&scrollY>pin*.62)th='paper';hd.classList.remove('ink','paper','gold');hd.classList.add(th);r=pc.getBoundingClientRect();hd.classList.toggle('top',scrollY<Math.max(24,pin)||(!RM&&r.top<=0&&r.bottom>=vh));hd.classList.toggle('mid',i===0&&scrollY>pin*.33&&scrollY<pin*.62);
if(!RM){r=sm.getBoundingClientRect();var t=(vh*.82-r.top)/(r.height+vh*.3),n=ws.length;if(t>-.2&&t<1.4)ws.forEach(function(w,k){w.style.opacity=(.2+.8*Math.min(1,Math.max(0,(t-k/n*.8)/.2))).toFixed(2)})}
if(!RM){sv.forEach(function(el,k){r=el.getBoundingClientRect();el.style.setProperty('--p',lim((vh*.8-r.top)/(vh*.75),0,1).toFixed(3));var nx=sv[k+1];if(nx)el.style.setProperty('--c',lim(1-(nx.getBoundingClientRect().top-68)/(vh-68),0,1).toFixed(3))});
if(mk){r=mk.parentNode.getBoundingClientRect();mk.style.setProperty('--m',(lim((r.top+r.height)/(vh+r.height),0,1)*-.16+.16).toFixed(4))}
r=ct.getBoundingClientRect();ct.style.setProperty('--m',lim((r.top-vh*.25)/(vh*.75),0,1).toFixed(4))}
if(cards.length){var best=0,bd=1e9;cards.forEach(function(c,k){r=c.getBoundingClientRect();var d=Math.abs(r.top+r.height/2-vh/2);if(d<bd){bd=d;best=k}if(!RM)c.style.setProperty('--p',Math.min(1,Math.max(0,(r.top-vh*.35)/(vh*.6))).toFixed(3))});setP(best)}}
function q(){if(!raf)raf=requestAnimationFrame(tick)}addEventListener('scroll',q,{passive:true});addEventListener('resize',q);tick();
/* cookie choice: analytics loads only after consent */
function ga(id){if(!id||window.__ga)return;window.__ga=1;var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id)}
var ck=$('#ck'),v=null;$('#ckt').innerHTML=(C.ck||'We use essential storage to remember your choices. With your consent we also use analytics. Read our Privacy Policy.').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace('Privacy Policy','<a href="/privacy">Privacy Policy</a>');
function set(x){try{localStorage.setItem('ck',x)}catch(e){}ck.hidden=true;if(x==='all')ga(C.ga)}
$('#cke').onclick=function(){set('ess')};$('#cka').onclick=function(){set('all')};$('#cks').onclick=function(){ck.hidden=false};
try{v=localStorage.getItem('ck')}catch(e){}if(!v)ck.hidden=false;else if(v==='all')ga(C.ga);
})()</script>`;
}
