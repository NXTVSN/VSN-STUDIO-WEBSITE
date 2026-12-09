// Generates the static blog (public/blog/**), sitemap.xml, robots.txt and llms.txt.
// Static HTML so search engines and AI assistants can read every post without running JavaScript.
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { postsA } from '../content/blog/posts-a.mjs';
import { postsB } from '../content/blog/posts-b.mjs';
import { postsC } from '../content/blog/posts-c.mjs';
import { pages, quickAnswers } from '../content/pages.mjs';

const SITE = 'https://vsndesignstudio.com';
const DATE = '2026-12-08';
const posts = [...postsA, ...postsB, ...postsC];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (p) => (p.intro + p.sections.map((s) => s.h + s.html).join(' ')).replace(/<[^>]+>/g, ' ').split(/\s+/).length;

const CTA = {
  study: { h: 'Find out what your property can become', p: 'The Feasibility Study is a fixed-fee first step: a zoning and site review, two to three layouts in 3D, and a planning-level cost range for each. Part of the fee is credited toward your design package if you move forward.', b: 'Book a free consultation' },
  cabinetry: { h: 'Custom cabinetry, designed, supplied and installed', p: 'Kitchens, pantries, built-ins, closets and millwork, drawn as part of the room and delivered by one team. Start with a free 30-minute consultation.', b: 'Start your cabinetry project' },
  interiors: { h: 'See your space before you build it', p: 'Interior design with photorealistic renderings, material selections, cabinetry drawings and a furniture schedule. Start with a free 30-minute consultation.', b: 'Book a free consultation' },
  pro: { h: 'Send us a project you are working on', p: 'Concepts, drawing sets, renderings, interiors and custom cabinetry for builders, developers and investors. Tell us about the property and we will come back with a plan.', b: 'Start a conversation' },
};

const CSS = `*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#0a0a0a;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.6}
a{color:inherit}.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
nav{position:sticky;top:0;z-index:10;background:rgba(10,10,10,.85);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.08)}
nav .wrap{display:flex;justify-content:space-between;align-items:center;height:64px}
.brand{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}
.links{display:flex;gap:26px;align-items:center;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
.links a{text-decoration:none;opacity:.8}.links a:hover{opacity:1}.links a.btn{opacity:1}
.btn{display:inline-block;background:#0f2c59;border:1px solid #1a3a6e;color:#fff;padding:12px 20px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;text-decoration:none}
.btn:hover{background:#1a3a6e}.btn.white{background:#fff;color:#0f2c59;border-color:#fff}
.pill{display:inline-block;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.7)}
header.hero{padding:72px 0 40px}h1{font-size:clamp(32px,5vw,56px);font-weight:500;letter-spacing:-.02em;line-height:1.08;margin:22px 0 18px;max-width:900px}
.lede{font-size:18px;font-weight:300;color:rgba(255,255,255,.6);max-width:720px;margin:0}
.meta{margin-top:22px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.4)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;padding:20px 0 80px}
.card{display:flex;flex-direction:column;background:#121212;border:1px solid rgba(255,255,255,.06);border-radius:28px;padding:28px;text-decoration:none;transition:border-color .2s,transform .2s}
.card:hover{border-color:rgba(255,255,255,.2);transform:translateY(-2px)}.card h2{font-size:22px;font-weight:500;letter-spacing:-.01em;line-height:1.2;margin:18px 0 10px}
.card p{font-size:14px;font-weight:300;color:rgba(255,255,255,.55);margin:0 0 22px;flex:1}.card .more{font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#86A3D6}
article{max-width:760px;padding-bottom:40px}article p,article li{font-size:17px;font-weight:300;color:rgba(255,255,255,.78)}article p{margin:0 0 18px}
article h2{font-size:28px;font-weight:500;letter-spacing:-.01em;line-height:1.2;margin:48px 0 16px}article ul,article ol{padding-left:22px;margin:0 0 18px}article li{margin-bottom:8px}
article strong{font-weight:600;color:#fff}article a{color:#86A3D6}
table{width:100%;border-collapse:collapse;margin:8px 0 22px;font-size:14px}th,td{text-align:left;padding:12px 10px;border-bottom:1px solid rgba(255,255,255,.1);font-weight:300;color:rgba(255,255,255,.78)}th{font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.5)}td:first-child{color:#fff;font-weight:400}
.cta{background:#0f2c59;border:1px solid #1a3a6e;border-radius:28px;padding:36px;margin:48px 0}.cta h2{margin:0 0 10px;font-size:26px}.cta p{color:rgba(255,255,255,.75);margin:0 0 22px;font-size:16px}
.guides{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:24px 0 48px}.guides a{background:#121212;border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:22px;text-decoration:none}.guides a:hover{border-color:rgba(255,255,255,.25)}
.guides b{display:block;font-size:17px;font-weight:500;margin:10px 0 4px}.guides span{font-size:13px;font-weight:300;color:rgba(255,255,255,.55)}
details{border-bottom:1px solid rgba(255,255,255,.1)}summary{cursor:pointer;padding:18px 0;font-size:17px;font-weight:500;list-style:none}summary::-webkit-details-marker{display:none}details p{padding-bottom:18px;margin:0}
.src{font-size:13px;color:rgba(255,255,255,.5)}.src li{font-size:13px}.note{font-size:12px;font-weight:300;color:rgba(255,255,255,.4);border-top:1px solid rgba(255,255,255,.1);padding-top:18px;margin-top:40px}
.rel{padding:20px 0 60px}.rel h2{font-size:14px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:rgba(255,255,255,.5);margin:0 0 6px}
footer{border-top:1px solid rgba(255,255,255,.1);padding:28px 0 48px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.4)}footer .wrap{display:flex;flex-wrap:wrap;gap:18px;justify-content:space-between}footer a{text-decoration:none;margin-left:18px}footer a:hover{color:#fff}
.quick{border-left:2px solid #86A3D6;padding:4px 0 4px 20px;margin:0 0 34px}.quick b{display:block;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#86A3D6;margin-bottom:8px}.quick p{margin:0;color:#fff;font-weight:400}
.proj{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:8px 0 24px}.proj figure{margin:0;background:#121212;border:1px solid rgba(255,255,255,.08);border-radius:22px;overflow:hidden}.proj img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.proj figcaption{padding:16px 18px 18px}.proj b{display:block;font-size:16px;font-weight:500}.proj span{display:block;font-size:12px;font-weight:300;color:rgba(255,255,255,.55);margin-top:3px}
.study{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0 22px}.study.two{grid-template-columns:repeat(2,1fr)}.study figure{margin:0;background:#fff;border-radius:16px;overflow:hidden;display:flex;flex-direction:column}.study img{display:block;width:100%;height:300px;object-fit:contain;padding:12px;box-sizing:border-box;background:#fff}.study figcaption{background:#121212;border-top:1px solid rgba(255,255,255,.08);padding:12px 14px;font-size:12px;font-weight:300;color:rgba(255,255,255,.65);flex:1}article h3{font-size:18px;font-weight:500;margin:30px 0 6px}
@media(max-width:720px){.study,.study.two{grid-template-columns:1fr}}
.svc{display:flex;flex-wrap:wrap;gap:8px 22px;padding:22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:11px;letter-spacing:.12em;text-transform:uppercase}.svc a{text-decoration:none;color:rgba(255,255,255,.6)}.svc a:hover{color:#fff}
@media(max-width:720px){.links a:not(.btn){display:none}.guides{grid-template-columns:1fr}header.hero{padding-top:48px}.cta{padding:26px}}`;

const NOTE = 'Studio Visionary is a design studio. This article is general information, not legal, zoning, engineering or investment advice. Permit, licensing and code requirements vary by municipality and change over time; confirm them with your local building department and the licensed professionals your project requires.';

const page = ({ title, description, path, body, ld }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}"><link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}/og-image.jpg"><meta name="twitter:card" content="summary_large_image">
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<style>${CSS}</style></head><body>
<nav><div class="wrap"><a class="brand" href="/">Studio Visionary</a><div class="links"><a href="/services/">Services</a><a href="/portfolio/">Portfolio</a><a href="/blog/">Blog</a><a href="/guides" style="color:#86A3D6">Free guides</a><a class="btn" href="/campaign">Start a project</a></div></div></nav>
${body}
<div class="wrap"><div class="svc">${pages.map((g) => `<a href="${g.path}">${esc(g.nav)}</a>`).join('')}</div></div>
<footer><div class="wrap"><span>&copy; ${DATE.slice(0, 4)} Studio Visionary</span><span><a href="/">Home</a><a href="/portfolio/#about">About</a><a href="/blog/">Blog</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a></span></div></footer>
</body></html>`;

const card = (p) => `<a class="card" href="/blog/${p.slug}/"><span><span class="pill">${esc(p.tag)}</span></span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Read the article &rarr;</span></a>`;
const guides = `<div class="guides"><a href="/guides"><span class="pill">Free guide</span><b>Design That Pays</b><span>Ten design moves that raise what your home is worth.</span></a><a href="/guides"><span class="pill">Free guide</span><b>2027 Design Trends</b><span>The colors, materials, styles and rooms shaping homes next year.</span></a></div>`;

rmSync('public/blog', { recursive: true, force: true });
mkdirSync('public/blog', { recursive: true });

for (const p of posts) {
  const url = `/blog/${p.slug}/`;
  const c = CTA[p.cta];
  const mins = Math.max(3, Math.round(words(p) / 220));
  const related = posts.filter((o) => o.slug !== p.slug).sort((a, b) => (b.tag === p.tag) - (a.tag === p.tag)).slice(0, 3);
  const body = `<header class="hero"><div class="wrap"><a class="pill" href="/blog/" style="text-decoration:none">Blog &nbsp;/&nbsp; ${esc(p.tag)}</a><h1>${esc(p.title)}</h1><p class="lede">${esc(p.description)}</p><p class="meta">By Noah Seni Villeroel, Studio Visionary &nbsp;&middot;&nbsp; ${mins} min read &nbsp;&middot;&nbsp; Last reviewed December 8, 2026</p></div></header>
<main class="wrap"><article>${(p.quick || quickAnswers[p.slug]) ? `<div class="quick"><b>Quick answer</b><p>${esc((p.quick || quickAnswers[p.slug]))}</p></div>` : ''}${p.intro}
${p.sections.map((s, i) => `<h2>${esc(s.h)}</h2>${s.html}${i === 1 ? `<div class="cta"><h2>${c.h}</h2><p>${c.p}</p><a class="btn white" href="/campaign">${c.b}</a></div>` : ''}`).join('\n')}
<h2>Common questions</h2>${p.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
<div class="cta"><h2>${c.h}</h2><p>${c.p}</p><a class="btn white" href="/campaign">${c.b}</a></div>
<h2>Free guides from the studio</h2>${guides}
${p.sources.length ? `<h2>Sources</h2><ul class="src">${p.sources.map((s) => `<li><a href="${s.url}" rel="noopener" target="_blank">${esc(s.label)}</a></li>`).join('')}</ul>` : ''}
<p class="note">${NOTE}</p></article>
<section class="rel"><h2>Keep reading</h2><div class="grid">${related.map(card).join('')}</div></section></main>`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: DATE, dateModified: DATE, mainEntityOfPage: SITE + url, image: SITE + '/og-image.jpg', author: { '@type': 'Person', name: 'Noah Seni Villeroel' }, publisher: { '@type': 'Organization', name: 'Studio Visionary', logo: { '@type': 'ImageObject', url: SITE + '/og-logo.jpg' } } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog/' }, { '@type': 'ListItem', position: 3, name: p.title, item: SITE + url }] },
  ];
  mkdirSync(`public/blog/${p.slug}`, { recursive: true });
  writeFileSync(`public/blog/${p.slug}/index.html`, page({ title: `${p.title} | Studio Visionary`, description: p.description, path: url, body, ld }));
}

const indexBody = `<header class="hero"><div class="wrap"><span class="pill">The Studio Visionary Blog</span><h1>Design, renovation and building, explained plainly.</h1><p class="lede">Guides for homeowners, builders, investors and anyone curious about how homes get designed and built in New York City, Staten Island and New Jersey.</p></div></header>
<main class="wrap"><div class="grid">${posts.map(card).join('')}</div><div class="cta" style="margin-top:0"><h2>${CTA.study.h}</h2><p>${CTA.study.p}</p><a class="btn white" href="/campaign">${CTA.study.b}</a></div><div style="height:40px"></div></main>`;
writeFileSync('public/blog/index.html', page({ title: 'Blog: Home Design, Renovation and Building Guides | Studio Visionary', description: 'Plain-English guides on home additions, renovations, interior design, custom cabinetry, permits and zoning in New York City, Staten Island and New Jersey.', path: '/blog/', body: indexBody, ld: [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Studio Visionary Blog', url: SITE + '/blog/', blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}/` })) }] }));

// ---- Service and location pages ----
const ORG = { '@type': 'ProfessionalService', '@id': SITE + '/#studio', name: 'Studio Visionary', url: SITE + '/' };
const label = (href) => (pages.find((g) => g.path === href)?.nav) || (posts.find((o) => `/blog/${o.slug}/` === href)?.title) || href;
for (const top of new Set(pages.map((g) => g.path.split('/')[1]))) rmSync(`public/${top}`, { recursive: true, force: true });
for (const g of pages) {
  const c = CTA[g.cta];
  const body = `<header class="hero"><div class="wrap"><span class="pill">${esc(g.nav)}</span><h1>${esc(g.h1)}</h1><p class="lede">${esc(g.description)}</p><p style="margin-top:28px"><a class="btn" href="/campaign">${c.b}</a></p></div></header>
<main class="wrap"><article><div class="quick"><b>In short</b><p>${esc(g.quick)}</p></div>
${g.sections.map((s, i) => `<h2>${esc(s.h)}</h2>${s.html}${i === 1 && g.projects ? `<h2>Recent work</h2><div class="proj">${g.projects.map((j) => `<figure><img src="${j.img}" alt="${esc(j.title)}, ${esc(j.place)}" loading="lazy"><figcaption><b>${esc(j.title)}</b><span>${esc(j.place)}</span><span>${esc(j.meta)}</span></figcaption></figure>`).join('')}</div>` : ''}`).join('\n')}
<div class="cta"><h2>${c.h}</h2><p>${c.p}</p><a class="btn white" href="/campaign">${c.b}</a></div>
<h2>Common questions</h2>${g.faqs.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
<h2>Related</h2><ul>${g.related.map((h) => `<li><a href="${h}">${esc(label(h))}</a></li>`).join('')}</ul>
<h2>Free guides from the studio</h2>${guides}
<p class="note">${NOTE.replace('This article is', 'This page is')}</p></article></main>`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Service', name: g.h1, description: g.description, url: SITE + g.path, provider: ORG, areaServed: ['Staten Island', 'New York City', 'New Jersey'], ...(g.path === '/feasibility-study/' ? { offers: { '@type': 'Offer', price: '3000', priceCurrency: 'USD', description: 'Fixed fee for a single-family home. $1,500 is credited toward a design package.' } } : {}) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: g.nav, item: SITE + g.path }] },
  ];
  mkdirSync(`public${g.path}`, { recursive: true });
  writeFileSync(`public${g.path}index.html`, page({ title: `${g.title}${g.title.includes('Studio Visionary') ? '' : ' | Studio Visionary'}`, description: g.description, path: g.path, body, ld }));
}

// ---- Services hub: the nine services from section 03 of the homepage, read from App.tsx ----
const appSrc = readFileSync('src/App.tsx', 'utf8');
const svcBlock = appSrc.slice(appSrc.indexOf('const SERVICES'), appSrc.indexOf('const FAQS'));
const SVC = [...svcBlock.matchAll(/id: '(\d+)',\s*category: '((?:[^'\\]|\\.)*)',(?:\s*href: '([^']*)',)?(?:\s*tag: '[^']*',)?\s*desc: '((?:[^'\\]|\\.)*)'/g)].map((m) => ({ id: m[1], name: m[2].replace(/\\'/g, "'"), href: m[3], desc: m[4].replace(/\\'/g, "'") }));
if (SVC.length < 9) throw new Error('build-blog: expected 9 services in App.tsx, found ' + SVC.length);
// Where "Learn more" goes for services without a page of their own.
const SVC_FALLBACK = { '05': '/blog/concept-set-vs-builder-set-vs-construction-set/', '07': '/interior-design/staten-island/', '08': '/campaign', '09': '/blog/design-partner-for-contractors-win-more-jobs/' };
const svcPages = pages.filter((g) => g.path !== '/work/');
const svcBody = `<header class="hero"><div class="wrap"><span class="pill">Services</span><h1>One studio, from study to build.</h1><p class="lede">Nine services for homeowners, builders, developers and brands in Staten Island, New York City, New Jersey and anywhere remotely. Choose one to see what is included and how it works.</p></div></header>
<main class="wrap"><div class="grid">${SVC.map((v) => { const href = v.href || SVC_FALLBACK[v.id] || '/campaign'; return `<a class="card" href="${href}"><span><span class="pill">${v.id}</span></span><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p><span class="more">${href === '/campaign' ? 'Book a consultation' : 'Learn more'} &rarr;</span></a>`; }).join('')}</div>
<h2 style="font-size:22px;font-weight:500;margin:0 0 6px">By location</h2><div class="svc" style="border-top:0;padding-top:10px">${svcPages.map((g) => `<a href="${g.path}">${esc(g.nav)}</a>`).join('')}<a href="/work/">Selected Work</a></div>
<div class="cta"><h2>Not sure which you need?</h2><p>Tell us about the project on a free 30-minute consultation and we will point you to the right starting place.</p><a class="btn white" href="/campaign">Book a free consultation</a></div><div style="height:40px"></div></main>`;
mkdirSync('public/services', { recursive: true });
writeFileSync('public/services/index.html', page({ title: 'Services: Feasibility Studies, Additions, Interior Design, Cabinetry & 3D Rendering | Studio Visionary', description: 'Studio Visionary services: Feasibility Study, home addition design, interior design, custom cabinetry (design, supply, install) and 3D rendering. Staten Island, NYC, New Jersey and remote.', path: '/services/', body: svcBody, ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Studio Visionary services', itemListElement: SVC.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: v.name, description: v.desc })) }] }));

// ---- Portfolio: the capabilities deck, one image per page ----
const PORTFOLIO = ['Studio Visionary portfolio cover', 'About Noah Seni Villeroel, founder and designer', 'The idea: draw, model and render a project before anything is built', 'What we do: six services from study to build', 'Nutwood Court basement renovation, Staten Island', 'Nutwood Court: rendering, construction and finished room', 'Tiensch basement living space, New Jersey', 'Tiensch: existing basement, 3D layout and proposed renderings', 'Best Urban Golf commercial interior', 'Best Urban Golf: simulator bay, lounge, putting green and bar renderings', 'Courtelyou Road basement redesign', 'Courtelyou Road: the process from measured plan to rendering', 'Selected renderings: interiors, exteriors and commercial', 'Plan sets drawn for the crew', 'What is in a drawing set: floor plans, elevations, sections and schedules', 'Who we work with: contractors, showrooms, builders and agents', 'Send us your next project'];
const pfBody = `<h1 class="vh">Studio Visionary portfolio: built work, renderings and plan sets</h1>
<main class="deck">${PORTFOLIO.map((alt, i) => `<img src="/portfolio/pages/p${String(i + 1).padStart(2, '0')}.jpg" alt="${esc(alt)}" width="2000" height="1294"${i > 1 ? ' loading="lazy"' : ''}>`).join('')}</main>
<section id="about" class="about"><div class="wrap"><p class="eyebrow">About</p><h2>Noah Seni Villeroel</h2><p class="role">Founder and designer, Studio Visionary &middot; B.Arch, Assoc. AIA</p>
<p>Noah designs with one objective: that what gets built is what was intended. He treats every room, addition and storefront as part of the built environment, a place people will live and work in for years, so each decision is drawn, modelled and tested before it reaches the site.</p>
<p>He trained in architecture at Penn State and in Rome, then worked in corporate practice at Arquitectonica and K. Hovnanian Homes on residential communities, mixed-use buildings and theatre projects, from first concepts through construction documents. He completed his NCARB experience hours before founding Studio Visionary.</p>
<p>Today he brings that discipline to homeowners, builders and business owners: clear design, accurate drawings, and renderings that show the finished space before work begins.</p>
<p>Studio Visionary is based on Staten Island, New York, and works with clients across New York City and New Jersey, and remotely anywhere.</p></div></section>
<div class="wrap"><div class="cta"><h2>Have a project in mind?</h2><p>Send an address and a few photos, or book a free 30-minute consultation.</p><a class="btn white" href="/campaign">Start a project</a></div><div style="height:40px"></div></div>
<style>.about{padding:56px 0 8px;scroll-margin-top:80px}.about .wrap{max-width:820px}.about .eyebrow{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#86A3D6;margin:0 0 14px}.about h2{font-size:34px;font-weight:300;letter-spacing:.04em;text-transform:uppercase;margin:0 0 10px}.about .role{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5);margin:0 0 26px}.about p{line-height:1.7;color:rgba(255,255,255,.78);margin:0 0 16px}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.deck{max-width:1400px;margin:0 auto;padding:24px 24px 20px;display:grid;gap:18px}.deck img{display:block;width:100%;height:auto;border:1px solid rgba(255,255,255,.08);border-radius:10px}@media(max-width:720px){.deck{padding:10px 10px 10px;gap:10px}.deck img{border-radius:6px}}</style>`;
mkdirSync('public/portfolio', { recursive: true });
writeFileSync('public/portfolio/index.html', page({ title: 'Portfolio & About Noah Seni Villeroel | Studio Visionary', description: 'The Studio Visionary portfolio and founder Noah Seni Villeroel: a built basement renovation on Staten Island, residential and commercial renderings, and construction drawing sets.', path: '/portfolio/', body: pfBody, ld: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Studio Visionary portfolio', url: SITE + '/portfolio/' }, { '@context': 'https://schema.org', '@type': 'Person', '@id': SITE + '/portfolio/#noah-seni-villeroel', name: 'Noah Seni Villeroel', alternateName: 'Noah Villeroel', jobTitle: 'Founder and designer', worksFor: { '@id': SITE + '/#studio' }, url: SITE + '/portfolio/#about', image: SITE + '/portfolio/pages/p02.jpg', alumniOf: 'Penn State', sameAs: ['https://www.instagram.com/noahvilleroel/', 'https://www.linkedin.com/in/noahvilleroel/'] }] }));

// ---- Machine-readable facts for AI assistants ----
const FACTS = {
  name: 'Studio Visionary',
  type: 'Design studio (not an architecture or engineering firm)',
  founder: 'Noah Seni Villeroel',
  url: SITE + '/',
  summary: 'Design studio for home additions and renovations, interior design, custom cabinetry (design, supply and install), concept and construction drawing sets, and 3D rendering.',
  service_area: ['Staten Island', 'New York City', 'New Jersey', 'Remote, anywhere'],
  how_to_start: { step: 'Book a free 30-minute design consultation', url: SITE + '/campaign' },
  lead_offer: { name: 'Feasibility Study', includes: ['Zoning and site review', 'Two to three layouts in 3D', 'Planning-level cost range for each layout', 'Review call'], fee: '$3,000 fixed fee for a single-family home; $1,500 is credited toward a design package. Other property types are quoted on consultation.', price_usd: 3000, credit_usd: 1500 },
  services: pages.map((g) => ({ name: g.nav, url: SITE + g.path })),
  free_guides: [{ name: 'Design That Pays: The 2027 Home Value Guide', url: SITE + '/guides' }, { name: '2027 Design Trends', url: SITE + '/guides' }],
  blog: SITE + '/blog/',
  last_updated: DATE,
};
writeFileSync('public/facts.json', JSON.stringify(FACTS, null, 2));
mkdirSync('public/data', { recursive: true });
writeFileSync('public/data/services.json', JSON.stringify({ studio: 'Studio Visionary', updated: DATE, services: pages.map((g) => ({ name: g.nav, url: SITE + g.path, summary: g.quick, includes: g.sections[0].html.replace(/<[^>]+>/g, '|').split('|').map((x) => x.trim()).filter((x) => x.length > 3), faqs: g.faqs })) }, null, 2));

const urls = ['/', '/blog/', ...posts.map((p) => `/blog/${p.slug}/`), '/services/', '/portfolio/', ...pages.map((g) => g.path), '/guides', '/campaign', '/contact'];
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /studio\nDisallow: /p/\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('public/llms.txt', `# Studio Visionary\n\n> Studio Visionary is a design studio led by Noah Seni Villeroel. It works with homeowners, builders and investors on home additions, renovations, interiors and commercial spaces, remotely anywhere, with a focus on Staten Island, New York City and New Jersey. It is a design studio, not an architecture or engineering firm.\n\n## Services\n- Feasibility Study: zoning and site review, two to three layouts in 3D, planning-level cost range for each. Fixed fee, partly credited toward a design package.\n- Concept Design Sets, Interior Design, Construction Drawing Sets (builder set or full construction set)\n- Custom Cabinetry: design, supply and install\n- Architectural Visualization and 3D Rendering\n- Commercial and Brand Spaces, Design Consultation, Builder and Contractor Design Support\n- Design through construction alongside contractor partners\n\n## Start here\n- [Free consultation](${SITE}/campaign)\n- [Facts (JSON)](${SITE}/facts.json)\n- [Services (JSON)](${SITE}/data/services.json)\n- [Blog](${SITE}/blog/)\n\n## Service pages\n${pages.map((g) => `- [${g.nav}](${SITE}${g.path}): ${g.description}`).join('\n')}\n\n## Articles\n${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/): ${p.description}`).join('\n')}\n`);
console.log(`blog: ${posts.length} posts, ${pages.length} service pages`);
