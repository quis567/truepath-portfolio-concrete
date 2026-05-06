#!/usr/bin/env node
/**
 * Service-area page generator for Titan Crest Concrete.
 *
 * Generates one HTML file per city in CITIES[] into ./service-areas/.
 * Sarasota (HQ) is hand-written — this script generates the other 11.
 *
 * Reusable on future TruePath contractor sites: change BUSINESS, swap CITIES,
 * tweak the template if needed. Run with `node generate-service-areas.js`.
 */

const fs = require('fs');
const path = require('path');

const BUSINESS = {
  name: 'Titan Crest Concrete',
  trade: 'Concrete',
  phone: '(555) 123-4567',
  phoneDigits: '5551234567',
  email: 'info@titancrestconcrete.com',
  hqCity: 'Sarasota',
  hqState: 'FL',
  region: 'Sarasota and Manatee counties',
};

// Each city has unique content. Order in array also drives related-city defaults.
const CITIES = [
  {
    slug: 'bradenton',
    name: 'Bradenton',
    drive: '15 min north',
    blurb: 'Manatee County seat. Concrete work for established neighborhoods, riverfront homes, and West Bradenton communities.',
    intro: 'Bradenton is a city in transition — historic riverfront neighborhoods meeting fast-growing developments to the east. We pour driveways, repair aging slabs, and finish patios across both halves of the city.',
    contextParagraphs: [
      `Bradenton's housing stock leans older than Sarasota's — many homes in the West Bradenton, Cortez, and Riverview corridors were built in the 1960s and 70s, and their original concrete is reaching the end of its serviceable life. Replacement driveways and walkways are our most common Bradenton call. We typically find tired sub-base, no rebar, and inadequate joint spacing — fixable, but only with a full tear-out and re-pour.`,
      `On the east side of the city, the story flips. Developments around SR-64 and the Lakewood Ranch corridor are newer construction, and the work there leans toward custom decorative patios, pool decks, and outdoor living slabs. Different prep, different finishes, same standards.`,
    ],
    neighborhoods: ['Downtown Bradenton', 'West Bradenton', 'Cortez', 'River Oaks', 'Whitfield Estates', 'Bayshore Gardens', 'Palma Sola', 'Riverview', 'Manatee River area'],
    commonProjects: [
      `<strong>Driveway replacements</strong> dominate our Bradenton schedule. Many homes need a full new pour, not a patch — and we'll tell you straight if that's what your driveway needs.`,
      `<strong>Pool deck overlays</strong> are common in older Bradenton neighborhoods, where 1980s pool decks need modern resurfacing rather than full replacement.`,
      `<strong>Riverfront patios</strong> on the Manatee River require careful drainage planning — we slope and joint patios to handle storm runoff and tidal influence.`,
    ],
    considerations: [
      `<strong>Tidal flooding zones:</strong> Some Manatee River-adjacent properties sit in flood zones. We coordinate elevations carefully and pour to current code.`,
      `<strong>Older sub-bases:</strong> Bradenton's older neighborhoods often have inadequate or compacted-out original sub-base. We re-prep before pouring — non-negotiable.`,
      `<strong>Manatee County permits:</strong> Bradenton residential work falls under Manatee County rules, which we navigate regularly.`,
    ],
    related: ['sarasota', 'palmetto', 'anna-maria-island'],
  },
  {
    slug: 'venice',
    name: 'Venice',
    drive: '25 min south',
    blurb: 'Italian-themed downtown and beach communities. Driveways, patios, and pool decks built for Gulf-coast living.',
    intro: 'Venice is one of the Suncoast\'s most distinctive cities — a planned Italian-themed downtown, a busy retiree population, and a beach community that\'s aging gracefully. We work across Venice Island, the mainland communities, and out to Jacaranda.',
    contextParagraphs: [
      `Venice has one of the highest concentrations of single-story ranch homes on the Gulf Coast — most built between 1960 and 1990, most still on their original driveways. That tells us something the homeowners often haven't realized yet: those slabs are well past their design life. Cracks aren't aesthetic anymore, they're structural. Our most common Venice job is the "I just want this fixed" call that turns into a planned full-replacement after a real on-site assessment.`,
      `Venice Island and the South Venice waterfront communities present their own challenges. Salt air, occasional storm surge, and limited driveway widths in older subdivisions all factor in. We pour for those constraints, not against them.`,
    ],
    neighborhoods: ['Venice Island', 'Venice Gardens', 'South Venice', 'Eastgate', 'Venezia Park', 'Jacaranda West', 'Bird Bay', 'The Venice Golf & Country Club area'],
    commonProjects: [
      `<strong>Full driveway replacements</strong> for original 1960s–1980s pours that have outlived their design life.`,
      `<strong>Walkway and step repair</strong> for Venice Island homes where settling and root pressure have shifted approach paths.`,
      `<strong>Lanai and pool deck refinishing</strong> for retiree clients who want to refresh their outdoor space without a full rebuild.`,
    ],
    considerations: [
      `<strong>Salt air on Venice Island:</strong> We use higher-grade sealants on island work — standard sealant doesn't hold up against bay breeze and salt humidity.`,
      `<strong>Older HOAs and architectural rules:</strong> Several Venice communities have HOA requirements on driveway color, finish, and even pour schedule. We comply.`,
      `<strong>Retiree-friendly scheduling:</strong> Many of our Venice clients are seasonal residents. We coordinate around their schedule and provide remote project updates.`,
    ],
    related: ['nokomis', 'osprey', 'north-port'],
  },
  {
    slug: 'lakewood-ranch',
    name: 'Lakewood Ranch',
    drive: '20 min east',
    blurb: 'Master-planned community with strict architectural standards. Decorative finishes and HOA-compliant work.',
    intro: 'Lakewood Ranch is one of the largest master-planned communities in Florida — and one of the most carefully governed. Every concrete project here has architectural review, color guidelines, and finish standards. We work within them.',
    contextParagraphs: [
      `Lakewood Ranch is unique in our service area: nearly all homes are post-2000 construction, sub-bases are well-prepped, and most original driveways are still serviceable. So our work here skews toward additions and decorative upgrades rather than replacements. Stamped patios, custom pool decks, fire-pit pads, and outdoor kitchen slabs are the bulk of our LWR project list.`,
      `The HOA review process here is real. Each village within Lakewood Ranch — Country Club, Greenbrook, Heritage Harbour, Esplanade, Mallory Park — has its own architectural review board with its own standards on color, finish texture, joint spacing, and visible aggregate. We've worked through approval processes in most of them and know what flies.`,
    ],
    neighborhoods: ['Country Club East', 'Country Club West', 'Greenbrook', 'Heritage Harbour', 'Esplanade', 'Mallory Park', 'Edgewater', 'Summerfield', 'Lorraine Lakes', 'Cresswind'],
    commonProjects: [
      `<strong>Custom stamped patios</strong> with travertine, slate, or seamless skin patterns — typically integrating with existing pool decks.`,
      `<strong>Outdoor kitchen pads</strong> sized to grill island and counter dimensions, with proper drainage and finish to match adjacent decking.`,
      `<strong>Driveway aprons and decorative borders</strong> — many homeowners want to upgrade the curb appeal of an otherwise-functional driveway with a stained or stamped border.`,
    ],
    considerations: [
      `<strong>Architectural review packages:</strong> We prepare ARB submissions including pour plans, finish samples, and color chips when the village requires it.`,
      `<strong>Subcontractor coordination:</strong> Lakewood Ranch projects often involve concurrent landscaping, screen enclosure, or hardscape contractors. We coordinate scheduling so you're not running interference.`,
      `<strong>Builder warranty considerations:</strong> Recent-build homes still under builder warranty need additions installed in a way that doesn't void coverage. We work around that.`,
    ],
    related: ['sarasota', 'bradenton', 'parrish'],
  },
  {
    slug: 'north-port',
    name: 'North Port',
    drive: '35 min south',
    blurb: 'One of Florida\'s fastest-growing cities. New driveways, pool decks, and slabs across Wellen Park and beyond.',
    intro: 'North Port has been one of the fastest-growing cities in Florida for the better part of a decade. Wellen Park, the city\'s flagship master-planned development, is delivering hundreds of new homes a year. We pour, finish, and add to the work that builders started.',
    contextParagraphs: [
      `North Port projects split into two distinct buckets. The first is brand-new construction work — pool decks, lanai extensions, and outdoor kitchen pads added to homes that closed in the last 1–3 years. Builders deliver the bare minimum slab; homeowners hire us to make the outdoor space actually usable.`,
      `The second bucket is repair work in older North Port — homes built in the 1980s and 1990s when the city was still mostly empty lots. Those original driveways are long past warranty, often cracked through, and frequently sitting on inadequate sub-base. Replacement is usually the right call.`,
    ],
    neighborhoods: ['Wellen Park', 'Toledo Blade', 'Heron Creek', 'Sabal Trace', 'West Villages', 'Talon Bay', 'Bobcat Trail', 'Country Club Estates', 'Cocoplum'],
    commonProjects: [
      `<strong>Lanai extensions and outdoor kitchens</strong> on Wellen Park homes — the original pool deck rarely covers what a homeowner actually wants.`,
      `<strong>New driveway pours</strong> for homes that are getting a re-do, an extension, or a side parking pad.`,
      `<strong>Storage and shed slabs</strong> — North Port lots are larger than coastal lots, and many homeowners add detached structures.</p>`,
    ],
    considerations: [
      `<strong>Wellen Park HOA:</strong> Architectural review applies for visible exterior concrete. We've submitted plans through their process and know what they approve.`,
      `<strong>Sandy soils:</strong> Much of North Port sits on sandy fill. We prep sub-base accordingly — undersized prep here leads to settlement cracks within 2–3 years.`,
      `<strong>Drive-time logistics:</strong> We schedule North Port work in dedicated days to keep crew time efficient — your project gets a focused team, not a half-day visit.`,
    ],
    related: ['venice', 'osprey'],
  },
  {
    slug: 'osprey',
    name: 'Osprey',
    drive: '15 min south',
    blurb: 'Tucked between Sarasota and Venice. Bayfront homes, established communities, and Casey Key access.',
    intro: 'Osprey is a quiet, established community along the bayfront between Sarasota and Venice. Older custom homes, mature landscaping, and a mix of full-time residents and seasonal owners.',
    contextParagraphs: [
      `Osprey work skews toward repair and refinement rather than new construction. Homes here are typically 30–50 years old, often custom-built, and often on lots that have seen significant landscape evolution. Tree root impact on driveways and walkways is one of our most common Osprey calls — beautiful old oaks have heaved more than one driveway slab during their lives.`,
      `The Bay Street and Oaks Boulevard corridors host some of our highest-end Osprey work. Bayfront homes often have multi-tier driveways, custom-stamped patios, and integrated pool decks that need careful color and finish matching across decades-old original work.`,
    ],
    neighborhoods: ['Bay Street area', 'The Oaks (Bayside / Clubside)', 'Rivendell', 'Bayside', 'Sorrento East', 'Spanish Oaks', 'Casey Key bridge access'],
    commonProjects: [
      `<strong>Driveway repair after root heave</strong> — sometimes patchable, often a full replacement once we assess what's underneath.`,
      `<strong>Lanai and pool deck restoration</strong> for established Osprey homes that want to refresh without rebuilding.`,
      `<strong>Decorative concrete additions</strong> — entryway aprons, walkway expansions, and small patios that add character without major renovation.`,
    ],
    considerations: [
      `<strong>Tree preservation:</strong> Osprey's mature canopy is part of why the area is what it is. We work around it carefully — including using root barriers when warranted.`,
      `<strong>HOA standards (The Oaks):</strong> The Oaks community has detailed architectural standards we comply with on driveway, walkway, and patio work.`,
      `<strong>Seasonal scheduling:</strong> Many Osprey homeowners are seasonal. We coordinate around your in-town schedule or run the project remotely with photo updates.`,
    ],
    related: ['sarasota', 'nokomis', 'venice'],
  },
  {
    slug: 'nokomis',
    name: 'Nokomis',
    drive: '20 min south',
    blurb: 'Calm bayfront community with Casey Key bridge access. Driveways, repairs, and decorative work for coastal homes.',
    intro: 'Nokomis is a smaller, calmer bayfront community south of Osprey. Casey Key is just over the bridge, the schools are highly rated, and the homes are a mix of established neighborhoods and newer custom builds along the bay and inland.',
    contextParagraphs: [
      `Nokomis projects often span both ends of the spectrum: replacing 40-year-old original driveways in established subdivisions like Calusa Lakes, and pouring fresh slabs and decorative patios for newer custom homes east of US-41.`,
      `Casey Key access drives some unique projects — driveways and walkways on Casey Key itself, which require salt-rated mix designs and sealants because the salt air sits heavier on the barrier island. We treat Casey Key work as island work, not mainland work.`,
    ],
    neighborhoods: ['Calusa Lakes', 'Sorrento South', 'Nokomis East', 'Casey Key', 'Albee Farm Road area', 'Laurel Oak Estates', 'Mission Valley'],
    commonProjects: [
      `<strong>Driveway replacement</strong> in established Nokomis subdivisions where original pours have outlived their service life.`,
      `<strong>Casey Key concrete</strong> — driveways, walkways, and pool decks built with island-grade materials.`,
      `<strong>Pool decks and lanais</strong> for new construction east of US-41, often integrated with screen enclosures and outdoor kitchens.`,
    ],
    considerations: [
      `<strong>Casey Key salt air:</strong> Standard mix doesn't last on Casey Key. We use island-grade specs and sealants rated for salt humidity.`,
      `<strong>Bridge logistics:</strong> Casey Key is bridge-access only with weight limits. We coordinate concrete truck size and pour scheduling around the bridge constraints.`,
      `<strong>Permit timeline:</strong> Sarasota County permits in the Nokomis area are well-defined; we plan timeline accordingly.`,
    ],
    related: ['osprey', 'venice', 'sarasota'],
  },
  {
    slug: 'siesta-key',
    name: 'Siesta Key',
    drive: '15 min west',
    blurb: 'Top-rated barrier island. Salt-air-rated concrete, pool decks, and rental property work across the Key.',
    intro: 'Siesta Key consistently ranks among the top beaches in the country, and the property values reflect it. We pour and refinish concrete across the Key — for primary residences, rental homes, and the small-but-busy commercial corridor near Siesta Village.',
    contextParagraphs: [
      `Siesta Key is island work, full stop. Salt air sits heavily across the entire Key, summer storms drive horizontal rain into every joint, and bridge access constrains every concrete delivery. We approach every Siesta job with island-rated specs: salt-tolerant mix designs, marine-grade sealants, and curing schedules that account for the humidity.`,
      `Rental property work makes up a large share of our Siesta Key calendar. Owners need driveways, pool decks, and walkways done between rental bookings — typically tight 5–7 day windows. We schedule those projects with pour day, cure day, and ready-to-walk day all built into the calendar.`,
    ],
    neighborhoods: ['Siesta Village', 'Crescent Beach', 'Turtle Beach', 'Sanderling Club', 'Hidden Harbor', 'Point of Rocks', 'Siesta Key north (Higel area)', 'Bay Island'],
    commonProjects: [
      `<strong>Pool deck resurfacing</strong> with cool-deck overlays rated for salt and UV — the original pool deck on most Siesta homes is at end-of-life.`,
      `<strong>Driveway replacement</strong> for older homes whose original concrete is spalling from decades of salt exposure.`,
      `<strong>Rental property turnaround projects</strong> — full driveway or deck work scheduled between bookings, with hard deadlines we hit.`,
    ],
    considerations: [
      `<strong>Salt-rated specs:</strong> Mix design, rebar coatings, and sealants are all upgraded for island work. Standard mainland specs don't hold up.`,
      `<strong>Bridge weight and logistics:</strong> We schedule concrete deliveries to comply with bridge load and beach traffic — early-morning pours are common.`,
      `<strong>Rental booking timelines:</strong> We honor rental calendars. If your property is booked the following weekend, we're done and cleaned by Friday.`,
      `<strong>HOA and rental community rules:</strong> Several Siesta communities have rental-related HOA rules we navigate during scheduling.`,
    ],
    related: ['sarasota', 'longboat-key'],
  },
  {
    slug: 'longboat-key',
    name: 'Longboat Key',
    drive: '20 min west',
    blurb: 'Affluent barrier island with country-club estates. Premium driveways, custom decorative finishes, restorations.',
    intro: 'Longboat Key is one of the most affluent barrier islands in Florida — quiet, high-end, with a heavy mix of country-club residences, beachfront estates, and condominiums. Concrete work here is premium work, end of story.',
    contextParagraphs: [
      `Longboat Key projects are detail-driven. The clientele expects high-end finishes, careful color matching, and pour quality that holds up under decades of salt air and sun. Most Longboat work we do is restorative — the original concrete from 1970s and 1980s estates needs full replacement, and the replacement work needs to look better than the original while integrating seamlessly with surrounding hardscape.`,
      `The Key also has more condominium and country-club association work than the rest of our service area. Walkway repairs, pool deck restorations, and entry-drive work for community common areas all require coordinating with property managers, board members, and resident schedules.`,
    ],
    neighborhoods: ['North Longboat Key', 'South Longboat Key', 'Bay Isles', 'Longboat Key Club', 'Country Club Shores', 'Buttonwood Cove', 'Sleepy Lagoon area'],
    commonProjects: [
      `<strong>Estate driveway replacements</strong> — full tear-out, fresh sub-base, custom decorative finishes, and integration with surrounding hardscape.`,
      `<strong>Pool deck restoration</strong> with high-end overlay systems and integrated water feature surrounds.`,
      `<strong>Country-club association work</strong> — walkways, entry drives, and common-area concrete coordinated with property management.`,
    ],
    considerations: [
      `<strong>Marine-grade everything:</strong> Salt air on Longboat is relentless. We spec marine-grade rebar coatings, mix design, and sealants on every island project.`,
      `<strong>Estate logistics:</strong> Many Longboat estates have long, narrow access drives that affect concrete truck staging. We site-walk before pour day.`,
      `<strong>Concierge-style scheduling:</strong> Many Longboat clients are seasonal and prefer remote project management. We provide photo updates daily.`,
      `<strong>HOA & condo board approvals:</strong> Most Longboat work requires HOA or condo association sign-off. We prepare submissions and attend meetings when needed.`,
    ],
    related: ['sarasota', 'siesta-key', 'anna-maria-island'],
  },
  {
    slug: 'palmetto',
    name: 'Palmetto',
    drive: '25 min north',
    blurb: 'North shore of the Manatee River. Riverfront pool decks, residential driveways, and growing commercial work.',
    intro: 'Palmetto sits on the north shore of the Manatee River across from Bradenton. It\'s a smaller, quieter community with a mix of riverfront homes, established residential neighborhoods, and a growing commercial corridor along US-41.',
    contextParagraphs: [
      `Palmetto residential work is mostly replacement and addition. Many homes in Memphis, Snead Island, and the older sections of Palmetto were built before 1990 — their original concrete is well past its service life and needs full replacement, not patching.`,
      `Riverfront properties on the Manatee River are a category of their own. Pool decks, walkways, and driveways on the river require careful drainage planning and corrosion-resistant specs because of intermittent storm surge and proximity to brackish water.`,
    ],
    neighborhoods: ['Snead Island', 'Riviera Dunes', 'Palmetto Estates', 'Memphis', 'Terra Ceia', 'Northshore', 'Sugar Mill Lakes'],
    commonProjects: [
      `<strong>Driveway replacements</strong> for established Palmetto homes whose original pours have failed.`,
      `<strong>Riverfront pool decks</strong> with integrated drainage and salt-tolerant specs for properties along the Manatee River.`,
      `<strong>Light commercial slabs</strong> — small-business storefronts and warehouse pads along the US-41 corridor.`,
    ],
    considerations: [
      `<strong>Manatee River proximity:</strong> Properties near the river need brackish-water-rated specs. We adjust mix design and sealant accordingly.`,
      `<strong>Snead Island access:</strong> Snead Island is bridge-access; we coordinate concrete delivery with the bridge.`,
      `<strong>Manatee County permits:</strong> Palmetto residential and commercial work goes through Manatee County permitting, which we navigate regularly.`,
    ],
    related: ['bradenton', 'parrish', 'anna-maria-island'],
  },
  {
    slug: 'parrish',
    name: 'Parrish',
    drive: '30 min northeast',
    blurb: 'Rapidly growing east of Bradenton. Master-planned communities, new construction slabs, and residential pours.',
    intro: 'Parrish has been quietly transforming for the last decade — old farmland and sparse subdivisions have given way to large master-planned communities, new schools, and rapidly expanding new-home construction.',
    contextParagraphs: [
      `Parrish work is dominated by post-construction additions: pool decks, lanai extensions, outdoor kitchen pads, and detached storage building slabs. Most homes are under 10 years old, sub-bases are well-prepped, and the work is additive rather than restorative. We pour to match the existing builder concrete or upgrade with decorative finishes the original builder didn't offer.`,
      `The few older homes in central Parrish — particularly along Erie Road and the historic stretches near Twin Rivers — sometimes need full driveway replacement. The original 1980s rural pours often have minimal sub-base prep, and we replace them top-to-bottom rather than patching.`,
    ],
    neighborhoods: ['River Wilderness', 'Foxbrook', 'Twin Rivers', 'Crosscreek', 'Silverleaf', 'Aviary at Rutland Ranch', 'Canoe Creek', 'North River Ranch'],
    commonProjects: [
      `<strong>Pool deck additions</strong> on new-construction homes where the builder slab is the bare minimum.`,
      `<strong>Lanai extensions and outdoor kitchen pads</strong> — usually integrated with existing pool decks.`,
      `<strong>Detached structure slabs</strong> — sheds, workshops, and pole-barn pads on the larger Parrish lots.`,
    ],
    considerations: [
      `<strong>Builder warranty interaction:</strong> Many Parrish homes are still under builder warranty. We add concrete in a way that doesn't void coverage.`,
      `<strong>HOA architectural review:</strong> Most Parrish master-planned communities have ARB processes. We submit plans and finish samples on every project.`,
      `<strong>Drive-time scheduling:</strong> Parrish is at the far edge of our regular service area. We schedule full-day work blocks rather than half-day visits.`,
    ],
    related: ['bradenton', 'palmetto', 'lakewood-ranch'],
  },
  {
    slug: 'anna-maria-island',
    name: 'Anna Maria Island',
    drive: '30 min northwest',
    blurb: 'Old Florida beach communities — Anna Maria, Holmes Beach, Bradenton Beach. Salt-rated concrete for the islands.',
    intro: 'Anna Maria Island is "Old Florida" preserved — three small beach towns (Anna Maria, Holmes Beach, Bradenton Beach), strict height and architectural limits, and a heavy share of vacation rental properties.',
    contextParagraphs: [
      `Anna Maria Island is island work in every sense. Salt air is relentless across all three towns, the bridge access constrains delivery, and the housing stock spans 1950s cottages through 2020s elevated rental properties — each with its own concrete needs.`,
      `Vacation rental work is a huge piece of our island calendar. Owners need driveways, walkways, and pool decks done between rental bookings, often with tight turnarounds and hard ready-by deadlines. We schedule island work with pour, cure, and walk-on dates built into the booking calendar.`,
    ],
    neighborhoods: ['Anna Maria (city)', 'Holmes Beach', 'Bradenton Beach', 'Cortez (mainland gateway)', 'Perico Island', 'Key Royale'],
    commonProjects: [
      `<strong>Vacation rental property turnarounds</strong> — driveways, walkways, and pool decks completed between bookings on hard deadlines.`,
      `<strong>Elevated home concrete</strong> — driveways, walkways, and slab-on-grade entries for elevated post-2005 construction.`,
      `<strong>Cottage walkway and patio restoration</strong> — careful preservation work on the island's historic 1950s and 60s cottages.`,
    ],
    considerations: [
      `<strong>Salt-rated specs:</strong> Mix design, rebar, and sealants are all marine-grade for island work.`,
      `<strong>Bridge logistics:</strong> Anna Maria Island access is bridge-only. We coordinate concrete trucks around bridge weight limits and beach traffic.`,
      `<strong>Town-specific architectural rules:</strong> Anna Maria, Holmes Beach, and Bradenton Beach each have their own architectural standards for visible concrete. We comply with all three.`,
      `<strong>Rental booking calendars:</strong> We work to your booking calendar, not against it. Pour Monday, cure Tuesday-Thursday, ready Friday.`,
    ],
    related: ['bradenton', 'longboat-key', 'palmetto'],
  },
];

// Build city map for related-card rendering
const cityMap = Object.fromEntries(
  [{ slug: 'sarasota', name: 'Sarasota', drive: 'HQ' }, ...CITIES].map(c => [c.slug, c])
);

// Build the service-areas dropdown for nav (uses same-folder relative paths)
const ALL_CITIES_FOR_DROPDOWN = [
  { slug: 'sarasota', name: 'Sarasota', drive: 'HQ' },
  { slug: 'bradenton', name: 'Bradenton', drive: '15 min' },
  { slug: 'venice', name: 'Venice', drive: '25 min' },
  { slug: 'lakewood-ranch', name: 'Lakewood Ranch', drive: '20 min' },
  { slug: 'north-port', name: 'North Port', drive: '35 min' },
  { slug: 'osprey', name: 'Osprey', drive: '15 min' },
  { slug: 'nokomis', name: 'Nokomis', drive: '20 min' },
  { slug: 'siesta-key', name: 'Siesta Key', drive: '15 min' },
  { slug: 'longboat-key', name: 'Longboat Key', drive: '20 min' },
  { slug: 'palmetto', name: 'Palmetto', drive: '25 min' },
  { slug: 'parrish', name: 'Parrish', drive: '30 min' },
  { slug: 'anna-maria-island', name: 'Anna Maria Island', drive: '30 min' },
];

function dropdownLinks() {
  return ALL_CITIES_FOR_DROPDOWN
    .map(c => `                <a href="${c.slug}.html"><span>${c.name}</span><span class="drive">${c.drive}</span></a>`)
    .join('\n');
}

function renderPage(city) {
  const titleCity = `${city.name}, FL`;
  const title = `Concrete Contractor in ${titleCity} | ${BUSINESS.name}`;
  const description = `${BUSINESS.name} serves ${city.name}, FL with concrete driveways, patios, pool decks, and decorative finishes. ${BUSINESS.drive || ''} 10-year workmanship warranty. Free estimates. Call ${BUSINESS.phone}.`;
  const neighborhoods = city.neighborhoods.map(n => `<li>${n}</li>`).join('\n        ');
  const considerationsList = city.considerations.map(c => `<li>${c}</li>`).join('\n        ');
  const projectsHtml = city.commonProjects.map(p => `<p>${p}</p>`).join('\n      ');
  const contextHtml = city.contextParagraphs.map(p => `<p>${p}</p>`).join('\n      ');
  const relatedHtml = city.related.map(slug => {
    const c = cityMap[slug];
    return `<a href="${slug}.html" class="area-related-card"><strong>${c.name}</strong><span>${c.drive}</span></a>`;
  }).join('\n        ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="theme-color" content="#1a2538" />
  <link rel="icon" type="image/png" href="../assets/logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"GeneralContractor","name":"${BUSINESS.name}","areaServed":{"@type":"City","name":"${city.name}","addressRegion":"${BUSINESS.hqState}"},"address":{"@type":"PostalAddress","addressLocality":"${city.name}","addressRegion":"${BUSINESS.hqState}","addressCountry":"US"},"telephone":"${BUSINESS.phone}"}
  </script>
</head>
<body>

  <div class="topbar">
    <div class="container topbar-inner">
      <div class="topbar-meta">
        <span><svg class="topbar-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.05 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>${BUSINESS.phone}</span>
        <span class="hide-mobile"><svg class="topbar-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${BUSINESS.hqCity}, ${BUSINESS.hqState}</span>
        <span class="hide-mobile"><svg class="topbar-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Mon–Sat • Free Estimates</span>
      </div>
      <div class="topbar-meta"><span>Licensed &amp; Insured</span></div>
    </div>
  </div>

  <header class="header">
    <div class="container header-inner">
      <a href="../index.html" class="brand"><img src="../assets/logo.png" alt="${BUSINESS.name}" /></a>
      <nav><ul class="nav">
        <li><a href="../index.html#services">Services</a></li>
        <li class="nav-item-dropdown">
          <a href="index.html">Service Areas <span class="dropdown-arrow">▾</span></a>
          <div class="dropdown-panel">
            <div class="dropdown-cols">
${dropdownLinks()}
            </div>
            <div class="dropdown-footer">
              <a href="index.html">View All Service Areas →</a>
            </div>
          </div>
        </li>
        <li><a href="../index.html#gallery">Our Work</a></li>
        <li><a href="../index.html#contact">Contact</a></li>
      </ul></nav>
      <div class="header-cta">
        <div class="header-phone"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.05 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>${BUSINESS.phone}</div>
        <a href="../index.html#contact" class="btn btn-primary">Free Estimate</a>
        <button class="menu-btn" aria-label="Open menu" id="menuOpen"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" id="mobileMenu">
    <button class="close-btn" id="menuClose" aria-label="Close menu">✕</button>
    <ul>
      <li><a href="../index.html#services">Services</a></li>
      <li><a href="index.html">Service Areas</a></li>
      <li><a href="../index.html#gallery">Our Work</a></li>
      <li><a href="../index.html#contact">Contact</a></li>
    </ul>
    <a href="../index.html#contact" class="btn btn-primary">Get Free Estimate</a>
  </div>

  <section class="area-hero">
    <div class="container">
      <div class="breadcrumb"><a href="../index.html">Home</a> &nbsp;/&nbsp; <a href="index.html">Service Areas</a> &nbsp;/&nbsp; ${city.name}</div>
      <h1>Concrete Contractor in ${titleCity}</h1>
      <p>${city.intro}</p>
      <a href="../index.html#contact" class="btn btn-primary">Get a Free ${city.name} Estimate</a>
    </div>
  </section>

  <section class="section">
    <div class="container area-content">

      <div class="area-stats">
        <div class="area-stat-item"><span class="num">${city.drive.replace(/[^\d]/g, '') || '—'} min</span><span class="label">From Our HQ</span></div>
        <div class="area-stat-item"><span class="num">10-Year</span><span class="label">Workmanship Warranty</span></div>
        <div class="area-stat-item"><span class="num">Free</span><span class="label">Written Estimates</span></div>
      </div>

      <h2>Concrete Built for ${city.name} Homes</h2>
      ${contextHtml}

      <h3>${city.name} Neighborhoods We Serve</h3>
      <ul class="neighborhood-tags">
        ${neighborhoods}
      </ul>

      <h2>Most Common ${city.name} Projects</h2>
      ${projectsHtml}

      <h3>Local Considerations We Build Around</h3>
      <ul>
        ${considerationsList}
      </ul>

      <h3>Why ${city.name} Homeowners Hire ${BUSINESS.name}</h3>
      <p>We're based in ${BUSINESS.hqCity} — close enough to give ${city.name} the same crew, same owner, and same quality control as our home market. We don't sub out ${city.name} work, we don't run it off a phone tree, and we don't show up months late. Call us, get a written quote, and have your project scheduled with a crew you'll actually meet.</p>
    </div>
  </section>

  <section class="area-related">
    <div class="container">
      <h3>Also Serving Nearby</h3>
      <div class="area-related-grid">
        ${relatedHtml}
      </div>
    </div>
  </section>

  <section class="section cta-section">
    <div class="container">
      <div class="cta-grid">
        <div>
          <span class="eyebrow">Ready to Start?</span>
          <h2>Get Your Free ${city.name} Estimate</h2>
          <p style="font-size:1.05rem;">Call us, or send a few details about your project and we'll get back to you within one business day with next steps.</p>
          <a href="tel:${BUSINESS.phoneDigits}" class="btn btn-primary">Call ${BUSINESS.phone}</a>
        </div>
        <div></div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="../assets/logo.png" alt="${BUSINESS.name}" />
          <p>Premium concrete craftsmanship for driveways, patios, foundations, and decorative work. Licensed, insured, family owned. Serving ${BUSINESS.region}.</p>
        </div>
        <div>
          <h5>Services</h5>
          <ul>
            <li><a href="../index.html#services">Driveways</a></li>
            <li><a href="../index.html#services">Patios</a></li>
            <li><a href="../index.html#services">Walkways &amp; Steps</a></li>
            <li><a href="../index.html#services">Decorative Concrete</a></li>
            <li><a href="../index.html#services">Foundations &amp; Slabs</a></li>
            <li><a href="../index.html#services">Repair &amp; Resurfacing</a></li>
          </ul>
        </div>
        <div>
          <h5>Service Areas</h5>
          <ul>
            <li><a href="sarasota.html">Sarasota</a></li>
            <li><a href="bradenton.html">Bradenton</a></li>
            <li><a href="venice.html">Venice</a></li>
            <li><a href="lakewood-ranch.html">Lakewood Ranch</a></li>
            <li><a href="north-port.html">North Port</a></li>
            <li><a href="siesta-key.html">Siesta Key</a></li>
            <li><a href="index.html"><strong>View All →</strong></a></li>
          </ul>
        </div>
        <div>
          <h5>Get In Touch</h5>
          <div class="footer-contact-block"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.05 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>${BUSINESS.phone}</div>
          <div class="footer-contact-block"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>${BUSINESS.email}</div>
          <div class="footer-contact-block"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Mon–Fri 7a–6p · Sat 8a–3p</div>
        </div>
      </div>
      <div class="footer-bottom">© <span id="year"></span> ${BUSINESS.name}. All rights reserved. · Licensed &amp; Insured · Built by <a href="https://truepathstudios.com">TruePath Studios</a></div>
    </div>
  </footer>

  <div class="mobile-call-bar"><a href="tel:${BUSINESS.phoneDigits}" class="btn btn-primary"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.05 4.18 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Call ${BUSINESS.phone}</a></div>

  <script src="../script.js"></script>
</body>
</html>
`;
}

const outDir = path.join(__dirname, 'service-areas');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

let written = 0;
for (const city of CITIES) {
  const html = renderPage(city);
  const file = path.join(outDir, `${city.slug}.html`);
  fs.writeFileSync(file, html, 'utf8');
  console.log(`✓ wrote ${city.slug}.html (${html.length.toLocaleString()} chars)`);
  written++;
}
console.log(`\nGenerated ${written} city pages.`);
