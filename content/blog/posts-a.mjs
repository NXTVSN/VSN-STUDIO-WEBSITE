// Blog posts 1-5. Plain data; scripts/build-blog.mjs turns each into a static page at /blog/<slug>/.
// Wording rule: Studio Visionary is a design studio. Never describe it as an architect or as
// providing architectural, engineering, or permit-filing services.

export const postsA = [
  {
    slug: 'do-i-need-a-permit-to-renovate-in-nyc',
    title: 'Do I Need a Permit to Renovate in NYC? A Homeowner\'s Guide',
    description: 'Which NYC renovations need a Department of Buildings permit, which do not, and how to find out before you spend money on design or demolition.',
    tag: 'NYC',
    cta: 'study',
    intro: `<p>Most New York City homeowners ask this question after they have already picked a contractor. It is better asked first, because the answer changes your budget, your timeline and who needs to be on your team.</p>
<p>The short version: the NYC Department of Buildings (DOB) says most construction in the city needs its approval and a permit. A short list of minor and cosmetic work does not. The hard part is the middle, where a kitchen or bathroom "refresh" quietly becomes permit work.</p>`,
    sections: [
      { h: 'Work that usually does not need a permit', html: `<p>The DOB's own guidance lists these as examples of work that does not require a permit:</p>
<ul><li>Painting and plastering</li><li>Installing new kitchen cabinets</li><li>Replacing plumbing fixtures in the same location</li><li>Non-structural roof repair</li><li>New flooring and other cosmetic finishes</li></ul>
<p>Even here, your contractor still needs a Home Improvement Contractor license from the city, and a co-op or condo board can ask for more than the city does.</p>` },
      { h: 'Work that usually does need a permit', html: `<p>The DOB says most kitchen and bathroom renovations need a permit application, and that application has to be filed by a New York licensed Professional Engineer or Registered Architect. Common triggers:</p>
<ul><li>Moving or adding plumbing, such as relocating a sink or adding a bathroom</li><li>Rerouting gas piping</li><li>Adding electrical circuits or outlets (electrical work is filed by a licensed electrician)</li><li>Removing or moving walls, especially load-bearing ones</li><li>Any addition, dormer, deck or change to the outside of the building</li><li>Changing how a space is used, such as finishing a basement as living space</li></ul>` },
      { h: 'The grey area, and how to get out of it', html: `<p>Plenty of projects sit between the two lists. Opening a kitchen to a dining room, converting a tub to a shower, or finishing a basement can each go either way depending on what is behind the wall.</p>
<p>The DOB's advice for these is to have a licensed engineer or architect assess whether a permit is required. Before you get to that point, a design-first step helps: put the layout on paper, see exactly which walls, pipes and openings change, and then take a clear scope to the licensed professional and the contractor. That is what our <a href="/campaign">Feasibility Study</a> is for.</p>` },
      { h: 'What a permit adds to your budget and schedule', html: `<p>Permit work adds professional fees, filing fees and review time. It also adds protection: inspections, a record that the work was done legally, and fewer problems when you sell or refinance. Unpermitted work is one of the most common reasons a sale stalls in New York City.</p>
<p>Plan for it at the start. A realistic schedule has design first, then filing, then construction, with long-lead items such as custom cabinetry ordered while the paperwork moves.</p>` },
      { h: 'A simple order of operations', html: `<ol><li>Write down what you want to change, room by room.</li><li>Get the layout drawn so the scope is specific.</li><li>Confirm permit needs with the DOB guidance and a licensed professional.</li><li>Price the same drawings with two or three contractors.</li><li>Order long-lead materials, then build.</li></ol>` },
    ],
    faqs: [
      { q: 'Can I replace my kitchen cabinets in NYC without a permit?', a: 'The NYC Department of Buildings lists cabinet installation as work that does not need a permit. If the project also moves plumbing, gas or electrical, those parts usually do.' },
      { q: 'Who files a renovation permit in NYC?', a: 'Permit applications for most renovation work are filed by a New York licensed Professional Engineer or Registered Architect. Studio Visionary is a design studio and does not file permits; we prepare the design so that step is faster and clearer.' },
      { q: 'Does a co-op or condo have its own rules?', a: 'Yes. Most boards require an alteration agreement and can ask for drawings, insurance and approvals beyond what the city requires. Ask your managing agent for the alteration package before you design.' },
    ],
    sources: [
      { label: 'NYC Department of Buildings: Does my project require a permit?', url: 'https://www.nyc.gov/site/buildings/property-or-business-owner/do-i-need-a-permit.page' },
      { label: 'NYC Department of Buildings: Renovating kitchens and bathrooms', url: 'https://www.nyc.gov/site/buildings/property-or-business-owner/renovating-kitchens-bathrooms.page' },
    ],
  },
  {
    slug: 'what-is-a-feasibility-study-for-a-home-addition',
    title: 'What Is a Feasibility Study, and Why Do One Before You Hire a Contractor?',
    description: 'A feasibility study tells you what your property allows, what layouts work and roughly what they cost, before you pay for full design or sign with a builder.',
    tag: 'Planning',
    cta: 'study',
    intro: `<p>The most expensive mistakes in a home addition happen before anything is built. A family pays for a full set of drawings and then learns the addition is two feet too close to the property line. Or three contractors price three different ideas, and none of the numbers can be compared.</p>
<p>A feasibility study is the step that prevents both. It answers three questions in order: what are you allowed to build, what should you build, and roughly what will it cost.</p>`,
    sections: [
      { h: 'What it covers', html: `<ul><li><strong>Zoning and site review.</strong> Setbacks, lot coverage, height limits, flood zones and any special district rules that apply to your lot.</li><li><strong>Two to three layouts in 3D.</strong> Real options modelled on your actual house, so you can compare them side by side.</li><li><strong>A planning-level cost range for each layout.</strong> Not a contractor bid, but close enough to choose a direction and set a budget.</li><li><strong>A review call.</strong> We walk through the options and what each one would take to build.</li></ul>` },
      { h: 'What it is not', html: `<p>It is not a permit set and it is not a construction set. It is a design and planning document that comes before those. Its job is to make sure the money you spend next is spent on the right project.</p>` },
      { h: 'When it pays for itself', html: `<p>A study is worth doing when any of these are true:</p>
<ul><li>You are adding square footage, a second floor, a dormer or a garage conversion.</li><li>Your lot is small, on a corner, on a slope or near water.</li><li>You are deciding between renovating and moving.</li><li>You are buying a house and want to know what it can become before you close.</li><li>You want contractors to price the same thing.</li></ul>` },
      { h: 'What happens after', html: `<p>You pick a layout, or you decide not to build, which is also a good outcome if the numbers do not work. If you move forward with Studio Visionary, part of the study fee is credited toward your Concept Design Set or Interior Design package. From there the design can go to your builder, or we can stay with the project through construction alongside our contractor partners.</p>` },
      { h: 'How to prepare', html: `<ul><li>Your property survey, if you have one</li><li>Photos of each side of the house and the rooms that will change</li><li>A short list of what is not working today</li><li>A budget range you are comfortable with, even a rough one</li></ul>` },
    ],
    faqs: [
      { q: 'How long does a feasibility study take?', a: 'It depends on the property and how much information is available. We confirm a delivery date once we have your survey and photos.' },
      { q: 'Do I need a survey before a feasibility study?', a: 'It helps a great deal. A survey shows your exact lot lines, which decide how far you can build. If you do not have one, we can start from public records and flag what needs to be confirmed.' },
      { q: 'Is the cost range in a feasibility study a quote?', a: 'No. It is a planning estimate based on size, complexity and current regional costs. A contractor bid on a finished drawing set is what fixes the price.' },
    ],
    sources: [],
  },
  {
    slug: 'staten-island-home-addition-zoning-guide',
    title: 'Staten Island Home Additions: A Zoning Guide by Neighborhood',
    description: 'What Staten Island homeowners should check before planning an addition: zoning districts, special districts, flood zones and the new rules for backyard and basement units.',
    tag: 'Staten Island',
    cta: 'study',
    intro: `<p>Staten Island is the most house-and-yard borough in New York City, which makes it the borough where additions make the most sense. It is also the borough with the most layered rules. Two houses a mile apart can have very different limits.</p>
<p>This guide covers what to look up before you sketch anything. It is general information, not a ruling on your lot. The city's zoning map and the Department of Buildings have the final word.</p>`,
    sections: [
      { h: 'Start with your zoning district', html: `<p>Most of Staten Island's residential land is zoned R1, R2 or R3, the city's lower-density districts. Your district sets the basics: how much floor area you can build, how tall, how far from each lot line, and how much of the yard has to stay open.</p>
<p>You can look up any address for free on the city's zoning map, ZoLa. Write down the district and any special district or overlay shown for your lot.</p>` },
      { h: 'Check for a special district', html: `<p>Large parts of the island sit inside special districts that add rules on top of the base zoning. Three matter most for additions:</p>
<ul><li><strong>South Shore</strong> (Tottenville, Annadale, Great Kills, Eltingville, Huguenot): much of this area is in the Special South Richmond Development District, with rules on trees, open space and building height.</li><li><strong>The hills</strong> (Todt Hill, Grymes Hill, Emerson Hill, Ward Hill, parts of St. George): hillside rules limit how much of a sloped lot can be covered and disturbed.</li><li><strong>Natural areas</strong> (parts of Todt Hill, Dongan Hills, the Greenbelt edge): extra review to protect natural features.</li></ul>
<p>If your lot is in one of these, expect more drawings and more time, and get the zoning read done before design.</p>` },
      { h: 'Check the flood map', html: `<p>The East Shore and South Shore (Midland Beach, New Dorp Beach, Oakwood Beach, Great Kills, Tottenville's waterfront) include mapped flood zones. Building in a flood zone can affect how high a new floor has to be, what can go in a basement, and what your insurance costs after the work. Check the FEMA flood map and the city's flood hazard mapper for your address.</p>` },
      { h: 'Corner lots, narrow lots and older houses', html: `<p>On the North Shore (West Brighton, Port Richmond, St. George, Stapleton), lots are often narrow and houses are older. Many existing houses already sit closer to the lot line than today's rules allow. That does not stop an addition, but it shapes where it can go: usually up or to the rear.</p>
<p>Corner lots have two front yards under the zoning rules, which shrinks the buildable area more than owners expect.</p>` },
      { h: 'Backyard cottages and basement apartments', html: `<p>The city's City of Yes for Housing Opportunity zoning changes allow accessory dwelling units, such as backyard cottages, garage conversions and basement apartments, for one- and two-family homes in low-density districts. The city notes there are restrictions on certain types in certain areas, tied to flooding and neighborhood context, and sources differ on owner-occupancy and timing details.</p>
<p>If an extra unit is part of your plan, confirm what applies to your lot with the Department of City Planning and the Department of Buildings before you design around it.</p>` },
      { h: 'What to do with all of this', html: `<p>Gather five things: your zoning district, any special district, your flood zone, your survey, and photos of the house. With those, a designer can tell you what is realistic. That is the first half of our <a href="/campaign">Feasibility Study</a>; the second half is two to three layouts in 3D with a cost range for each.</p>` },
    ],
    faqs: [
      { q: 'How do I find my zoning on Staten Island?', a: 'Search your address on ZoLa, the NYC Department of City Planning zoning map. It shows your zoning district and any special districts or overlays.' },
      { q: 'Can I build a second story on my Staten Island house?', a: 'Often yes, but it depends on your district height limit, your remaining floor area, and any special district rules. A zoning read of your specific lot answers it.' },
      { q: 'Do I need a permit for a home addition on Staten Island?', a: 'Yes. Additions need a Department of Buildings permit, filed by a New York licensed engineer or architect. Design work comes first so the filing is based on a layout you have already chosen.' },
    ],
    sources: [
      { label: 'ZoLa: NYC zoning and land use map', url: 'https://zola.planning.nyc.gov/' },
      { label: 'NYC Department of City Planning: City of Yes for Housing Opportunity', url: 'https://www.nyc.gov/content/planning/pages/our-work/plans/citywide/city-of-yes-housing-opportunity' },
      { label: 'FEMA Flood Map Service Center', url: 'https://msc.fema.gov/portal/home' },
    ],
  },
  {
    slug: 'new-jersey-home-addition-rules-setbacks-lot-coverage',
    title: 'Home Additions in New Jersey: Setbacks, Lot Coverage and What Your Town Allows',
    description: 'How New Jersey zoning works for home additions: setbacks, lot coverage, height, variances and permits, and how to check your town before you design.',
    tag: 'New Jersey',
    cta: 'study',
    intro: `<p>New Jersey has one statewide construction code and hundreds of local zoning ordinances. The code says how to build. Your town's zoning says whether you can build it there at all. Homeowners usually meet the second one too late.</p>
<p>Here is how to read your town's rules before you spend money on drawings.</p>`,
    sections: [
      { h: 'Five numbers decide most additions', html: `<ul><li><strong>Setbacks.</strong> The minimum distance from the front, side and rear lot lines. Rear and side setbacks decide how far an addition can extend.</li><li><strong>Building coverage.</strong> The share of your lot that can be under roof.</li><li><strong>Impervious coverage.</strong> Buildings plus driveways, patios and walks. Many towns cap this separately, and it is the limit people forget.</li><li><strong>Height.</strong> Usually in feet and in stories. It decides whether a second floor or a taller roof is possible.</li><li><strong>Floor area ratio.</strong> Some towns limit total floor area relative to lot size.</li></ul>
<p>Every one of these is in your town's zoning ordinance, listed by zone. Most towns publish it online; your tax record or the zoning office can tell you your zone.</p>` },
      { h: 'Zoning approval and construction permits are separate', html: `<p>Most towns want a zoning permit or zoning review first, confirming the addition meets the numbers above. The construction permit comes after, under the state's Uniform Construction Code, with plan review and inspections by the local construction office.</p>
<p>Some work needs no construction permit at all. The state classifies things like interior and exterior painting and other routine repairs as ordinary maintenance. An addition is never in that category.</p>` },
      { h: 'If your design does not fit: variances', html: `<p>If an addition breaks a setback or coverage limit, you can apply to the town's zoning board for a variance. It means an application, a fee, notice to neighbors and a public hearing, and it adds months. Boards approve many reasonable requests, but it is not automatic.</p>
<p>The better path is to know the limits first and design inside them where you can. A design that needs no variance is cheaper and faster than a slightly larger one that does.</p>` },
      { h: 'Things that surprise New Jersey homeowners', html: `<ul><li><strong>Corner lots</strong> often have two front yards, each with a front setback.</li><li><strong>Older houses</strong> may already sit inside today's setbacks. That is usually allowed to remain, but extending the same wall can trigger a variance.</li><li><strong>Shore and river towns</strong> have flood rules that affect floor heights and what can be built at ground level.</li><li><strong>Detached garages, sheds and pool houses</strong> have their own setback and size rules.</li><li><strong>Tree and stormwater rules</strong> can apply once you add enough roof or paving.</li></ul>` },
      { h: 'How to check your town in an afternoon', html: `<ol><li>Find your zone on the tax map or by calling the zoning office.</li><li>Open the zoning ordinance and find the bulk schedule for your zone.</li><li>Pull out your survey and measure what you have now against each limit.</li><li>Note how much room is left in each direction and in coverage.</li></ol>
<p>If you would rather hand that off, it is the first part of our <a href="/campaign">Feasibility Study</a>. We work with homeowners across New Jersey remotely, from your survey and photos.</p>` },
    ],
    faqs: [
      { q: 'How close to the property line can I build an addition in New Jersey?', a: 'It depends on your town and your zone. Each municipality sets its own front, side and rear setbacks in its zoning ordinance. Check the bulk schedule for your zone or ask the zoning office.' },
      { q: 'What is impervious coverage?', a: 'The share of your lot covered by surfaces that do not absorb water: the house, garage, driveway, patios and walks. Many New Jersey towns cap it, and a new addition or patio can push a lot over the limit.' },
      { q: 'Do I need a variance for my addition?', a: 'Only if the design exceeds a zoning limit such as a setback, coverage or height. A zoning read before design tells you whether you can avoid one.' },
    ],
    sources: [
      { label: 'New Jersey Department of Community Affairs: Division of Codes and Standards', url: 'https://www.nj.gov/dca/codes/' },
      { label: 'N.J.A.C. 5:23-2.7, ordinary maintenance', url: 'https://www.law.cornell.edu/regulations/new-jersey/N-J-A-C-5-23-2-7' },
    ],
  },
  {
    slug: 'home-renovation-mistakes-that-cost-the-most',
    title: 'Seven Renovation Mistakes That Cost Homeowners the Most',
    description: 'The planning and design mistakes that add the most cost to a home renovation or addition, and how to avoid each one before construction starts.',
    tag: 'Planning',
    cta: 'study',
    intro: `<p>Renovations rarely go over budget because of one big surprise. They go over because of decisions made in the wrong order. These are the seven we see most, and each one is avoidable on paper.</p>`,
    sections: [
      { h: '1. Hiring a contractor before there is a design', html: `<p>Without drawings, every contractor prices their own idea of the job. The lowest number wins, and the gaps come back later as change orders. A drawing set lets you compare bids line by line.</p>` },
      { h: '2. Designing before checking what the property allows', html: `<p>Setbacks, lot coverage and height limits decide the size of an addition. Checking them after design means paying for design twice. Check first.</p>` },
      { h: '3. Choosing finishes before fixing the layout', html: `<p>Tile and paint are the fun part, so people start there. But a kitchen with the wrong layout is still the wrong kitchen in a nicer color. Settle where the walls, doors and storage go, then choose materials.</p>` },
      { h: '4. Gutting a kitchen that only needed a refresh', html: `<p>National cost-versus-value studies keep showing the same thing: a minor kitchen remodel returns far more of its cost at resale than a major one. If the layout works, keep the boxes and the plumbing where they are, and spend on counters, fronts, lighting and hardware.</p>` },
      { h: '5. Forgetting long lead times', html: `<p>Custom cabinetry, windows, special-order tile and appliances can take two to four months. Ordered late, they stop a job for weeks while you pay for a crew to wait. Order them as soon as the design is final.</p>` },
      { h: '6. No contingency', html: `<p>Old houses hide things. Carry ten to fifteen percent of the construction budget for what you find behind the walls, and decide in advance what you would cut if you need it.</p>` },
      { h: '7. Changing your mind during construction', html: `<p>Every change after work starts costs more than the same decision made on paper. 3D views and renderings exist for this reason: you see the room, change it, and change it again while it is still free.</p>` },
      { h: 'The pattern', html: `<p>Every one of these is a sequencing problem. Property first, layout second, drawings third, pricing fourth, building last. Our <a href="/campaign">Feasibility Study</a> covers the first two steps for a fixed fee, and part of it is credited toward your design package if you continue.</p>` },
    ],
    faqs: [
      { q: 'What is the most common renovation mistake?', a: 'Getting contractor prices before there are drawings. Without a defined scope, bids cannot be compared and the final cost drifts through change orders.' },
      { q: 'How much contingency should I budget for a renovation?', a: 'Ten to fifteen percent of the construction cost is a common planning range, and more for older houses or work that opens up walls and floors.' },
    ],
    sources: [
      { label: '2025 Cost vs. Value Report', url: 'https://www.costvsvalue.com/' },
    ],
  },
];
