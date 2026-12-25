import type {
  BeforeAfterProject,
  EmailTemplate,
  GalleryItem,
  MediaAsset,
  PortalUser,
  Post,
  PricingItem,
  Testimonial,
} from "@/content/types";

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Nine years of automatic washing", categorySlug: "correction", status: "published", order: 1, kind: "image", media: { src: "/work/bmw7/before-bonnet.webp", alt: "Raking sunlight across the uncorrected black bonnet of a BMW 7 Series, showing the haze left by years of automated washing", ratio: 16 / 9, motif: "gloss-meter" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g2", title: "Haze across the bootlid", categorySlug: "correction", status: "published", order: 2, kind: "image", media: { src: "/work/bmw7/before-bootlid.webp", alt: "The bootlid of a black BMW 7 Series before correction, the brickwork behind it breaking up in the reflection", ratio: 16 / 9, motif: "gloss-meter" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g3", title: "The same car, corrected", categorySlug: "correction", status: "published", order: 3, kind: "image", media: { src: "/work/bmw7/after-rear-quarter.webp", alt: "The corrected rear quarter and tail lamp of the same BMW 7 Series, reflection running clean through the curve", ratio: 16 / 9, motif: "sedan" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g4", title: "Before: AMG flank in the sun", categorySlug: "correction", status: "published", order: 4, kind: "image", media: { src: "/work/glc43/before-flank.webp", alt: "The flank of a black Mercedes-AMG GLC 43 before correction, sunlight showing the marring in the paint", ratio: 16 / 9, motif: "suv" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g5", title: "Before: 3 Series out of the bay", categorySlug: "correction", status: "published", order: 5, kind: "image", media: { src: "/work/bmw3/polish-before.webp", alt: "A blue BMW 3 Series photographed outside the wash bay before correction, still wet", ratio: 16 / 9, motif: "sedan" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g6", title: "After: 3 Series on the floor", categorySlug: "correction", status: "published", order: 6, kind: "image", media: { src: "/work/bmw3/polish-after.webp", alt: "The same blue BMW 3 Series on the showroom floor after correction, the paint returning a clean reflection", ratio: 16 / 9, motif: "sedan" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g7", title: "Before: i8 bonnet vent", categorySlug: "correction", status: "published", order: 7, kind: "image", media: { src: "/work/i8/before-vent.webp", alt: "The bonnet vent and surrounding paint of a BMW i8 before correction, the finish flat and dull", ratio: 16 / 9, motif: "coupe" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g8", title: "Before: i8 bonnet and screen", categorySlug: "correction", status: "published", order: 8, kind: "image", media: { src: "/work/i8/before-bonnet.webp", alt: "The bonnet and windscreen of a BMW i8 before correction", ratio: 16 / 9, motif: "coupe" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g9", title: "In the bay, before a machine is switched on", categorySlug: "correction", status: "published", order: 9, kind: "image", media: { src: "/work/panamera/polish-before.webp", alt: "A black Porsche Panamera standing in the wash bay under inspection lighting before correction begins", ratio: 16 / 9, motif: "gloss-meter" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g10", title: "Part-way through the cut", categorySlug: "correction", status: "published", order: 10, kind: "image", media: { src: "/work/panamera/polish-progress.webp", alt: "A black Porsche flank part-way through correction, compound haze still visible in the reflection", ratio: 16 / 9, motif: "polisher" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g11", title: "Bonded fallout lifting under clay", categorySlug: "correction", status: "published", order: 11, kind: "image", media: { src: "/work/panamera/clay-bar.webp", alt: "A gloved hand drawing a clay bar across a foamed black panel beside the Porsche crest", ratio: 9 / 16, motif: "microfibre" }, location: "local", serviceSlug: "paint-correction", year: 2023 },
  { id: "g13", title: "Coated bonnet, SL 65 AMG", categorySlug: "ceramic", status: "published", order: 12, kind: "image", media: { src: "/work/sl65/body-coating.webp", alt: "The coated bonnet and wing of a Mercedes-AMG SL 65 returning one clean reflection", ratio: 16 / 9, motif: "shield" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g14", title: "Glass coating going on", categorySlug: "ceramic", status: "published", order: 13, kind: "image", media: { src: "/work/sl65/windscreen-coating.webp", alt: "A ceramic glass coating being worked across a windscreen with a block applicator", ratio: 16 / 9, motif: "window" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g15", title: "Sky returned whole", categorySlug: "ceramic", status: "published", order: 14, kind: "image", media: { src: "/work/i8/after-gloss-panel.webp", alt: "A coated dark panel returning a tree and open sky as one undistorted image", ratio: 16 / 9, motif: "sparkle" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g16", title: "Snow foam over a coated crest", categorySlug: "ceramic", status: "published", order: 15, kind: "image", media: { src: "/work/panamera/foam-crest.webp", alt: "Snow foam breaking and running off the coated bonnet of a black Porsche around the crest", ratio: 16 / 9, motif: "foam-cannon" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g17", title: "Full foam covering, left to dwell", categorySlug: "ceramic", status: "published", order: 16, kind: "image", media: { src: "/work/panamera/foam-car.webp", alt: "A black Porsche Panamera under a full covering of snow foam before any contact wash", ratio: 16 / 9, motif: "foam-cannon" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g18", title: "Foam over the e-hybrid badge", categorySlug: "ceramic", status: "published", order: 17, kind: "image", media: { src: "/work/panamera/foam-badge.webp", alt: "Snow foam running off the coated rear quarter of a Porsche around the e-hybrid badge", ratio: 16 / 9, motif: "droplet" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g19", title: "Reflection along the full flank", categorySlug: "ceramic", status: "published", order: 18, kind: "image", media: { src: "/work/panamera/polish-flank.webp", alt: "A coated black Porsche flank returning the yard behind it without distortion", ratio: 16 / 9, motif: "gloss-meter" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g20", title: "Coated, from above the quarter", categorySlug: "ceramic", status: "published", order: 19, kind: "image", media: { src: "/work/panamera/polish-rear.webp", alt: "A coated black Porsche photographed from above the rear quarter, panels returning a sharp reflection", ratio: 1600 / 1009, motif: "coupe" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g23", title: "Panamera, finished", categorySlug: "automotive", status: "published", order: 20, kind: "image", media: { src: "/work/panamera/polish-side.webp", alt: "A black Porsche Panamera Sport Turismo photographed outdoors after a full detail", ratio: 16 / 9, motif: "coupe" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g24", title: "7 Series, collected", categorySlug: "automotive", status: "published", order: 21, kind: "image", media: { src: "/work/bmw7/after-front.webp", alt: "A black BMW 7 Series photographed from the front quarter after detailing", ratio: 16 / 9, motif: "sedan" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g25", title: "3 Series, collected", categorySlug: "automotive", status: "published", order: 22, kind: "image", media: { src: "/work/bmw3/after-front.webp", alt: "A blue BMW 3 Series photographed from the front quarter after detailing", ratio: 16 / 9, motif: "sedan" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g26", title: "GLC 43 AMG, finished", categorySlug: "automotive", status: "published", order: 23, kind: "image", media: { src: "/work/glc43/after-front.webp", alt: "A black Mercedes-AMG GLC 43 photographed from the front quarter after detailing", ratio: 16 / 9, motif: "suv" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g27", title: "i8 nose, after", categorySlug: "automotive", status: "published", order: 24, kind: "image", media: { src: "/work/i8/after-nose.webp", alt: "The nose and bonnet vent of a BMW i8 after detailing, photographed square on", ratio: 9 / 16, motif: "coupe" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g28", title: "SL 65 AMG, bonnet up", categorySlug: "automotive", status: "published", order: 25, kind: "image", media: { src: "/work/sl65/after-detailing.webp", alt: "A Mercedes-AMG SL 65 with the bonnet raised after detailing, photographed from the front quarter", ratio: 1182 / 665, motif: "coupe" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g29", title: "Console detail, brush and foam", categorySlug: "interiors", status: "published", order: 26, kind: "image", media: { src: "/work/i8/interior-brush.webp", alt: "A detailing brush working foam through the switchgear of a car console", ratio: 9 / 16, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g30", title: "Panamera cabin, front seats", categorySlug: "interiors", status: "published", order: 27, kind: "image", media: { src: "/work/panamera/cabin-front.webp", alt: "The front cabin of a Porsche Panamera after a full interior detail", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g31", title: "Dashboard and centre console", categorySlug: "interiors", status: "published", order: 28, kind: "image", media: { src: "/work/panamera/cabin-dash.webp", alt: "A cleaned Porsche dashboard, centre console and switchgear photographed from the passenger side", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g32", title: "Sill, seat base and mat", categorySlug: "interiors", status: "published", order: 29, kind: "image", media: { src: "/work/panamera/cabin-sill.webp", alt: "A cleaned Porsche door sill, seat base and floor mat after protection was applied", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g33", title: "The whole cabin, from the rear", categorySlug: "interiors", status: "published", order: 30, kind: "image", media: { src: "/work/panamera/cabin-wide.webp", alt: "The full cabin of a Porsche Panamera photographed from the rear after a complete interior detail", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g34", title: "Boot before extraction", categorySlug: "interiors", status: "published", order: 31, kind: "image", media: { src: "/work/panamera/boot-before.webp", alt: "The open boot of a Porsche Panamera before the carpet was extracted", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g35", title: "Boot carpet, extracted", categorySlug: "interiors", status: "published", order: 32, kind: "image", media: { src: "/work/panamera/boot-after.webp", alt: "The boot floor and carpet of a Porsche Panamera after hot-water extraction, the pile lifted and even", ratio: 16 / 9, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g36", title: "Red quilted leather, conditioned", categorySlug: "interiors", status: "published", order: 33, kind: "image", media: { src: "/work/sl65/cabin-red.webp", alt: "The red quilted leather cabin of a Mercedes-AMG SL 65 after cleaning and conditioning", ratio: 665 / 1182, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g37", title: "SL 65 cabin, seats and sill", categorySlug: "interiors", status: "published", order: 34, kind: "image", media: { src: "/work/sl65/cabin-red-wide.webp", alt: "The red quilted seats, sill and floor of a Mercedes-AMG SL 65 after an interior detail", ratio: 665 / 1182, motif: "interior" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g38", title: "AMG mat, re-napped", categorySlug: "interiors", status: "published", order: 35, kind: "image", media: { src: "/work/sl65/floor-mat.webp", alt: "An AMG floor mat after extraction, the pile lifted and brushed to an even nap", ratio: 665 / 1182, motif: "microfibre" }, location: "local", serviceSlug: "interior-detailing", year: 2023 },
  { id: "g39", title: "Engine bay before", categorySlug: "detail", status: "published", order: 36, kind: "image", media: { src: "/work/sl65/engine-bay-before.webp", alt: "The twin-turbo V12 engine bay of a Mercedes-AMG SL 65 before cleaning", ratio: 1182 / 665, motif: "engine-bay" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g40", title: "The same bay, cleaned and dressed", categorySlug: "detail", status: "published", order: 37, kind: "image", media: { src: "/work/sl65/engine-bay-after.webp", alt: "The same Mercedes-AMG V12 engine bay after a dry-biased clean and satin dressing", ratio: 16 / 9, motif: "engine-bay" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
  { id: "g41", title: "Wheel face and arch, coated", categorySlug: "detail", status: "published", order: 38, kind: "image", media: { src: "/work/panamera/polish-arch.webp", alt: "A cleaned and coated Porsche wheel face and arch, the paint above it holding a clean reflection", ratio: 1600 / 1076, motif: "shield" }, location: "local", serviceSlug: "ceramic-coating", year: 2023 },
  { id: "g42", title: "i8 arch and wheel", categorySlug: "detail", status: "published", order: 39, kind: "image", media: { src: "/work/i8/after-wheel.webp", alt: "The front wheel and arch of a BMW i8 after detailing", ratio: 16 / 9, motif: "shield" }, location: "local", serviceSlug: "automotive-detailing", year: 2023 },
];

export const beforeAfter: BeforeAfterProject[] = [
  {
    id: "ba-sl65-bay",
    title: "AMG V12 engine bay, SL 65",
    status: "published",
    order: 1,
    serviceSlug: "automotive-detailing",
    categorySlug: "detail",
    summary:
      "Same camera position, same bonnet angle, one working day apart. An engine bay is cleaned with control rather than a hose — electronics and the alternator covered first, low-moisture degreasing with detail brushes, force-dried with filtered air, then a satin dressing on the plastics and hoses. No wet-look gloss, because that is what runs onto the block the first time the engine gets hot.",
    before: { src: "/work/sl65/engine-bay-before.webp", alt: "The twin-turbo V12 engine bay of a Mercedes-AMG SL 65 before cleaning, plastics dull and road film through the shuts", ratio: 1182 / 665, motif: "engine-bay" },
    after: { src: "/work/sl65/engine-bay-after.webp", alt: "The same Mercedes-AMG V12 engine bay after a dry-biased clean and satin dressing", ratio: 1182 / 665, motif: "engine-bay" },
    metrics: [
      { id: "m1", label: "Plastics", before: "Grey", after: "Satin dressed" },
      { id: "m2", label: "Shuts", before: "Debris held", after: "Cleared, dried" },
      { id: "m3", label: "Method", before: "—", after: "Low moisture" },
    ],
  },
  {
    id: "ba-panamera-boot",
    title: "Boot carpet extraction, Panamera",
    status: "published",
    order: 2,
    serviceSlug: "interior-detailing",
    categorySlug: "interiors",
    summary:
      "Same view into the load floor, before and after. An estate boot takes more abuse than any seat in the car and is the last thing anyone thinks to clean. Hot solution injected into the pile under pressure and pulled straight back out, repeated until the recovery water ran clear, then force-dried and the nap brushed back so it dried even rather than matted.",
    before: { src: "/work/panamera/boot-before.webp", alt: "The open boot of a Porsche Panamera before the carpet was extracted", ratio: 16 / 9, motif: "interior" },
    after: { src: "/work/panamera/boot-after.webp", alt: "The boot floor and carpet of a Porsche Panamera after hot-water extraction, the pile lifted and even", ratio: 16 / 9, motif: "interior" },
    metrics: [
      { id: "m1", label: "Method", before: "—", after: "Extraction" },
      { id: "m2", label: "Pile", before: "Flat, patchy", after: "Re-napped" },
      { id: "m3", label: "Handed back", before: "—", after: "Force-dried" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

const t = (
  id: string, order: number, name: string, role: string, company: string,
  rating: number, quote: string, serviceSlug: string, location: string,
  date: string, featured = false,
): Testimonial => ({ id, status: "published", order, name, role, company, rating, quote, serviceSlug, location, date, featured, verified: true });

export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export const pricing: PricingItem[] = [
  { id: "pr1", status: "published", order: 1, serviceSlug: "solar-panel-ceramic-coating", name: "Solar panel ceramic coating", unit: "per panel", price: null, priceNote: "Standard rooftop modules at accessible height", duration: "≈10 minutes per panel", includes: ["Deionised pre-wash", "Scale treatment where required", "Ceramic application and levelling", "Cure supervision and beading test", "Written aftercare schedule"], featured: true },
  { id: "pr2", status: "published", order: 2, serviceSlug: "solar-panel-ceramic-coating", name: "Solar array professional clean", unit: "per panel", price: null, priceNote: "Standalone clean, or twice-yearly on coated arrays", duration: "≈3 minutes per panel", includes: ["Deionised low-pressure wash", "Frame and rail clean", "Beading check on coated arrays", "Condition report"], featured: false },
  { id: "pr3", status: "published", order: 3, serviceSlug: "automotive-detailing", name: "Maintenance detail", unit: "per vehicle", price: null, priceNote: "Quoted by vehicle size", duration: "3–4 hours", includes: ["Safe contact wash", "Light decontamination", "Interior vacuum and wipe-down", "Sealant top-up"], featured: false },
  { id: "pr4", status: "published", order: 4, serviceSlug: "automotive-detailing", name: "Full detail", unit: "per vehicle", price: null, priceNote: "Quoted by size and condition", duration: "1–2 days", includes: ["Full decontamination", "Single-stage machine polish", "Interior deep clean with extraction", "Engine bay", "Six-month sealant"], featured: true },
  { id: "pr5", status: "published", order: 5, serviceSlug: "ceramic-coating", name: "Ceramic coating — five year", unit: "per vehicle", price: null, priceNote: "Quoted after paint inspection", duration: "2–3 days", includes: ["Two-stage correction", "Base and top coat on paint", "Glass, wheels and trim coated", "Written five-year warranty"], featured: true },
  { id: "pr6", status: "published", order: 6, serviceSlug: "aircraft-detailing", name: "Aircraft dry wash", unit: "per airframe", price: null, priceNote: "Quoted by type", duration: "3–6 hours", includes: ["Encapsulated dry wash", "Leading edges and belly", "Glass with correct media", "Gear legs and wells"], featured: false },
  { id: "pr8", status: "published", order: 8, serviceSlug: "marine-detailing", name: "Marine gelcoat restoration & coating", unit: "per vessel", price: null, priceNote: "Quoted after vessel survey", duration: "2–4 days", includes: ["Deep clean and growth removal", "Multi-stage gelcoat correction", "Marine ceramic coating", "Stainless and running gear treated"], featured: false },
  { id: "pr9", status: "published", order: 9, serviceSlug: "building-window-coating", name: "Building window ceramic coating", unit: "per m²", price: null, priceNote: "Quoted after building survey", duration: "Phased by elevation", includes: ["Deep clean and deposit removal", "Etch assessment", "Ceramic coating", "Maintenance programme"], featured: false },
  { id: "pr7", status: "published", order: 7, serviceSlug: "fleet-services", name: "Fleet presentation cycle", unit: "per vehicle per cycle", price: null, priceNote: "Quoted after site survey", duration: "30–45 min per vehicle", includes: ["Wrap-safe exterior wash", "Wheels and arches", "Cab clean", "Per-vehicle service record"], featured: false },
];

/* ------------------------------------------------------------------ */
/* Journal                                                             */
/* ------------------------------------------------------------------ */

export const posts: Post[] = [];

/* ------------------------------------------------------------------ */
/* Portal records                                                      */
/* ------------------------------------------------------------------ */

export const emailTemplates: EmailTemplate[] = [
  { id: "et1", key: "lead-received", name: "Enquiry acknowledgement", subject: "We have your enquiry — {{reference}}", description: "Sent automatically to the customer when any form is submitted.", enabled: true,
    body: "Hi {{name}},\n\nThanks for getting in touch with vantachile. Your enquiry is logged as {{reference}} and one of us will come back to you within one working day — usually sooner.\n\nWhat you told us:\n{{message}}\n\nIf anything changes in the meantime, reply to this email or send us a Telegram on {{phone}}.\n\nvantachile" },
  { id: "et2", key: "quote-sent", name: "Quote issued", subject: "Your quote from vantachile — {{reference}}", description: "Sent when a written quote is issued against a lead.", enabled: true,
    body: "Hi {{name}},\n\nYour quote is attached. It is itemised so you can see what each element costs, and it holds for 30 days.\n\nSummary: {{service}}\nEstimated total: {{total}}\n\nOnce you are happy, reply and we will find a date. Nothing is charged until the work is done.\n\nvantachile" },
  { id: "et3", key: "booking-confirmed", name: "Booking confirmation", subject: "Confirmed — {{date}} — vantachile", description: "Sent when a job is scheduled.", enabled: true,
    body: "Hi {{name}},\n\nYou are booked for {{date}}. We will arrive between {{window}}.\n\nWhat we need from you: access, and somewhere to park the unit. We bring our own water and power.\n\nIf the weather turns we will call you the day before rather than arrive and waste your morning.\n\nvantachile" },
  { id: "et4", key: "aftercare", name: "Aftercare follow-up", subject: "Looking after your {{service}}", description: "Sent a week after handover with maintenance guidance.", enabled: true,
    body: "Hi {{name}},\n\nIt has been a week, so your coating is at full hardness and you can wash normally again.\n\nThe short version: pH-neutral shampoo, two buckets, no automated brush washes, and dry with the towel we left you.\n\nAnything that looks wrong, send us a photograph. Spot repairs inside the warranty are free.\n\nvantachile" },
  { id: "et5", key: "review-request", name: "Review request", subject: "How did we do?", description: "Sent a week after handover, requesting a review.", enabled: false,
    body: "Hi {{name}},\n\nWe would appreciate a few honest lines about the work. We publish the critical ones too, so please do not spare us.\n\n{{reviewLink}}\n\nThank you,\nvantachile" },
];

export const users: PortalUser[] = [
  { id: "u1", name: "Owner", email: "hello@vantachile.github.io", role: "owner", active: true, createdAt: "2026-01-05T08:00:00.000Z" },
];

export const media: MediaAsset[] = [
  { id: "md1", name: "logo-bead-primary.svg", kind: "vector", src: "/brand/logo-bead.svg", alt: "vantachile primary lockup", bytes: 0, width: 320, height: 80, folder: "brand", createdAt: "2026-01-05T08:00:00.000Z" },
  { id: "md2", name: "logo-monochrome.svg", kind: "vector", src: "/brand/logo-monochrome.svg", alt: "vantachile monochrome lockup", bytes: 0, width: 320, height: 80, folder: "brand", createdAt: "2026-01-05T08:00:00.000Z" },
  { id: "md3", name: "mark-social.svg", kind: "vector", src: "/brand/mark-social.svg", alt: "vantachile social avatar", bytes: 0, width: 512, height: 512, folder: "brand", createdAt: "2026-01-05T08:00:00.000Z" },
];
