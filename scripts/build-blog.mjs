// Generates the static blog (public/blog/**), sitemap.xml, robots.txt and llms.txt.
// Static HTML so search engines and AI assistants can read every post without running JavaScript.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { postsA } from '../content/blog/posts-a.mjs';
import { postsB } from '../content/blog/posts-b.mjs';

const SITE = 'https://vsndesignstudio.com';
const DATE = '2026-12-08';
const posts = [...postsA, ...postsB];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (p) => (p.intro + p.sections.map((s) => s.h + s.html).join(' ')).replace(/<[^>]+>/g, ' ').split(/\s+/).length;

const CTA = {
  study: { h: 'Find out what your property can become', p: 'The Feasibility Study is a fixed-fee first step: a zoning and site review, two to three layouts in 3D, and a planning-level cost range for each. Part of the fee is credited toward your design package if you move forward.', b: 'Book a free consultation' },
  cabinetry: { h: 'Custom cabinetry, designed, supplied and installed', p: 'Kitchens, pantries, built-ins, closets and millwork, drawn as part of the room and delivered by one team. Start with a free 30-minute consultation.', b: 'Start your cabinetry project' },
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
@media(max-width:720px){.links a:not(.btn){display:none}.guides{grid-template-columns:1fr}header.hero{padding-top:48px}.cta{padding:26px}}`;

const NOTE = 'Studio Visionary is a design studio. This article is general information, not legal, zoning, engineering or investment advice. Permit, licensing and code requirements vary by municipality and change over time; confirm them with your local building department and the licensed professionals your project requires.';

const page = ({ title, description, path, body, ld }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}"><link rel="icon" type="image/png" href="/favicon.png">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}/og-image.jpg"><meta name="twitter:card" content="summary_large_image">
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<style>${CSS}</style></head><body>
<nav><div class="wrap"><a class="brand" href="/">Studio Visionary</a><div class="links"><a href="/#services">Services</a><a href="/blog/">Blog</a><a href="/#guide">Free guides</a><a class="btn" href="/campaign">Start a project</a></div></div></nav>
${body}
<footer><div class="wrap"><span>&copy; ${DATE.slice(0, 4)} Studio Visionary</span><span><a href="/">Home</a><a href="/blog/">Blog</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms">Terms</a></span></div></footer>
</body></html>`;

const card = (p) => `<a class="card" href="/blog/${p.slug}/"><span><span class="pill">${esc(p.tag)}</span></span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="more">Read the article &rarr;</span></a>`;
const guides = `<div class="guides"><a href="/#guide"><span class="pill">Free guide</span><b>Design That Pays</b><span>Ten design moves that raise what your home is worth.</span></a><a href="/#guide"><span class="pill">Free guide</span><b>2027 Design Trends</b><span>The colors, materials, styles and rooms shaping homes next year.</span></a></div>`;

rmSync('public/blog', { recursive: true, force: true });
mkdirSync('public/blog', { recursive: true });

for (const p of posts) {
  const url = `/blog/${p.slug}/`;
  const c = CTA[p.cta];
  const mins = Math.max(3, Math.round(words(p) / 220));
  const related = posts.filter((o) => o.slug !== p.slug).sort((a, b) => (b.tag === p.tag) - (a.tag === p.tag)).slice(0, 3);
  const body = `<header class="hero"><div class="wrap"><a class="pill" href="/blog/" style="text-decoration:none">Blog &nbsp;/&nbsp; ${esc(p.tag)}</a><h1>${esc(p.title)}</h1><p class="lede">${esc(p.description)}</p><p class="meta">By Noah Seni Villeroel, Studio Visionary &nbsp;&middot;&nbsp; ${mins} min read</p></div></header>
<main class="wrap"><article>${p.intro}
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

const urls = ['/', '/blog/', ...posts.map((p) => `/blog/${p.slug}/`), '/campaign', '/contact'];
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${DATE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /studio\nDisallow: /p/\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('public/llms.txt', `# Studio Visionary\n\n> Studio Visionary is a design studio led by Noah Seni Villeroel. It works with homeowners, builders and investors on home additions, renovations, interiors and commercial spaces, remotely anywhere, with a focus on Staten Island, New York City and New Jersey. It is a design studio, not an architecture or engineering firm.\n\n## Services\n- Feasibility Study: zoning and site review, two to three layouts in 3D, planning-level cost range for each. Fixed fee, partly credited toward a design package.\n- Concept Design Sets, Interior Design, Construction Drawing Sets (builder set or full construction set)\n- Custom Cabinetry: design, supply and install\n- Architectural Visualization and 3D Rendering\n- Commercial and Brand Spaces, Design Consultation, Builder and Contractor Design Support\n- Design through construction alongside contractor partners\n\n## Start here\n- [Free consultation](${SITE}/campaign)\n- [Blog](${SITE}/blog/)\n\n## Articles\n${posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}/): ${p.description}`).join('\n')}\n`);
console.log(`blog: ${posts.length} posts`);
