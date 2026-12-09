// Service and location pages. scripts/build-blog.mjs turns each into a static page at `path`.
// Rules: design studio only (never architect / architectural services / filed or sealed drawings);
// the Feasibility Study price ($3,000 single-family, $1,500 credited) appears ONLY on the /feasibility-study/ page, facts.json and llms.txt; cabinet partner and contractors are never named;
// only real projects already shown on the homepage; no invented numbers, timelines or reviews.

const P_BASEMENT = { img: '/project2.jpeg', title: 'Basement renovation', place: 'Staten Island, New York', meta: '1,400 sq ft · Full interior design and build-out' };
const P_KITCHEN = { img: '/project4.jpeg', title: 'Kitchen remodel', place: 'Staten Island, New York', meta: '225 sq ft · Full design, custom millwork, visualization' };
const P_GOLF = { img: '/project3.jpg', title: 'Golf simulator lounge', place: 'Brooklyn, New York', meta: '4,500 sq ft · Interior design, branding, 3D modeling, renderings' };
const P_DEV = { img: '/project1.jpeg', title: 'Residential development', place: 'California', meta: '56 homes · 3D modeling and renderings' };

export const pages = [
  {
    path: '/feasibility-study/',
    nav: 'Feasibility Study',
    title: 'Feasibility Study for Home Additions & Renovations | Staten Island, NYC & NJ',
    h1: 'Feasibility Study for home additions and renovations',
    description: 'A fixed-fee first step, $3,000 for a single-family home with $1,500 credited toward your design package: a zoning and site review, two to three layouts in 3D, and a planning-level cost range for each.',
    quick: 'A Feasibility Study tells you what your property allows, which layout works best and roughly what it will cost, before you pay for full design or sign with a contractor. Studio Visionary offers it for a fixed fee of $3,000 for a single-family home, and $1,500 of that is credited toward your design package if you move forward.',
    cta: 'study',
    sections: [
      { h: 'What you get', html: `<ul><li><strong>Zoning and site review.</strong> Setbacks, lot coverage, height limits, flood zones and any special district rules that apply to your lot.</li><li><strong>Two to three layouts in 3D,</strong> modelled on your actual house, so you can compare real options side by side.</li><li><strong>A planning-level cost range for each layout,</strong> so you can choose a direction and set a budget.</li><li><strong>A review call</strong> to walk through the options and what each one would take to build.</li></ul>` },
      { h: 'From two recent studies', html: `<p>Drawings and findings from two real studies. Addresses and names are removed.</p>
<h3>Study one: a narrow lot with two street fronts</h3>
<div class="study"><figure><img src="/study/a-lot.svg" alt="Lot diagram showing required yards and the area where a rear addition can be built" loading="lazy"><figcaption>The lot, its required yards and where an addition can go</figcaption></figure><figure><img src="/study/a-opt1.svg" alt="Option one: one-story kitchen wing at the rear" loading="lazy"><figcaption>One-story kitchen wing, about 480 sq ft</figcaption></figure><figure><img src="/study/a-opt2.svg" alt="Option two: two-story rear wing" loading="lazy"><figcaption>Two-story rear wing, about 950 sq ft</figcaption></figure></div>
<ul><li><strong>The property.</strong> A one-story house in a New Jersey shore town, on a lot about 65 ft wide that runs through to a second street.</li><li><strong>What we found.</strong> The setbacks were not the limit. Paved area was: the driveway and patio had already used most of the hard-surface allowance, so every option had to be measured against it.</li><li><strong>The options.</strong> A one-story kitchen wing at a planning range of about $235,000 to $300,000, a two-story rear wing at about $430,000 to $530,000, and an L-shaped one-story layout in between.</li><li><strong>The outcome.</strong> All options were designed to need no variance. The owners chose a one-story rear wing with a new kitchen and a primary suite.</li></ul>
<h3>Study two: a corner lot</h3>
<div class="study two"><figure><img src="/study/b-lot.svg" alt="Corner lot diagram showing the buildable area inside the required yards" loading="lazy"><figcaption>A corner lot: both streets count as front yards</figcaption></figure><figure><img src="/study/b-options.svg" alt="Three addition options located on the lot" loading="lazy"><figcaption>Three places the new bedroom suite could go</figcaption></figure></div>
<ul><li><strong>The property.</strong> A two-story colonial in central New Jersey on a corner lot of about 100 by 150 ft. The family needed a fourth bedroom.</li><li><strong>What we found.</strong> A corner lot has two front yards, so the front and both sides were already used up. The only real room to build was the rear, or up.</li><li><strong>The options.</strong> A suite over the garage, a one-story suite at the rear, and a two-story rear wing, each modelled in 3D on the house with its own planning cost range.</li><li><strong>What it saved.</strong> The family could compare a smaller project that keeps them in the house against a larger one, before paying for full design.</li></ul>` },
      { h: 'Who it is for', html: `<ul><li>Homeowners adding square footage, a second floor, a dormer or a garage conversion</li><li>Owners of small, corner, sloped or waterfront lots</li><li>Families deciding between renovating and moving</li><li>Buyers and investors who want to know what a property can become before they close</li><li>Anyone who wants contractors to price the same thing</li></ul>` },
      { h: 'How it works', html: `<ol><li><strong>Free consultation.</strong> Thirty minutes to understand the house and what you want from it.</li><li><strong>You send</strong> your property survey if you have one, photos of the house and a short wish list.</li><li><strong>We study the property</strong> and model the layouts.</li><li><strong>Review call.</strong> You see each option in 3D with its cost range and its trade-offs.</li><li><strong>You decide.</strong> Pick a layout, or decide not to build. Both are good outcomes.</li></ol>` },
      { h: 'What it costs', html: `<p><strong>$3,000 for a single-family home, with $1,500 credited toward your design package.</strong> The fee is fixed and agreed before we start, so there is no hourly meter. If you continue with a Concept Design Set or an Interior Design package, half of the study fee comes off it.</p><p>Multi-family, commercial and development properties are quoted on the consultation, because the zoning review is larger.</p>` },
      { h: 'What happens after', html: `<p>The layout you choose carries straight into design: a <a href="/blog/concept-set-vs-builder-set-vs-construction-set/">concept set, builder set or full construction set</a>, interiors, and <a href="/custom-cabinetry/staten-island/">custom cabinetry</a>. We can hand the drawings to the builder you already have, or stay with the project through construction alongside trusted contractor partners.</p>` },
      { h: 'What it is not', html: `<p>The Feasibility Study is a design and planning document. It is not a permit set or a construction set, and the cost ranges are planning estimates, not contractor bids. Permit requirements are set by your building department.</p>` },
    ],
    faqs: [
      { q: 'What is included in the Feasibility Study?', a: 'A zoning and site review of your property, two to three layouts modelled in 3D on your actual house, a planning-level cost range for each layout, and a review call.' },
      { q: 'How much does the Feasibility Study cost?', a: 'The Feasibility Study is a fixed fee of $3,000 for a single-family home. If you move forward, $1,500 of it is credited toward your design package. Multi-family, commercial and development properties are quoted on the free consultation.' },
      { q: 'Do I need a property survey?', a: 'It helps a great deal, because a survey shows your exact lot lines. If you do not have one, we can start from public records and flag what needs to be confirmed.' },
      { q: 'Can you do a study before I buy a property?', a: 'Yes. A pre-purchase study is done from public records, the listing, a survey if one is available, and a site visit or photos.' },
      { q: 'Do you work outside Staten Island?', a: 'Yes. Studies are produced remotely from your survey and photos, so we work with clients anywhere. Most projects are on Staten Island, across New York City and in New Jersey.' },
    ],
    related: ['/home-additions/staten-island/', '/home-additions/new-jersey/', '/blog/what-is-a-feasibility-study-for-a-home-addition/', '/blog/feasibility-study-before-buying-investment-property/'],
  },
  {
    path: '/home-additions/staten-island/',
    nav: 'Home Additions, Staten Island',
    title: 'Home Addition Design in Staten Island | Studio Visionary',
    h1: 'Home addition design in Staten Island',
    description: 'Design for home additions, second stories, dormers and extensions on Staten Island. Start with a Feasibility Study: your zoning, two to three layouts in 3D and a cost range for each.',
    quick: 'Studio Visionary designs home additions on Staten Island, from the first zoning check to the drawing set your builder prices from. Every addition starts with a Feasibility Study so you know what your lot allows and what each option costs before you commit.',
    cta: 'study',
    projects: [P_BASEMENT, P_KITCHEN],
    sections: [
      { h: 'What we design', html: `<ul><li>Rear and side additions</li><li>Second-story additions and roof raises</li><li>Dormers and attic conversions</li><li>Garage conversions and attached garages</li><li>Basement renovations and finished lower levels</li><li>Kitchen and primary-suite extensions</li></ul>` },
      { h: 'Why Staten Island additions need a zoning check first', html: `<p>Two houses a mile apart on the island can have very different limits. Before any design, we look at:</p>
<ul><li><strong>Your zoning district.</strong> Most residential land here is R1, R2 or R3, which sets floor area, height, yards and open space.</li><li><strong>Special districts.</strong> Much of the South Shore sits in the Special South Richmond Development District. The hills (Todt Hill, Grymes Hill, Emerson Hill, Ward Hill) have hillside rules, and natural-area rules apply near the Greenbelt.</li><li><strong>Flood zones.</strong> Parts of the East Shore and South Shore, including Midland Beach, New Dorp Beach, Oakwood Beach and Great Kills, are mapped flood zones that affect floor heights and basements.</li><li><strong>Lot shape.</strong> North Shore lots in West Brighton, Port Richmond, St. George and Stapleton are often narrow, and corner lots count as having two front yards.</li></ul>
<p>The full walkthrough is in our <a href="/blog/staten-island-home-addition-zoning-guide/">Staten Island zoning guide</a>.</p>` },
      { h: 'The process', html: `<ol><li><strong><a href="/feasibility-study/">Feasibility Study</a>.</strong> Zoning and site review, two to three layouts in 3D, a planning-level cost range for each.</li><li><strong>Concept Design Set.</strong> Floor plans, elevations, 3D views and material direction for the layout you choose.</li><li><strong>Drawing set.</strong> A builder set or full construction set to price and build from.</li><li><strong>Build.</strong> With the contractor you already have, or alongside our trusted contractor partners.</li></ol>` },
      { h: 'Permits', html: `<p>Additions in New York City need a Department of Buildings permit, and that application is filed by a New York licensed engineer or architect. Studio Visionary is a design studio: we prepare the design so that step starts from a layout you have already chosen and priced. See <a href="/blog/do-i-need-a-permit-to-renovate-in-nyc/">Do I need a permit to renovate in NYC?</a></p>` },
      { h: 'Neighborhoods', html: `<p>We work across the island: Tottenville, Annadale, Huguenot, Eltingville, Great Kills, New Dorp, Dongan Hills, Todt Hill, Emerson Hill, Grymes Hill, Westerleigh, Castleton Corners, West Brighton, Port Richmond, St. George, Stapleton and Midland Beach.</p>` },
    ],
    faqs: [
      { q: 'Can I add a second story to my Staten Island house?', a: 'Often yes. It depends on your zoning district height limit, how much floor area your lot has left, and any special district rules. A Feasibility Study answers it for your specific lot.' },
      { q: 'How do I know how big an addition I can build?', a: 'Your zoning district sets the floor area, yards and height. We read those limits against your survey and show you two to three layouts that fit.' },
      { q: 'Do you file the permit for my addition?', a: 'No. Permit applications in New York City are filed by a licensed engineer or architect. We prepare the design and drawings so that filing starts from a clear, decided layout.' },
      { q: 'Can I add a backyard cottage or basement apartment?', a: 'New York City zoning changes allow accessory dwelling units for many one- and two-family homes in low-density districts, with restrictions in some areas. Whether your lot qualifies depends on its district, size and flood zone.' },
      { q: 'Do you work with my contractor?', a: 'Yes. We can hand the drawing set to your builder and stay on as design advisor, or work alongside our trusted contractor partners through construction.' },
    ],
    related: ['/feasibility-study/', '/interior-design/staten-island/', '/custom-cabinetry/staten-island/', '/blog/staten-island-home-addition-zoning-guide/'],
  },
  {
    path: '/home-additions/new-jersey/',
    nav: 'Home Additions, New Jersey',
    title: 'Home Addition Design in New Jersey | Studio Visionary',
    h1: 'Home addition design in New Jersey',
    description: 'Design for home additions and renovations across New Jersey. We check your town\'s setbacks, lot coverage and height limits first, then show two to three layouts in 3D with a cost range.',
    quick: 'Studio Visionary designs home additions for New Jersey homeowners, working remotely from your survey and photos. We read your town\'s zoning first, because setbacks, lot coverage and height limits decide what you can build, then show you two to three layouts in 3D with a cost range for each.',
    cta: 'study',
    sections: [
      { h: 'What we design', html: `<ul><li>Rear, side and second-story additions</li><li>Primary suites, kitchens and family-room extensions</li><li>Garage conversions, attached garages and accessory buildings</li><li>Whole-house renovations and interior redesigns</li><li>New single-family homes at concept level</li></ul>` },
      { h: 'Every New Jersey town has its own rules', html: `<p>New Jersey has one statewide construction code and a separate zoning ordinance in each municipality. Five numbers in your town's ordinance decide most additions:</p>
<ul><li><strong>Setbacks</strong> from the front, side and rear lot lines</li><li><strong>Building coverage</strong>, the share of the lot under roof</li><li><strong>Impervious coverage</strong>, which adds driveways, patios and walks</li><li><strong>Height</strong>, in feet and in stories</li><li><strong>Floor area ratio</strong>, in towns that use it</li></ul>
<p>Corner lots, older houses that already sit inside today's setbacks, and shore or river flood zones add their own limits. Our <a href="/blog/new-jersey-home-addition-rules-setbacks-lot-coverage/">New Jersey guide</a> explains how to check your town.</p>` },
      { h: 'Design inside the limits, avoid the variance', html: `<p>If a design breaks a zoning limit, the town's zoning board has to grant a variance, which means an application, notice to neighbors, a public hearing and months of delay. Knowing the numbers first lets us design an addition that fits wherever possible.</p>` },
      { h: 'The process', html: `<ol><li><strong><a href="/feasibility-study/">Feasibility Study</a>.</strong> Your town's zoning read against your survey, two to three layouts in 3D, a planning-level cost range for each.</li><li><strong>Concept Design Set</strong> for the layout you choose.</li><li><strong>Drawing set</strong> to price and build from.</li><li><strong>Build</strong>, with your contractor or alongside our trusted contractor partners.</li></ol>` },
      { h: 'Permits', html: `<p>Zoning approval and construction permits are separate steps in New Jersey, both handled by your municipality. Requirements for who prepares permit drawings vary with the project; your local construction office confirms what yours needs. We prepare the design so those steps start from a clear, decided layout.</p>` },
    ],
    faqs: [
      { q: 'How close to the property line can I build in New Jersey?', a: 'It depends on your town and your zone. Each municipality sets its own front, side and rear setbacks. We check the schedule for your zone as the first step of a Feasibility Study.' },
      { q: 'Will my addition need a variance?', a: 'Only if it exceeds a zoning limit such as a setback, coverage or height. Checking the limits before design often avoids one.' },
      { q: 'Do you need to visit my house?', a: 'Not necessarily. We work from your survey, measurements and photos, and many New Jersey projects are handled remotely. Site visits are arranged when a project needs one.' },
      { q: 'What is impervious coverage?', a: 'The share of your lot covered by surfaces that do not absorb water: the house, garage, driveway, patios and walks. Many towns cap it, and an addition or patio can push a lot over the limit.' },
    ],
    related: ['/feasibility-study/', '/home-additions/staten-island/', '/blog/new-jersey-home-addition-rules-setbacks-lot-coverage/', '/blog/home-renovation-mistakes-that-cost-the-most/'],
  },
  {
    path: '/interior-design/staten-island/',
    nav: 'Interior Design, Staten Island',
    title: 'Interior Design in Staten Island & NYC | Studio Visionary',
    h1: 'Interior design in Staten Island and New York City',
    description: 'Interior design for kitchens, basements, whole homes and commercial spaces on Staten Island and across NYC: moodboards, renderings, material selections, cabinetry drawings and a furniture schedule.',
    quick: 'Studio Visionary designs complete, buildable interiors on Staten Island and across New York City. You see every room in photorealistic renderings before anything is ordered or built, and the package includes material selections, cabinetry and detail drawings, and a furniture schedule.',
    cta: 'interiors',
    projects: [P_KITCHEN, P_BASEMENT, P_GOLF],
    sections: [
      { h: 'What is in an interior design package', html: `<ul><li><strong>Concept and moodboards</strong> that set the direction for color, material and style</li><li><strong>Floor plans and 3D views</strong> of each room</li><li><strong>Photorealistic renderings</strong> so you approve the result before it is built</li><li><strong>Material and finish selections</strong>: flooring, tile, stone, paint, lighting, hardware</li><li><strong>Cabinetry and detail drawings</strong> for kitchens, built-ins and millwork</li><li><strong>A furniture schedule</strong> with every piece listed and sized</li></ul>` },
      { h: 'Rooms and spaces', html: `<ul><li>Kitchens and pantries</li><li>Bathrooms and primary suites</li><li>Basements and lower levels</li><li>Living rooms, dining rooms and whole-house interiors</li><li>Cafes, studios, offices and retail, designed around the brand</li></ul>` },
      { h: 'See it before you build it', html: `<p>Every change made after construction starts costs more than the same decision made on paper. We model your rooms in 3D and render them, so you can change a layout, a stone or a color while it is still free. More on that in <a href="/blog/home-renovation-mistakes-that-cost-the-most/">seven renovation mistakes that cost the most</a>.</p>` },
      { h: 'Most interior work needs no permit', html: `<p>Paint, flooring, furniture, lighting fixtures and cabinetry are generally cosmetic work in New York City and need no Department of Buildings permit, so an interior project can start right away. See <a href="/interior-design/">how our interior design packages work</a>, including online design for clients anywhere.</p>` },
      { h: 'Design, cabinetry and build from one studio', html: `<p>The design does not stop at a presentation. <a href="/custom-cabinetry/staten-island/">Custom cabinetry</a> is designed, supplied and installed by one team, and we stay with the project through construction with the builder you already have or alongside our trusted contractor partners.</p>` },
      { h: 'Where we work', html: `<p>Across Staten Island, from Tottenville and Great Kills to Todt Hill, Westerleigh, West Brighton and St. George, and elsewhere in New York City, including Brooklyn. Interior design packages can also be produced remotely from measurements and photos.</p>` },
    ],
    faqs: [
      { q: 'What does an interior designer do on a renovation?', a: 'The designer decides the layout, materials, lighting, cabinetry and furniture, and documents those decisions in drawings and schedules so the contractor builds exactly what you approved.' },
      { q: 'Will I see renderings of my space?', a: 'Yes. Photorealistic renderings are part of the interior design package, so you see each room and can change it before anything is ordered or built.' },
      { q: 'Do you design kitchens and custom cabinetry?', a: 'Yes. Kitchens are designed as part of the room, and custom cabinetry is offered as design, supply and install from one team.' },
      { q: 'Do you design commercial interiors?', a: 'Yes. We design cafes, studios, offices and retail spaces, including layout, look and renderings built around the brand.' },
    ],
    related: ['/custom-cabinetry/staten-island/', '/3d-rendering/', '/home-additions/staten-island/', '/blog/custom-cabinetry-vs-semi-custom-vs-stock/'],
  },
  {
    path: '/custom-cabinetry/staten-island/',
    nav: 'Custom Cabinetry, Staten Island',
    title: 'Custom Cabinetry in Staten Island & NYC: Design, Supply, Install',
    h1: 'Custom cabinetry in Staten Island and New York City',
    description: 'Custom kitchens, pantries, built-ins, closets and millwork, designed as part of the room, supplied through our manufacturing partner and installed by one team.',
    quick: 'Studio Visionary offers custom cabinetry as one service: we design it as part of the room, supply it through our manufacturing partner, and install it. One set of drawings, one schedule and one team responsible for the fit.',
    cta: 'cabinetry',
    projects: [P_KITCHEN],
    sections: [
      { h: 'What we build', html: `<ul><li>Kitchens and islands</li><li>Pantries and back kitchens</li><li>Bathroom vanities</li><li>Built-in shelving, media walls and window seats</li><li>Closets, mudrooms and home offices</li><li>Panelled appliances, integrated hoods and furniture-style details</li></ul>` },
      { h: 'Design, supply and install in one place', html: `<p>The usual way to buy cabinets splits the job across three parties: one designs, one supplies and one installs. When a measurement is off, each points at the others. Here the same team draws the room, orders the cabinetry to those drawings and installs it.</p>` },
      { h: 'How it works', html: `<ol><li><strong>Free consultation</strong> about the room and how you use it.</li><li><strong>Measure and design.</strong> The cabinetry is drawn as part of the whole room, with 3D views and renderings.</li><li><strong>You approve</strong> the drawings, wood, finish, door style and hardware.</li><li><strong>Manufacture.</strong> Every cabinet is made to the exact dimension.</li><li><strong>Install,</strong> coordinated with your contractor's schedule or ours.</li></ol>` },
      { h: 'When custom is worth it', html: `<ul><li>Older houses with walls that are not square</li><li>Small kitchens where every inch of wall matters</li><li>Tall or low ceilings and awkward corners</li><li>Rooms beyond the kitchen, where catalog sizes rarely fit</li></ul>
<p>For a side-by-side of the options, read <a href="/blog/custom-cabinetry-vs-semi-custom-vs-stock/">custom vs semi-custom vs stock cabinetry</a>.</p>` },
      { h: 'Order early', html: `<p>Custom cabinetry is a long-lead item. The lead time for your project is confirmed when the drawings are approved, and ordering as soon as the design is final keeps it from holding up construction.</p>` },
    ],
    faqs: [
      { q: 'Do you install the cabinetry you design?', a: 'Yes. Custom cabinetry is offered as design, supply and install, so one team is responsible for the drawings, the product and the fit.' },
      { q: 'Can you design cabinetry for rooms other than the kitchen?', a: 'Yes. We design and install pantries, vanities, built-ins, media walls, closets, mudrooms and home offices.' },
      { q: 'How long does custom cabinetry take?', a: 'Lead time depends on the size of the order and the finish. It is confirmed when your drawings are approved, and we recommend ordering as soon as the design is final.' },
      { q: 'Will I see the cabinetry before it is made?', a: 'Yes. You approve dimensioned drawings and 3D views of the room, including wood, finish, door style and hardware, before anything is manufactured.' },
    ],
    related: ['/interior-design/staten-island/', '/3d-rendering/', '/blog/custom-cabinetry-vs-semi-custom-vs-stock/', '/feasibility-study/'],
  },
  {
    path: '/3d-rendering/',
    nav: '3D Rendering',
    title: '3D Rendering & Architectural Visualization | NYC, NJ & Remote',
    h1: '3D rendering and architectural visualization',
    description: 'Photorealistic renderings and 3D models of homes, additions, interiors and developments, for homeowners, builders and developers in New York, New Jersey and anywhere remotely.',
    quick: 'Studio Visionary produces photorealistic renderings and 3D models of homes, additions, interiors, commercial spaces and developments. Homeowners use them to decide before building, builders use them to win bids, and developers use them to market a project before it exists.',
    cta: 'pro',
    projects: [P_DEV, P_GOLF, P_KITCHEN],
    sections: [
      { h: 'What we render', html: `<ul><li>Exterior renderings of houses, additions and facades</li><li>Interior renderings of kitchens, baths, living spaces and commercial interiors</li><li>3D massing models for early planning</li><li>Site and aerial views for developments</li><li>Presentation boards for boards, lenders and investors</li></ul>` },
      { h: 'Who uses renderings, and why', html: `<ul><li><strong>Homeowners</strong> see the room before paying to build it, and change it while changes are free.</li><li><strong>Builders and contractors</strong> present a finished room at the bid meeting. See <a href="/blog/design-partner-for-contractors-win-more-jobs/">how a design partner helps contractors close jobs</a>.</li><li><strong>Developers and investors</strong> pre-market, pre-lease and raise money before construction is finished.</li><li><strong>Brands</strong> approve a space before signing off on fit-out.</li></ul>` },
      { h: 'What we need from you', html: `<ul><li>Drawings if you have them: plans, elevations, a survey</li><li>Or measurements and photos of the existing space</li><li>Material and style references</li><li>The views you need and where they will be used</li></ul>` },
      { h: 'Rendering as part of a larger project', html: `<p>The same 3D model does more than one job. In a <a href="/feasibility-study/">Feasibility Study</a> it compares layouts on your actual house. In an <a href="/interior-design/staten-island/">interior design package</a> it becomes the renderings you approve. On a development it becomes the marketing.</p>` },
      { h: 'Where we work', html: `<p>Rendering is fully remote, so we work with clients anywhere. Most of our projects are in New York City and New Jersey, with development work as far as California.</p>` },
    ],
    faqs: [
      { q: 'What do you need to produce a rendering?', a: 'Drawings if they exist, or measurements and photos of the space, plus material and style references and the views you need.' },
      { q: 'Can you render a space that does not exist yet?', a: 'Yes. That is the main use of a rendering: showing an addition, interior or development before it is built.' },
      { q: 'Do you work with contractors and developers?', a: 'Yes. Builders use our renderings in sales presentations and developers use them for marketing, approvals and fundraising.' },
      { q: 'Do you offer rendering outside New York?', a: 'Yes. Rendering is produced remotely, so location does not matter.' },
    ],
    related: ['/interior-design/staten-island/', '/feasibility-study/', '/blog/design-partner-for-contractors-win-more-jobs/', '/blog/feasibility-study-before-buying-investment-property/'],
  },
  {
    path: '/interior-design/',
    nav: 'Interior Design',
    title: 'Interior Design with 3D Renderings | Online & In Person | Studio Visionary',
    h1: 'Interior design you can see before you buy anything',
    description: 'Style direction, 3D design and photorealistic renderings for any room, with material selections and a furniture schedule. Online for clients anywhere, in person around New York City and New Jersey.',
    quick: 'Studio Visionary designs interiors in 3D: you get a style direction, a layout, photorealistic renderings of your actual room, material selections and a furniture schedule. Most interior work needs no permit and no filed drawings, so a project can start this week and be done remotely from measurements and photos.',
    cta: 'interiors',
    projects: [P_KITCHEN, P_BASEMENT, P_GOLF],
    sections: [
      { h: 'What you get', html: `<ul><li><strong>Style direction.</strong> Moodboards that settle color, material and mood before money is spent.</li><li><strong>A 3D design of your room,</strong> built from your measurements and photos.</li><li><strong>Photorealistic renderings</strong> so you approve the finished look in advance.</li><li><strong>Material and finish selections:</strong> flooring, tile, stone, paint, lighting, hardware.</li><li><strong>A furniture schedule</strong> with every piece listed and sized to fit.</li><li><strong>Cabinetry and detail drawings</strong> where the room needs built-ins or a kitchen.</li></ul>` },
      { h: 'Three ways to work with us', html: `<ul><li><strong>Style consultation.</strong> A focused session on one room: direction, palette and what to change first.</li><li><strong>Room design in 3D.</strong> One room or a whole floor, designed, rendered and specified, delivered remotely.</li><li><strong>Full interior design.</strong> Every room, every selection, cabinetry, and support through installation or construction.</li></ul><p>Pricing depends on the number of rooms and views, and is quoted on your free consultation.</p>` },
      { h: 'No permit, no stamp, no waiting', html: `<p>Style guidance, furniture, finishes, lighting fixtures, paint, flooring and cabinetry are design decisions. They generally do not need a building permit or drawings filed by a licensed engineer or architect, so there is no approval queue between you and a finished room. If a project does grow into moving walls, plumbing or structure, we tell you, and that part is handled with the appropriate licensed professionals.</p>` },
      { h: 'How it works remotely', html: `<ol><li><strong>Free consultation</strong> by video.</li><li><strong>You send</strong> measurements, photos and anything you already love or own.</li><li><strong>Concept.</strong> Moodboards and a layout for your approval.</li><li><strong>3D design and renderings.</strong> You see the room and request changes.</li><li><strong>Final package.</strong> Selections, furniture schedule and drawings, ready to order and install.</li></ol>` },
      { h: 'Who it is for', html: `<ul><li>Homeowners furnishing a new home or refreshing rooms that never came together</li><li>Renovators who want the kitchen, bath or basement decided before the contractor starts</li><li>Business owners opening a cafe, studio, office or shop</li><li>Builders and investors who need a finished look to sell or lease</li></ul>` },
    ],
    faqs: [
      { q: 'Do I need a permit for interior design work?', a: 'Usually not. Cosmetic work such as paint, flooring, furniture, lighting fixtures and cabinetry generally needs no permit. Moving walls, plumbing, gas or structure does, and your building department has the final say.' },
      { q: 'Can you design my room without visiting?', a: 'Yes. We work from your measurements and photos, meet by video, and deliver the 3D design, renderings and schedules digitally.' },
      { q: 'What is the difference between style guidance and full interior design?', a: 'Style guidance sets a direction and a list of changes for one room. Full interior design specifies every finish and piece, includes drawings and renderings, and supports the project through installation.' },
      { q: 'Will the renderings show my actual room?', a: 'Yes. The 3D model is built to your room\'s dimensions, windows and ceiling height, with the selected materials and furniture.' },
      { q: 'How much does interior design cost?', a: 'It depends on the number of rooms and rendered views. You receive a fixed quote after a free 30-minute consultation.' },
    ],
    related: ['/interior-design/staten-island/', '/custom-cabinetry/staten-island/', '/3d-rendering/', '/work/'],
  },
  {
    path: '/work/',
    nav: 'Selected Work',
    title: 'Selected Work: Interiors, Renovations & 3D Rendering | Studio Visionary',
    h1: 'Selected work',
    description: 'Recent projects from Studio Visionary: a basement renovation and a kitchen remodel on Staten Island, a golf simulator lounge in Brooklyn, and renderings for a 56-home development.',
    quick: 'A selection of recent Studio Visionary projects across residential interiors, commercial interiors and development rendering. Each began as a 3D model the client approved before anything was built.',
    cta: 'interiors',
    projects: [P_BASEMENT, P_KITCHEN, P_GOLF, P_DEV],
    sections: [
      { h: 'Residential interiors', html: `<ul><li><strong>Basement renovation, Staten Island.</strong> 1,400 sq ft. Full interior design and build-out of a finished lower level.</li><li><strong>Kitchen remodel, Staten Island.</strong> 225 sq ft. Full design, custom millwork and visualization.</li></ul>` },
      { h: 'Commercial and development', html: `<ul><li><strong>Golf simulator lounge, Brooklyn.</strong> 4,500 sq ft. Interior design, branding, 3D modeling and renderings.</li><li><strong>Residential development, California.</strong> 56 homes. 3D modeling and renderings.</li></ul>` },
      { h: 'How every project starts', html: `<p>Additions and major renovations start with a <a href="/feasibility-study/">Feasibility Study</a>. Interiors start with a concept and a <a href="/interior-design/">3D design of the room</a>. Either way you see it before it is built.</p>` },
    ],
    faqs: [
      { q: 'Do you take both residential and commercial projects?', a: 'Yes. Recent work includes residential kitchens and basements, a commercial lounge and renderings for a residential development.' },
      { q: 'Can I see more examples?', a: 'Yes. More work and process images are shared on the free consultation, matched to the kind of project you are planning.' },
    ],
    related: ['/interior-design/', '/feasibility-study/', '/3d-rendering/', '/custom-cabinetry/staten-island/'],
  },
];

// One-or-two-sentence direct answers shown at the top of each blog post.
export const quickAnswers = {
  'home-addition-cost-staten-island-new-jersey': 'For 2027 planning, budget roughly $300 to $500 per square foot for a finished addition in Staten Island and $250 to $400 in New Jersey. Second stories, kitchens, bathrooms and difficult lots cost more.',
  'do-i-need-a-permit-to-renovate-in-nyc': 'Most construction in New York City needs a Department of Buildings permit, filed by a licensed engineer or architect. Painting, plastering, new cabinets, same-location fixture swaps and other cosmetic work generally do not.',
  'what-is-a-feasibility-study-for-a-home-addition': 'A feasibility study checks what your property allows, shows two to three layouts and gives a rough cost for each, before you pay for full design or hire a contractor.',
  'staten-island-home-addition-zoning-guide': 'Before planning a Staten Island addition, look up four things for your lot: the zoning district, any special district, the flood zone, and whether it is a corner or narrow lot. Together they decide how big and where you can build.',
  'new-jersey-home-addition-rules-setbacks-lot-coverage': 'In New Jersey, your town\'s zoning ordinance decides what you can add. Check five numbers for your zone: setbacks, building coverage, impervious coverage, height and floor area ratio.',
  'home-renovation-mistakes-that-cost-the-most': 'The costliest renovation mistakes are sequencing mistakes: hiring a contractor before there is a design, and designing before checking what the property allows.',
  'concept-set-vs-builder-set-vs-construction-set': 'A concept set shows the design. A builder set adds the dimensions to price and build a simple job. A full construction set adds sections, schedules and details so several contractors can bid on exactly the same thing.',
  'custom-cabinetry-vs-semi-custom-vs-stock': 'Stock cabinets come in fixed sizes at the lowest cost. Semi-custom adds sizes and finishes from a catalog. Custom is made to the inch for one room and makes the most sense in older houses, small kitchens and built-ins.',
  'new-york-building-rules-homeowners-should-know': 'Three recent changes matter most to New York homeowners: new zoning that allows backyard and basement units on many lots, limits on gas equipment in new buildings, and emissions limits on large buildings that affect co-ops and condos.',
  'design-partner-for-contractors-win-more-jobs': 'A design partner gives a contractor drawings and renderings to present at the bid, a dimensioned set to price from, and approved visuals that cut change orders.',
  'feasibility-study-before-buying-investment-property': 'A pre-purchase feasibility study shows what can legally be built on a property, which layout makes the most of it and roughly what it costs, while you can still walk away.',
};
