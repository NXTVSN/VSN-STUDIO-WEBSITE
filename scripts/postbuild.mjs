// Runs after `vite build`. Makes the React pages readable without JavaScript and gives every
// route its own HTML file (own title, description, canonical), so unknown URLs can be real 404s.
// The injected markup sits inside #root and is replaced the moment React mounts: no visual change.
import { readFileSync, writeFileSync } from 'node:fs';
import { pages } from '../content/pages.mjs';
import { postsA } from '../content/blog/posts-a.mjs';
import { postsB } from '../content/blog/posts-b.mjs';
import { postsC } from '../content/blog/posts-c.mjs';

const SITE = 'https://vsndesignstudio.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const app = readFileSync('src/App.tsx', 'utf8');
const un = (s) => s.replace(/\\'/g, "'");
const between = (a, b) => app.slice(app.indexOf(a), app.indexOf(b, app.indexOf(a)));
const services = [...between('const SERVICES', 'const FAQS').matchAll(/category: '((?:[^'\\]|\\.)*)',(?:\s*(?:href|tag): '[^']*',)*\s*desc: '((?:[^'\\]|\\.)*)'/g)].map((m) => [un(m[1]), un(m[2])]);
const faqs = [...between('const FAQS', 'const CLIENT_TYPES').matchAll(/q: '((?:[^'\\]|\\.)*)',\s*a: '((?:[^'\\]|\\.)*)'/g)].map((m) => [un(m[1]), un(m[2])]);
if (services.length < 5 || faqs.length < 3) throw new Error('postbuild: could not read SERVICES / FAQS from App.tsx');

// Browsers with JavaScript never see the plain-text version flash before React mounts.
const base = readFileSync('dist/index.html', 'utf8').replace('</head>', '<script>document.documentElement.classList.add("js")</script><style>.js #root>.pre{visibility:hidden}</style>\n  </head>');
if (!base.includes('<div id="root"></div>')) throw new Error('postbuild: #root not found');
const wrap = (inner) => `<div id="root"><div class="pre" style="background:#0a0a0a;color:#fff;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;max-width:900px;margin:0 auto;padding:96px 24px;line-height:1.6">${inner}</div></div>`;
const links = (list) => `<ul>${list.map(([h, t]) => `<li><a style="color:#86A3D6" href="${h}">${esc(t)}</a></li>`).join('')}</ul>`;
const serviceLinks = pages.map((g) => [g.path, g.nav]);
const posts = [...postsA, ...postsB, ...postsC].map((p) => [`/blog/${p.slug}/`, p.title]);

const home = wrap(`<h1>Studio Visionary: home addition, interior design and custom cabinetry studio for Staten Island, New York City and New Jersey</h1>
<p>Studio Visionary is a design studio led by Noah Seni Villeroel. We design home additions, renovations, interiors and commercial spaces, and take projects from a first Feasibility Study through design and into construction with trusted contractor partners. We work remotely with clients anywhere.</p>
<p><a style="color:#86A3D6" href="/campaign">Book a free 30-minute design consultation</a></p>
<h2>Services</h2>${services.map(([c, d]) => `<h3>${esc(c)}</h3><p>${esc(d)}</p>`).join('')}
${links(serviceLinks)}
<h2>One studio, from study to build</h2>
<ol><li><strong>Feasibility Study.</strong> A zoning and site review, two to three layouts in 3D, and a planning-level cost range for each.</li><li><strong>Design.</strong> Concept set, interior design, custom cabinetry and the drawing set your builder prices and builds from.</li><li><strong>Build.</strong> We stay with the project through construction, alongside trusted contractor partners or the builder you already have.</li></ol>
<h2>Selected projects</h2><ul><li>Basement renovation, Staten Island, New York: 1,400 sq ft, full interior design and build-out</li><li>Kitchen remodel, Staten Island, New York: 225 sq ft, full design, custom millwork, visualization</li><li>Golf simulator lounge, Brooklyn, New York: 4,500 sq ft, interior design, branding, 3D modeling, renderings</li><li>Residential development, California: 56 homes, 3D modeling and renderings</li></ul>
<h2>Free guides</h2><p>Design That Pays: The 2027 Home Value Guide, and 2027 Design Trends. Both are free PDFs from the studio.</p>
<h2>Questions</h2>${faqs.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<h2>From the blog</h2>${links(posts)}`);
writeFileSync('dist/index.html', base.replace('<div id="root"></div>', home));

const HOME_T = base.match(/<title>([^<]*)<\/title>/)[1];
const HOME_D = base.match(/<meta name="description" content="([^"]*)"/)[1];
const routes = [
  { file: 'campaign', path: '/campaign', title: 'Free Design Consultation | Additions, Interiors & Custom Cabinetry | Studio Visionary', desc: 'Book a free 30-minute design consultation with Studio Visionary. Feasibility studies, home additions and renovations, interior design, custom cabinetry and 3D rendering. Staten Island, NYC, New Jersey and remote.', body: `<h1>Free 30-minute design consultation</h1><p>Tell us about your addition, renovation, interior or cabinetry project. We review your answers before the call and come prepared with ideas, a realistic path from design to construction, and an initial quote.</p>${links(serviceLinks)}` },
  { file: 'contact', path: '/contact', title: 'Contact Studio Visionary | Design Studio, Staten Island, NYC & NJ', desc: 'Contact Studio Visionary about a home addition, renovation, interior design, custom cabinetry or 3D rendering project in Staten Island, New York City, New Jersey or anywhere remotely.', body: `<h1>Contact Studio Visionary</h1><p>Send a message about your project, or <a style="color:#86A3D6" href="/campaign">book a free 30-minute design consultation</a>.</p>${links(serviceLinks)}` },
  { file: 'guides', path: '/guides', title: 'Free 2027 Home Design Guides (PDF) | Studio Visionary', desc: 'Two free PDF guides from Studio Visionary: Design That Pays, on the design changes that raise a home\'s value, and 2027 Design Trends, with the colors of the year and a room-by-room cheat sheet.', body: `<h1>Free guides for planning a 2027 home project</h1><h2>Design That Pays: The 2027 Home Value Guide</h2><p>Ten design moves that raise what your home is worth, with the numbers behind each one, plus a one-page project planner. 17 pages.</p><h2>2027 Design Trends</h2><p>The colors of the year, what is fading and rising, and ten trends in color, style, materials and rooms, plus a room-by-room cheat sheet. 18 pages.</p><p>Both are free PDFs, sent when you sign up.</p>${links(serviceLinks)}` },
  { file: 'privacy-policy', path: '/privacy-policy', title: 'Privacy Policy | Studio Visionary', desc: 'How Studio Visionary collects, uses and protects the information you share with us.', body: '<h1>Privacy Policy</h1>' },
  { file: 'terms', path: '/terms', title: 'Terms of Service | Studio Visionary', desc: 'Terms of service for Studio Visionary, a design studio.', body: '<h1>Terms of Service</h1>' },
  { file: 'thank-you', path: '/thank-you', title: 'Thank You | Studio Visionary', desc: 'Thank you. Your request was received.', body: '<h1>Thank you</h1><p>Your request was received.</p>', noindex: true },
];
const strip = (h) => h.replace(/<script type="application\/ld\+json">\{"@context": "https:\/\/schema.org", "@type": "FAQPage".*?<\/script>/s, '');
for (const r of routes) {
  let h = strip(base).split(HOME_D).join(esc(r.desc));
  h = h.replace(`<title>${HOME_T}</title>`, `<title>${esc(r.title)}</title>`)
    .replace(`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${SITE}${r.path}" />${r.noindex ? '\n    <meta name="robots" content="noindex" />' : ''}`)
    .replace(/(<meta property="(?:og|twitter):url" content=")[^"]*"/g, `$1${SITE}${r.path}"`)
    .replace(/(<meta property="(?:og|twitter):title" content=")[^"]*"/g, `$1${esc(r.title)}"`)
    .replace(/(<meta property="(?:og|twitter):description" content=")[^"]*"/g, `$1${esc(r.desc)}"`)
    .replace('<div id="root"></div>', wrap(r.body));
  if (!h.includes(`<title>${esc(r.title)}</title>`) || !h.includes(`${SITE}${r.path}" />`)) throw new Error('postbuild: head rewrite failed for ' + r.path);
  writeFileSync(`dist/${r.file}.html`, h);
}

writeFileSync('dist/404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Studio Visionary</title><meta name="robots" content="noindex"><link rel="icon" type="image/png" href="/favicon.png"><style>body{margin:0;background:#0a0a0a;color:#fff;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}h1{font-size:44px;font-weight:500;letter-spacing:-.02em;margin:18px 0 12px}p{color:rgba(255,255,255,.6);font-weight:300;margin:0 0 28px}a{display:inline-block;margin:6px;padding:12px 20px;border-radius:999px;border:1px solid #1a3a6e;background:#0f2c59;color:#fff;font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;text-decoration:none}a.o{background:transparent;border-color:rgba(255,255,255,.2)}small{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}</style></head><body><div><small>Studio Visionary</small><h1>That page does not exist.</h1><p>It may have moved. These will get you where you were going.</p><a href="/">Home</a><a class="o" href="/feasibility-study/">Feasibility Study</a><a class="o" href="/blog/">Blog</a><a class="o" href="/campaign">Start a project</a></div></body></html>`);
console.log(`postbuild: home prerendered (${services.length} services, ${faqs.length} faqs), ${routes.length} route files, 404`);
