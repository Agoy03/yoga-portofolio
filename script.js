/* ==========================================================
   Portofolio Yoga Dwi Pamungkas
   Gaya: profesional, tenang, dan mudah dibaca.
   Palet: putih keabuan, biru tua sebagai aksen.
   ========================================================== */

:root{
  --bg:#f6f7f9;
  --alt:#edf0f4;
  --surface:#ffffff;
  --ink:#18222f;
  --muted:#556170;
  --line:#d8dee6;
  --accent:#1f4e79;
  --accent-strong:#163b5c;
  --accent-soft:#e3edf6;
  --on-accent:#ffffff;
  --radius:10px;
  --serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;
  --sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  color-scheme:light;
}

@media (prefers-color-scheme:dark){
  :root{
    --bg:#0f151d;
    --alt:#131b25;
    --surface:#18212d;
    --ink:#e8edf3;
    --muted:#a3afbd;
    --line:#273241;
    --accent:#7fb2e0;
    --accent-strong:#a6cdee;
    --accent-soft:#1b2c3f;
    --on-accent:#0c1b2b;
    color-scheme:dark;
  }
}

*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:76px}
body{
  margin:0;background:var(--bg);color:var(--ink);
  font-family:var(--sans);font-size:17px;line-height:1.65;
  -webkit-font-smoothing:antialiased;
}
a{color:var(--accent-strong);text-underline-offset:3px}
a:hover{color:var(--accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}

h1,h2,h3{margin:0;line-height:1.2;text-wrap:balance}
h1,h2{font-family:var(--serif);font-weight:700;letter-spacing:-.01em}
h3{font-size:1.06rem;font-weight:650}
p{margin:0 0 14px;max-width:68ch}
.wrap{width:min(1080px,100% - 48px);margin-inline:auto}
.meta{color:var(--muted);font-size:.93rem;margin:0 0 12px}

.skip{position:absolute;left:-9999px;top:8px;background:var(--accent);color:var(--on-accent);padding:10px 14px;border-radius:8px;z-index:50}
.skip:focus{left:12px}

/* ---------- Header ---------- */
.site-header{
  position:sticky;top:0;z-index:20;
  background:color-mix(in srgb,var(--surface) 92%,transparent);
  backdrop-filter:saturate(1.3) blur(8px);
  border-bottom:1px solid var(--line);
}
.bar{width:min(1080px,100% - 48px);margin-inline:auto;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:62px}
.brand{font-family:var(--serif);font-weight:700;font-size:1.08rem;color:var(--ink);text-decoration:none;white-space:nowrap}
.bar nav{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}
.bar nav::-webkit-scrollbar{display:none}
.bar nav a{color:var(--muted);text-decoration:none;font-size:.92rem;font-weight:550;padding:8px 12px;border-radius:6px;white-space:nowrap}
.bar nav a:hover{color:var(--ink);background:var(--alt)}

/* ---------- Hero ---------- */
.hero{padding:76px 0 70px;background:var(--surface);border-bottom:1px solid var(--line)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:64px;align-items:start}
.kicker{margin:0 0 14px;font-size:.92rem;font-weight:650;color:var(--accent);letter-spacing:.02em}
.hero h1{font-size:clamp(2.4rem,5vw,3.6rem);margin-bottom:18px}
.lead{font-size:1.18rem;color:var(--muted);max-width:54ch;margin-bottom:28px}

.actions{display:flex;flex-wrap:wrap;gap:10px}
.btn{
  display:inline-flex;align-items:center;padding:11px 20px;border-radius:8px;
  border:1.5px solid var(--line);background:var(--surface);color:var(--ink);
  font-weight:600;font-size:.96rem;text-decoration:none;
  transition:border-color .15s ease,background .15s ease;
}
.btn:hover{border-color:var(--accent);color:var(--ink)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.btn.primary:hover{background:var(--accent-strong);border-color:var(--accent-strong);color:var(--on-accent)}

.profile{background:var(--bg);border:1px solid var(--line);border-radius:var(--radius);padding:26px 28px}
.profile h2{font-family:var(--sans);font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:12px}
.profile dl{margin:0}
.profile dl div{display:grid;grid-template-columns:104px 1fr;gap:14px;padding:10px 0;border-top:1px solid var(--line)}
.profile dl div:first-child{border-top:0}
.profile dt{color:var(--muted);font-size:.9rem}
.profile dd{margin:0;font-weight:600;font-size:.96rem}

/* ---------- Bagian umum ---------- */
.block{padding:84px 0}
.block.alt{background:var(--alt)}
.section-head{margin-bottom:28px}
.eyebrow{margin:0 0 8px;font-size:.78rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.section-head h2{font-size:clamp(1.55rem,3vw,2.05rem);max-width:28ch}
.section-head .meta{margin-top:8px}
.lede{font-size:1.16rem;max-width:64ch;margin-bottom:34px}

.two-col{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;margin-top:48px}
.two-col h3{margin-bottom:12px}
.gap{margin-top:30px}

/* ---------- Alur proyek ---------- */
.pipeline{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden}
.steps{display:flex;overflow-x:auto;border-bottom:1px solid var(--line);scrollbar-width:thin}
.steps button{
  all:unset;box-sizing:border-box;cursor:pointer;flex:1 1 0;min-width:140px;
  padding:16px 18px;font-weight:650;font-size:.93rem;color:var(--muted);
  border-bottom:3px solid transparent;margin-bottom:-1px;text-align:left;
}
.steps button:hover{color:var(--ink);background:var(--alt)}
.steps button[aria-selected="true"]{color:var(--accent-strong);border-bottom-color:var(--accent);background:var(--accent-soft)}
.steps button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}

.panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;padding:28px;min-height:230px}
.panel h3{font-family:var(--serif);font-size:1.32rem;margin-bottom:10px}
.panel .tech{font-family:var(--mono);font-size:.82rem;color:var(--accent-strong);margin:0}
.panel-demo{background:var(--bg);border:1px dashed var(--line);border-radius:8px;padding:18px 20px;align-self:start}
.demo-label{font-size:.78rem;font-weight:650;color:var(--muted);margin:0 0 10px;max-width:none}
.demo-text{font-family:var(--mono);font-size:.94rem;line-height:1.7;margin:0}
.demo-tokens{display:flex;flex-wrap:wrap;gap:8px;margin:0}
.tok{font-family:var(--mono);font-size:.87rem;padding:4px 10px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--muted)}
.tok.w1{opacity:.55}
.tok.w2{color:var(--ink);border-color:color-mix(in srgb,var(--accent) 40%,var(--line))}
.tok.w3{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-strong);font-weight:650}
.demo-flow{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.flow-item{font-size:.9rem;font-weight:600;padding:8px 12px;border-radius:8px;background:var(--surface);border:1px solid var(--line)}
.flow-arrow{color:var(--accent);padding-left:14px;font-weight:700}
.note{margin:0;padding:14px 28px;border-top:1px solid var(--line);font-size:.85rem;color:var(--muted);max-width:none}

/* ---------- Daftar, tabel ---------- */
.algo{margin:0}
.algo dt{font-weight:650;padding-top:14px;border-top:1px solid var(--line)}
.algo dd{margin:2px 0 14px;color:var(--muted)}

table{border-collapse:collapse;width:100%;font-size:.97rem}
th,td{text-align:left;padding:11px 14px 11px 0;border-top:1px solid var(--line);vertical-align:top}
th{width:38%;font-weight:650}
td{color:var(--muted)}
tr:last-child th,tr:last-child td{border-bottom:1px solid var(--line)}
.skills{max-width:780px}

ul.plain{margin:0 0 14px;padding-left:20px;max-width:68ch}
ul.plain li{margin-bottom:7px}
ul.plain li::marker{color:var(--accent)}

/* ---------- Sertifikasi ---------- */
.cert-list{list-style:none;margin:0;padding:0;display:grid;gap:16px;max-width:900px}
.cert-list li{
  display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:28px;
  background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--accent);
  border-radius:var(--radius);padding:22px 26px;
}
.cert-main h3{margin-bottom:6px}
.cert-main p{margin:0;color:var(--muted);font-size:.96rem}
.cert-meta{margin:0;color:var(--muted);font-size:.88rem;line-height:1.6;text-align:right}

/* ---------- Linimasa pendidikan ---------- */
.timeline{list-style:none;margin:0;padding:0;max-width:820px;position:relative}
.timeline::before{content:"";position:absolute;left:160px;top:8px;bottom:8px;width:2px;background:var(--line)}
.timeline li{display:grid;grid-template-columns:160px 1fr;padding:0 0 30px;position:relative}
.timeline li:last-child{padding-bottom:0}
.timeline time{font-family:var(--mono);font-size:.84rem;color:var(--muted);padding:3px 26px 0 0;text-align:right}
.timeline li > div{padding-left:28px;position:relative}
.timeline li > div::before{content:"";position:absolute;left:-7px;top:7px;width:12px;height:12px;border-radius:50%;background:var(--bg);border:3px solid var(--accent)}
.timeline h3{margin-bottom:4px}
.timeline p{margin:0;color:var(--muted);font-size:.96rem}

/* ---------- Organisasi ---------- */
.entry{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:26px 28px;max-width:820px}
.entry h3{font-family:var(--serif);font-size:1.25rem;margin-bottom:4px}

/* ---------- Kontak ---------- */
.cta{background:var(--accent);color:var(--on-accent);border-radius:14px;padding:50px 46px}
.cta h2{font-size:clamp(1.7rem,3.2vw,2.2rem);margin-bottom:12px}
.cta p{max-width:56ch;opacity:.95}
.cta .btn{background:transparent;color:var(--on-accent);border-color:color-mix(in srgb,var(--on-accent) 55%,transparent)}
.cta .btn:hover{background:color-mix(in srgb,var(--on-accent) 14%,transparent);color:var(--on-accent);border-color:var(--on-accent)}
.cta .btn.primary{background:var(--on-accent);color:var(--accent-strong);border-color:var(--on-accent)}
.cta .btn.primary:hover{background:var(--surface)}

.site-footer{padding:36px 0 48px;color:var(--muted);font-size:.88rem}

/* ---------- Muncul perlahan (hanya bila JavaScript aktif) ---------- */
.js .reveal{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}
.js .reveal.in{opacity:1;transform:none}

/* ---------- Responsif ---------- */
@media (max-width:900px){
  .hero{padding:48px 0 44px}
  .hero-grid{grid-template-columns:1fr;gap:34px}
  .block{padding:58px 0}
  .two-col{grid-template-columns:1fr;gap:34px}
  .panel{grid-template-columns:1fr;gap:20px;padding:22px 20px}
  .note{padding:14px 20px}
  .cta{padding:36px 26px}
  .cert-list li{grid-template-columns:1fr;gap:10px}
  .cert-meta{text-align:left}
}
@media (max-width:620px){
  body{font-size:16px}
  .wrap,.bar{width:calc(100% - 36px)}
  .bar{min-height:54px}
  .brand{font-size:1rem}
  .profile{padding:20px}
  .profile dl div{grid-template-columns:96px 1fr;gap:10px}
  .timeline::before{left:7px}
  .timeline li{grid-template-columns:1fr;padding-bottom:26px}
  .timeline time{text-align:left;padding:0 0 4px 28px}
  .timeline li > div{padding-left:28px}
  .timeline li > div::before{left:0}
  th{width:42%}
  .entry,.cert-list li{padding:20px}
}

/* ---------- Preferensi pengguna ---------- */
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .btn,.js .reveal{transition:none}
  .js .reveal{opacity:1;transform:none}
}

@media print{
  .site-header,.actions,.note,.skip{display:none}
  body{background:#fff;color:#000;font-size:12pt}
  .hero,.block,.block.alt{background:none;padding:18pt 0;border:0}
  .cta{background:none;color:#000;border:1px solid #999}
  .js .reveal{opacity:1;transform:none}
}
