/**
 * Static catalogue (plans, templates, built-in songs; the database seeds the
 * same ids) and the shared invitation types. The sample couple and RSVPs are
 * demo content for the landing page and placeholder hints only: real hosts'
 * data always comes from Supabase through lib/store.ts.
 *
 * Note: the spec says "Sunday 15 December 2026", but 15 Dec 2026 is a Tuesday.
 * The prototypes use Sunday 13 December 2026, so we do too.
 */

import { eventForm, type BirthdayRelation, type EventType } from "./event-types";
export type { EventType } from "./event-types";
export type Tier = "basic" | "premium";
export type InvitationStatus = "draft" | "live";

/**
 * What each plan includes (the pricing cards list the same things).
 * `onlineMonths`: how long a published invitation stays online after the event date (plans.online_months).
 * `openingAnimation`: guests see the animated doors. `guestListDownload`: the host can export RSVPs.
 * `maxRsvps`: RSVP forms an invitation accepts (one per family or group, up to 10 people each);
 * null means unlimited (the database still caps Premium at 2,000 against abuse, plans.max_rsvps).
 */
export const PLANS = {
  basic: { priceUsd: 10, priceKhr: 40_000, maxPhotos: 3, customMusic: false, onlineMonths: 3, openingAnimation: false, guestListDownload: false, maxRsvps: 150, personalLinks: false, giftLedger: false },
  premium: { priceUsd: 25, priceKhr: 100_000, maxPhotos: 6, customMusic: true, onlineMonths: 6, openingAnimation: true, guestListDownload: true, maxRsvps: null, personalLinks: true, giftLedger: true },
} as const satisfies Record<
  Tier,
  {
    priceUsd: number;
    priceKhr: number;
    maxPhotos: number;
    customMusic: boolean;
    onlineMonths: number;
    openingAnimation: boolean;
    guestListDownload: boolean;
    maxRsvps: number | null;
    /** Host can invite guests by name, each with a personal link (invitation_guests). */
    personalLinks: boolean;
    /** Host can record the gifts they received (gift_entries). */
    giftLedger: boolean;
  }
>;

/** Price of upgrading a live Basic invitation to Premium: the difference. */
export const UPGRADE_PRICE = {
  usd: PLANS.premium.priceUsd - PLANS.basic.priceUsd,
  khr: PLANS.premium.priceKhr - PLANS.basic.priceKhr,
};

export type Template = {
  id: string;
  nameKm: string;
  nameEn: string;
  eventType: EventType;
  tier: Tier;
  priceUsd: number;
  thumbnailUrl: string | null;
  theme: { bg: string; fg: string; accent: string; ctaFg: string; layout: TemplateLayout };
};

/**
 * The page layout a template uses (theme.layout in the database). Each id has a
 * design in modules/designs/<id>/ (see its README); templates may share one.
 * "classic": full-height cover, then an invitation card and section cards.
 * "pavilion": blossom canopy, ivory pillars, gold crest and garden pavilion (Blush Pavilion).
 * "royal-frame": two lacquer doors open on the couple in a gilded arch; one ivory letter inside a double kbach border, photographs that turn on brass pins, a burgundy orchid (Royal Maroon).
 * "palm-scroll": one narrow palm-leaf sheet between two rollers, no cards, unrolls on open (Rumduol).
 * "gilded-card": an ivory A5 card, double square gold rule with corner flourishes, navy ink (Gilded Card).
 * "photo-story": a jade garden gate with the names in its oval, real butterflies and a bee, full-width photo chapters (couple, day, place), then photographs that open from ovals along a garden path to a bench, pale green hellebore (Jade Garden).
 * "modern-minimal": large type, white space, a huge day numeral, white paper in warm window light with real jasmine, photographs in their own shapes (Jasmine).
 * "sapphire-night": a moonlit night sky with drifting sapphire light and star dust, gold flourishes, ivory panels in crested gold frames (Sapphire Night).
 * "ocean-vows": a tropical shore from morning to sunset, white silk that parts on a mother-of-pearl seal, the couple in a pearl arch, pearl stationery chapters and real white hibiscus petals (Ocean Vows).
 * "khmer-heritage": royal Cambodian heritage: carved teak gates with real kbach panels that swing open on a gold seal, a courtyard of emerald silk under golden shower (Cassia fistula), the couple under a carved Khmer gable, parchment chapters bound in silk, a golden sunset over the rice fields (Khmer Heritage).
 * "orchid-mist": a secret garden in morning mist: open wrought-iron gates that swing on a botanical wax seal, a glasshouse walk under white moth orchids, the couple in a champagne conservatory arch, cotton paper and vellum, the same view at golden hour to close (Orchid Mist).
 * "parisian-letters": a love letter from Paris: a wax-sealed envelope that opens on a desk by a window, the couple's portrait sliding out as a postcard, blue hydrangea, their own stamp and postmark, a postcard album and a reply by letter (Parisian Letters).
 * "moonlit-garden": an evening by a garden pond: one firefly that lifts off the water at a tap, real lavender wisteria, the couple in a silver crescent over its reflection, pearl letter paper, a path of small lanterns, and the last light going home (Moonlit Garden).
 * "crystal-palace": a private glass ballroom at dusk: a crystal pendant that lights a chandelier from the middle outward at a tap, the couple in a diamond-cut eight-sided frame, white gardenias, a porcelain letter with cut corners, and a mirror hall of photographs (Crystal Palace).
 * "autumn-serenade": a private autumn concert at a country house: maple leaves lying on a walnut-framed portrait that a first breeze carries off at a tap, copper dahlias, a folio bound in oxblood cloth, the date pencilled on a score, and the photographs in a music book the guest turns (Autumn Serenade).
 * "celestial-love": a private observatory at dusk: two stars that pass each other on crossing orbits at a tap and settle round the couple's portrait, blush cosmos, a leaf of the star atlas, the day on a brass dial, and the photographs as a chart whose stars the guest chooses (Celestial Love).
 * "silk-and-stone": a contemporary courtyard of honed marble in morning sun: two marble walls that slide into their pockets at a tap on a bronze pull, the couple's portrait in a stone arch beside one length of silk, white anthurium, cotton paper, the programme engraved like a directory, and the photographs on marble panels the guest slides along a bronze rail (Silk & Stone).
 * "lavender-chateau": a French country house in summer: tall windows that open on a brass latch over fields of lavender, the couple's portrait on the limestone sill, a letter with a pressed stem, the date on a porcelain plaque, the photographs behind the shutters of the house seen from its garden, and one lamp lit upstairs at dusk (Lavender Château).
 * "pearl-sonata": a bride's jewellery case on a satin dressing table: a lid with the couple's names that tips back at a tap, their portrait inside a pearl necklace, a camera move down into its pendant where the letter lies, a rose-gold locket in which guests put two photographs of their choice, and the same two at dusk in the thank-you (Pearl Sonata).
 * "emerald-dynasty": a carved jade heirloom in a quiet courtyard: two jade panels that part at a round gold seal, the couple in a jade rim beside an ivory magnolia, one light that goes from its bevel to a silk letter, a jade dial that turns the photographs by itself as the page scrolls, and the seal beside one petal at dusk (Emerald Dynasty).
 * "scarlet-promise": a red silk scroll on a pale garden wall: a tied cord that lets go, a lacquer roller that comes down over a round gate with the couple in it, one red thread from the brass clasp through every section to a lantern at dusk, and the photographs mounted on a painted ink landscape that guests unroll sideways (Scarlet Promise).
 * "golden-harvest": one day in the Cambodian rice fields: a sunrise that lights a woven palm-leaf frame strip by strip, a walk through the ripe rice to the letter, a palm's shadow that grows short by noon, woven mats that open over the photographs, and two stalks of rice bound together at sunset (Golden Harvest).
 * "neang-neak": one pool at first light after the Khmer legend of Preah Thong and Neang Neak: a pearl that rises through the water between two Nagas to the couple's portrait under their arch, a golden cloth that sweeps across the view and becomes the letter's border, photographs that come up out of the pool over their own reflections, and two wakes that close into a ring round the pearl (Neang Neak Legend).
 * "khmer-kite": two Khleng Ek in one wide, bright sky, in daylight from beginning to end: the wind takes both kites up, the couple's portrait hangs in a bamboo and paper frame above the place where their lines cross once, a cloud turns into the paper of the letter, photographs ride up the lines, and both lines end on one bamboo reel in a meadow (Khmer Kite).
 * "first-snow": a cabin in the pines on a winter afternoon: two frosted doors that a breath clears, the couple in a pine-green window beside a red amaryllis, one line of red wool past a snow globe that counts the days, photographs behind frosted panes that thaw and freeze again with the scroll, a real bird and a real doe, and one lit window among the trees at blue hour (First Snow).
 * "water-moon": a wide river under the moon behind two dark timber doors: a lantern of folded banana leaves that carries the couple's portrait up to the guest, a silver crescent round the date, photographs that come by on small ferries, one by one, and two lanterns that go downstream side by side at the end (Water Moon).
 * "butterfly-waltz": two watercolour paper doors under a heart of paper butterflies that flies apart to show the names: one meadow that goes from a fresh morning to a golden afternoon, a wreath of butterflies round the couple's portrait, a sealed letter, photographs that change between two enormous translucent wings, and two butterflies that fly off into the light (Butterfly Waltz).
 * "love-express" (weddings only): one train journey from morning to night behind a mahogany carriage window: a ticket that a conductor punches, rain that clears over rice fields, the whole steam train crossing a steel bridge, photographs in numbered window seats along one carriage wall, and a small lit train that leaves the guests at a wedding pavilion under the stars (Love Express).
 * "deco-soiree": one evening at a grand ballroom: a lift of brushed gold with a round call button and a fan of lamps, the couple in a stepped black arch, a view that goes up through the open middle of a crystal chandelier and looks down on dancers who part to show the day in the floor, photographs changed over between two lanterns, and a roof over the city at night (Deco Soirée).
 * "birthday-balloon-sky" (birthdays only): a ride in a hot-air balloon's basket: two bunches of balloons whose strings run through brass eyes until the name stands in clear sky, the portrait behind a wicker rail with a cloth rabbit, family photographs on a turning mobile that can be compared side by side, and a landing beside a quilt with a stitched cake (Balloon Sky).
 * "shadow-theatre": two pierced timber doors that open on a lit woven screen: two leather bird puppets touch beaks and raise their wings round the couple's portrait, a flame-tree branch casts its shadow over the letter, photographs that change behind a moving wing, and both birds on one branch at the end (Shadow Theatre).
 * "peacock-dance": a garden in the morning behind two cobalt doors: a copper pull shaped like the eye of a feather, a real peacock that turns its spread train to the guest, the couple in a copper oval before the same fan of feathers, one copper line that is an arc or a rule, photographs chosen from the eyes of a small fan, and a peahen who walks up to him at the end (Peacock Dance).
 * "golden-lotus": the first light of a morning: a closed yellow lotus that opens at a tap and settles at the foot of the couple's gold arch of three petals, the arch's rim that becomes the letter's top rule, buds along one gold stem, a folding fan of ivory silk that opens behind the photographs as the page scrolls, and a bead of dew that runs down a leaf (Golden Lotus).
 * "classic-ivory": one long letter on ivory paper between two wooden rollers, bound by a maroon thread that is drawn down its margin as the page scrolls, a folded strip of photographs that opens and closes both ways, and a last stitch beside an ivory freesia (Classic Ivory).
 * "rumduol": one long letter on honey-coloured palm paper, bound with woven palm leaf and lying on a wooden veranda: sunlight between bamboo slats, photographs behind blinds that go up and down with the scroll, and a last strip of light beside a yellow ylang-ylang (Rumduol).
 * "angkor-dusk": the last light at Angkor: doors held by a bronze lotus, one photograph of Angkor Wat behind the whole page, the couple in a carved sandstone window that rises out of the moat between real pink lotuses, a letter in the same stone with a countdown in bronze lotuses, fireflies over the moat, the photographs in the doorways of a sunlit stone passage, and the first star over the same temple (Angkor Dusk).
 */
export const TEMPLATE_LAYOUTS = ["classic", "pavilion", "royal-frame", "palm-scroll", "gilded-card", "photo-story", "modern-minimal", "sapphire-night", "angkor-dusk", "ocean-vows", "khmer-heritage", "orchid-mist", "parisian-letters", "moonlit-garden", "crystal-palace", "autumn-serenade", "celestial-love", "silk-and-stone", "lavender-chateau", "pearl-sonata", "emerald-dynasty", "scarlet-promise", "golden-harvest", "neang-neak", "khmer-kite", "first-snow", "peacock-dance", "water-moon", "shadow-theatre", "butterfly-waltz", "golden-lotus", "classic-ivory", "rumduol", "love-express", "deco-soiree", "birthday-balloon-sky"] as const;
export type TemplateLayout = (typeof TEMPLATE_LAYOUTS)[number];

const t = (
  id: string, nameKm: string, nameEn: string, eventType: EventType, tier: Tier,
  bg: string, fg: string, accent: string, ctaFg: string, layout: TemplateLayout = "classic",
): Template => ({
  id, nameKm, nameEn, eventType, tier,
  priceUsd: PLANS[tier].priceUsd,
  thumbnailUrl: null,
  theme: { bg, fg, accent, ctaFg, layout },
});

export const templates: Template[] = [
  t("royal", "ក្រហមរាជ", "Royal Maroon", "wedding", "premium", "#7A1F2B", "#FBF6EE", "#C9A24B", "#2B2B2B", "royal-frame"),
  t("lotus", "ផ្កាឈូកមាស", "Golden Lotus", "wedding", "premium", "#FBF6EE", "#2B2B2B", "#8A6A1F", "#FFFFFF", "golden-lotus"),
  t("jasmine", "ផ្កាម្លិះ", "Jasmine", "wedding", "basic", "#FFFFFF", "#2B2B2B", "#4C7564", "#FFFFFF", "modern-minimal"),
  t("angkor", "អង្គរពេលព្រលប់", "Angkor Dusk", "wedding", "premium", "#3B2A4A", "#F6EEDD", "#D9B866", "#2B2B2B", "angkor-dusk"),
  t("ivory", "ភ្លុកបុរាណ", "Classic Ivory", "wedding", "basic", "#F4ECDD", "#2B2B2B", "#7A1F2B", "#FFFFFF", "classic-ivory"),
  t("rumduol", "រំដួល", "Rumduol", "engagement", "basic", "#F3E3C3", "#2B2B2B", "#7A4A12", "#FFFFFF", "rumduol"),
  t("jade", "សួនមរកត", "Jade Garden", "engagement", "premium", "#3F6B5B", "#F6EEDD", "#E3C277", "#2B2B2B", "photo-story"),
  t("rose", "កុលាបសូត្រ", "Silk Rose", "engagement", "basic", "#F2DCD7", "#2B2B2B", "#8E3B46", "#FFFFFF"),
  t("pavilion", "ពន្លាពណ៌ផ្កាឈូក", "Blush Pavilion", "wedding", "premium", "#F7D7D3", "#2B2B2B", "#7A5A16", "#FFFFFF", "pavilion"),
  t("gilded", "លិខិតមាស", "Gilded Card", "wedding", "premium", "#FBF7EE", "#1F2A44", "#B08D3C", "#FFFFFF", "gilded-card"),
  t("sapphire", "រាត្រីត្បូងនីល", "Sapphire Night", "engagement", "premium", "#0E1F3A", "#F6EBD0", "#C9A24B", "#2B2B2B", "sapphire-night"),
  t("ocean", "សច្ចាស្នេហ៍មាត់សមុទ្រ", "Ocean Vows", "wedding", "premium", "#FCFBF7", "#123F4B", "#247C80", "#FFFFFF", "ocean-vows"),
  t("ocean-engagement", "សច្ចាស្នេហ៍មាត់សមុទ្រ", "Ocean Vows", "engagement", "premium", "#FCFBF7", "#123F4B", "#247C80", "#FFFFFF", "ocean-vows"),
  t("heritage", "មរតកខ្មែរ", "Khmer Heritage", "wedding", "premium", "#F7EEDB", "#30251C", "#174E40", "#FFFFFF", "khmer-heritage"),
  t("heritage-engagement", "មរតកខ្មែរ", "Khmer Heritage", "engagement", "premium", "#F7EEDB", "#30251C", "#174E40", "#FFFFFF", "khmer-heritage"),
  t("orchid", "អ័រគីដេក្នុងអ័ព្ទ", "Orchid Mist", "wedding", "premium", "#F8F7F2", "#1C352B", "#365B46", "#FFFFFF", "orchid-mist"),
  t("orchid-engagement", "អ័រគីដេក្នុងអ័ព្ទ", "Orchid Mist", "engagement", "premium", "#F8F7F2", "#1C352B", "#365B46", "#FFFFFF", "orchid-mist"),
  t("parisian", "សំបុត្រពីប៉ារីស", "Parisian Letters", "wedding", "premium", "#FBF8F1", "#20364C", "#426587", "#FFFFFF", "parisian-letters"),
  t("parisian-engagement", "សំបុត្រពីប៉ារីស", "Parisian Letters", "engagement", "premium", "#FBF8F1", "#20364C", "#426587", "#FFFFFF", "parisian-letters"),
  t("moonlit", "សួនក្រោមពន្លឺចន្ទ", "Moonlit Garden", "wedding", "premium", "#181629", "#F8F6FA", "#D6C9EC", "#282139", "moonlit-garden"),
  t("moonlit-engagement", "សួនក្រោមពន្លឺចន្ទ", "Moonlit Garden", "engagement", "premium", "#181629", "#F8F6FA", "#D6C9EC", "#282139", "moonlit-garden"),
  t("crystal", "វិមានគ្រីស្តាល់", "Crystal Palace", "wedding", "premium", "#1B293B", "#FCFAF5", "#DCE8F2", "#172337", "crystal-palace"),
  t("crystal-engagement", "វិមានគ្រីស្តាល់", "Crystal Palace", "engagement", "premium", "#1B293B", "#FCFAF5", "#DCE8F2", "#172337", "crystal-palace"),
  t("autumn", "បទភ្លេងរដូវស្លឹកឈើជ្រុះ", "Autumn Serenade", "wedding", "premium", "#FAF3E6", "#30221F", "#702F31", "#FFFFFF", "autumn-serenade"),
  t("autumn-engagement", "បទភ្លេងរដូវស្លឹកឈើជ្រុះ", "Autumn Serenade", "engagement", "premium", "#FAF3E6", "#30221F", "#702F31", "#FFFFFF", "autumn-serenade"),
  t("celestial", "ស្នេហ៍ក្រោមពន្លឺតារា", "Celestial Love", "wedding", "premium", "#10152D", "#FAF6ED", "#D6B77C", "#10152D", "celestial-love"),
  t("celestial-engagement", "ស្នេហ៍ក្រោមពន្លឺតារា", "Celestial Love", "engagement", "premium", "#10152D", "#FAF6ED", "#D6B77C", "#10152D", "celestial-love"),
  t("silk-stone", "សូត្រ និង សិលា", "Silk & Stone", "wedding", "premium", "#FAF8F3", "#282723", "#38483D", "#FFFFFF", "silk-and-stone"),
  t("silk-stone-engagement", "សូត្រ និង សិលា", "Silk & Stone", "engagement", "premium", "#FAF8F3", "#282723", "#38483D", "#FFFFFF", "silk-and-stone"),
  t("lavender", "ប្រាសាទផ្កាឡាវេនឌ័រ", "Lavender Château", "wedding", "premium", "#FCF9F2", "#483653", "#28483F", "#FFFFFF", "lavender-chateau"),
  t("lavender-engagement", "ប្រាសាទផ្កាឡាវេនឌ័រ", "Lavender Château", "engagement", "premium", "#FCF9F2", "#483653", "#28483F", "#FFFFFF", "lavender-chateau"),
  t("pearl", "បទភ្លេងគុជខ្យង", "Pearl Sonata", "wedding", "premium", "#FCFAF6", "#392936", "#67394E", "#FFFFFF", "pearl-sonata"),
  t("pearl-engagement", "បទភ្លេងគុជខ្យង", "Pearl Sonata", "engagement", "premium", "#FCFAF6", "#392936", "#67394E", "#FFFFFF", "pearl-sonata"),
  t("emerald", "រាជវង្សមរកត", "Emerald Dynasty", "wedding", "premium", "#104237", "#FBF6E9", "#E8CF98", "#0C2824", "emerald-dynasty"),
  t("emerald-engagement", "រាជវង្សមរកត", "Emerald Dynasty", "engagement", "premium", "#104237", "#FBF6E9", "#E8CF98", "#0C2824", "emerald-dynasty"),
  t("scarlet", "ពាក្យសន្យាពណ៌ក្រហម", "Scarlet Promise", "wedding", "premium", "#FBF4E6", "#292325", "#781D27", "#FFFFFF", "scarlet-promise"),
  t("scarlet-engagement", "ពាក្យសន្យាពណ៌ក្រហម", "Scarlet Promise", "engagement", "premium", "#FBF4E6", "#292325", "#781D27", "#FFFFFF", "scarlet-promise"),
  t("harvest", "រដូវច្រូតកាត់មាស", "Golden Harvest", "wedding", "premium", "#FBF2DC", "#3B2A14", "#875410", "#FFFFFF", "golden-harvest"),
  t("harvest-engagement", "រដូវច្រូតកាត់មាស", "Golden Harvest", "engagement", "premium", "#FBF2DC", "#3B2A14", "#875410", "#FFFFFF", "golden-harvest"),
  t("neang-neak", "ព្រះថោង នាងនាគ", "Neang Neak Legend", "wedding", "premium", "#F7F1E4", "#102F32", "#0B5054", "#FFFFFF", "neang-neak"),
  t("neang-neak-engagement", "ព្រះថោង នាងនាគ", "Neang Neak Legend", "engagement", "premium", "#F7F1E4", "#102F32", "#0B5054", "#FFFFFF", "neang-neak"),
  t("kite", "ខ្លែងខ្មែរ", "Khmer Kite", "wedding", "premium", "#FBFAF6", "#173650", "#BE3419", "#FFFFFF", "khmer-kite"),
  t("kite-engagement", "ខ្លែងខ្មែរ", "Khmer Kite", "engagement", "premium", "#FBFAF6", "#173650", "#BE3419", "#FFFFFF", "khmer-kite"),
  t("first-snow", "ព្រិលដំបូង", "First Snow", "wedding", "premium", "#F9F8F3", "#153B32", "#972C3C", "#FFFFFF", "first-snow"),
  t("first-snow-engagement", "ព្រិលដំបូង", "First Snow", "engagement", "premium", "#F9F8F3", "#153B32", "#972C3C", "#FFFFFF", "first-snow"),
  t("peacock-dance", "របាំក្ងោក", "Peacock Dance", "wedding", "premium", "#FBF8EE", "#102D4E", "#15499B", "#FFFFFF", "peacock-dance"),
  t("peacock-dance-engagement", "របាំក្ងោក", "Peacock Dance", "engagement", "premium", "#FBF8EE", "#102D4E", "#15499B", "#FFFFFF", "peacock-dance"),
  t("water-moon", "បណ្ដែតប្រទីប", "Water Moon", "wedding", "premium", "#101B40", "#FFF7E8", "#F5BC62", "#14203F", "water-moon"),
  t("water-moon-engagement", "បណ្ដែតប្រទីប", "Water Moon", "engagement", "premium", "#101B40", "#FFF7E8", "#F5BC62", "#14203F", "water-moon"),
  t("shadow-theatre", "ល្ខោនស្បែក", "Shadow Theatre", "wedding", "premium", "#17110F", "#FFF0D2", "#F4B456", "#21140E", "shadow-theatre"),
  t("shadow-theatre-engagement", "ល្ខោនស្បែក", "Shadow Theatre", "engagement", "premium", "#17110F", "#FFF0D2", "#F4B456", "#21140E", "shadow-theatre"),
  t("butterfly-waltz", "របាំមេអំបៅ", "Butterfly Waltz", "wedding", "premium", "#FFF8E3", "#23483F", "#23665F", "#FFF8E3", "butterfly-waltz"),
  t("butterfly-waltz-engagement", "របាំមេអំបៅ", "Butterfly Waltz", "engagement", "premium", "#FFF8E3", "#23483F", "#23665F", "#FFF8E3", "butterfly-waltz"),
  t("love-express", "រថភ្លើងស្នេហា", "Love Express", "wedding", "premium", "#FFF3D8", "#103F49", "#592F26", "#FFF3D8", "love-express"),
  t("deco-soiree", "រាត្រីអាតដេកូ", "Deco Soirée", "wedding", "premium", "#16151A", "#FFF7E7", "#DDC18C", "#111215", "deco-soiree"),
  t("deco-soiree-engagement", "រាត្រីអាតដេកូ", "Deco Soirée", "engagement", "premium", "#16151A", "#FFF7E7", "#DDC18C", "#111215", "deco-soiree"),
  t("birthday-balloon-sky", "ប៉ោងប៉ោងលើមេឃ", "Balloon Sky", "birthday", "premium", "#FFF9EC", "#17364D", "#F699B4", "#17364D", "birthday-balloon-sky"),
];

export type ScheduleItem = { id?: string; time: string; titleKm: string; titleEn: string };

export type Invitation = {
  id: string;
  userId: string;
  templateId: string;
  slug: string;
  status: InvitationStatus;
  brideKm: string;
  brideEn: string;
  groomKm: string;
  groomEn: string;
  /** Events about one name (a birthday), see lib/event-names.ts; empty for a couple. */
  mainNameKm: string;
  mainNameEn: string;
  /** Who invites to a birthday, and who the person is to them. */
  hostsKm: string;
  hostsEn: string;
  relation: BirthdayRelation;
  /** The age being celebrated; null when the host leaves it out. */
  age: number | null;
  parents: {
    groom: { fatherKm: string; motherKm: string; fatherEn: string; motherEn: string };
    bride: { fatherKm: string; motherKm: string; fatherEn: string; motherEn: string };
  };
  eventDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  venueNameKm: string;
  venueNameEn: string;
  venueAddressKm: string;
  venueAddressEn: string;
  lat: number;
  lng: number;
  schedule: ScheduleItem[];
  coverPhotoId: string | null;
  musicUrl: string | null;
  musicMutedDefault: boolean;
  giftQrUrl: string | null;
  giftNoteKm: string | null;
  giftNoteEn: string | null;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Photo = { id: string; invitationId: string; url: string; position: number };

export type MusicTrack = { id: string; nameKm: string; nameEn: string; styleKm: string; styleEn: string; duration: string; url: string };

/** The 5 built-in tracks. Audio files aren't in the repo yet; `url` is where they'll live. */
export const musicTracks: MusicTrack[] = [
  { id: "sarika", nameKm: "ភ្លេងការ សារិកាកែវ", nameEn: "Sarika Keo (traditional wedding music)", styleKm: "ភ្លេងប្រពៃណី", styleEn: "Traditional", duration: "3:12", url: "/music/sarika.mp3" },
  { id: "lotus", nameKm: "ផ្កាឈូករីក", nameEn: "Lotus in Bloom", styleKm: "ព្យ៉ាណូ", styleEn: "Piano", duration: "2:48", url: "/music/lotus.mp3" },
  { id: "special-someone", nameKm: "មនុស្សពិសេស", nameEn: "Special Someone", styleKm: "ស្នេហា", styleEn: "Romantic", duration: "3:45", url: "/music/special-someone.mp3" },
  { id: "mangala", nameKm: "ពិធីមង្គល", nameEn: "Mangala Ceremony", styleKm: "ភ្លេងខ្មែរ", styleEn: "Khmer instrumental", duration: "2:55", url: "/music/mangala.mp3" },
  { id: "golden", nameKm: "ថ្ងៃមាស", nameEn: "Golden Day", styleKm: "ភ្លេងខ្សែ", styleEn: "Strings", duration: "3:05", url: "/music/golden.mp3" },
];

/** Demo invitation for the landing page, template art and editor placeholders. */
/**
 * The sample couple's six example photos (public/sample/couple-*.webp): a
 * fictional Khmer couple made with Canva AI. The people do not exist.
 * Shown on /i/dara-sophea and in the template preview.
 */
export const samplePhotos: Photo[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `photo_s${n}`,
  invitationId: "inv_dara_sophea",
  url: `/sample/couple-${n}.webp`,
  position: n - 1,
}));

export const sampleInvitation: Invitation = {
  id: "inv_dara_sophea",
  userId: "user_dara",
  templateId: "kite",
  slug: "dara-sophea",
  status: "live",
  groomKm: "សុខ ដារ៉ា",
  groomEn: "Sok Dara",
  brideKm: "ចាន់ សុភា",
  brideEn: "Chan Sophea",
  mainNameKm: "",
  mainNameEn: "",
  hostsKm: "",
  hostsEn: "",
  relation: "",
  age: null,
  parents: {
    groom: { fatherKm: "លោក សុខ វណ្ណា", motherKm: "លោកស្រី ម៉ម សុខា", fatherEn: "Mr. Sok Vanna", motherEn: "Mrs. Mom Sokha" },
    bride: { fatherKm: "លោក ចាន់ ពិសិដ្ឋ", motherKm: "លោកស្រី លី សុភាព", fatherEn: "Mr. Chan Piseth", motherEn: "Mrs. Ly Sopheap" },
  },
  eventDate: "2026-12-13",
  startTime: "07:00",
  venueNameKm: "សណ្ឋាគារ សុខា ភ្នំពេញ",
  venueNameEn: "Sokha Phnom Penh Hotel",
  venueAddressKm: "ផ្លូវកែវចិន្ដា សង្កាត់ជ្រោយចង្វារ ភ្នំពេញ",
  venueAddressEn: "Keo Chenda Street, Chroy Changvar, Phnom Penh",
  lat: 11.5869,
  lng: 104.9282,
  schedule: [
    { time: "07:00", titleKm: "ពិធីកាត់សក់", titleEn: "Hair-cutting ceremony" },
    { time: "09:00", titleKm: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត", titleEn: "Monk blessing" },
    { time: "11:00", titleKm: "ពិធីចងដៃ", titleEn: "Hand-tying ceremony" },
    { time: "17:00", titleKm: "ពិធីជប់លៀងអាពាហ៍ពិពាហ៍", titleEn: "Wedding reception" },
  ],
  coverPhotoId: "photo_s1",
  // Demo only; the sample page loads the real song url from music_tracks.
  musicUrl: null,
  musicMutedDefault: false,
  giftQrUrl: "/sample/khqr.svg",
  giftNoteKm: "អរគុណសម្រាប់ការជូនពរ។",
  giftNoteEn: "Thank you for your blessings.",
  publishedAt: "2026-11-10T09:00:00+07:00",
  createdAt: "2026-11-08T14:20:00+07:00",
  updatedAt: "2026-11-10T09:00:00+07:00",
};

/**
 * The same demo for a birthday: a made-up name, and example pictures without people (public/sample/birthday-*.webp,
 * our own renders), because a child's photograph is never used as a sample.
 */
const sampleBirthday: Invitation = {
  ...sampleInvitation,
  templateId: "birthday-balloon-sky",
  groomKm: "", groomEn: "", brideKm: "", brideEn: "",
  parents: { groom: { fatherKm: "", motherKm: "", fatherEn: "", motherEn: "" }, bride: { fatherKm: "", motherKm: "", fatherEn: "", motherEn: "" } },
  mainNameKm: "សុខ រស្មី",
  mainNameEn: "Sok Rasmey",
  hostsKm: "គ្រួសារសុខ",
  hostsEn: "The Sok family",
  startTime: "16:00",
  schedule: [
    { time: "16:00", titleKm: "ស្វាគមន៍ភ្ញៀវ", titleEn: "Welcome" },
    { time: "17:00", titleKm: "កាត់នំខួបកំណើត", titleEn: "Cutting the birthday cake" },
    { time: "18:00", titleKm: "អាហារពេលល្ងាច", titleEn: "Dinner together" },
  ],
};
const sampleBirthdayPhotos: Photo[] = [3, 4, 1, 2].map((n, i) => ({ id: `photo_b${n}`, invitationId: sampleInvitation.id, url: `/sample/birthday-${n}.webp`, position: i }));

/** The sample details and pictures that suit a template: one name for a birthday, the sample couple for the rest. */
export function sampleFor(template: Template): { invitation: Invitation; photos: Photo[] } {
  const birthday = eventForm(template.eventType) === "birthday";
  return { invitation: { ...(birthday ? sampleBirthday : sampleInvitation), templateId: template.id }, photos: birthday ? sampleBirthdayPhotos : samplePhotos };
}

/**
 * What a brand-new invitation starts with: the host's own details are empty
 * (the editor shows the sample couple as placeholder hints). The map pin starts
 * in Phnom Penh, and the gift note is the
 * generic thank-you, since those are fine for most hosts as they are.
 */
export const blankInvitationContent = {
  groomKm: "",
  groomEn: "",
  brideKm: "",
  brideEn: "",
  parents: {
    groom: { fatherKm: "", motherKm: "", fatherEn: "", motherEn: "" },
    bride: { fatherKm: "", motherKm: "", fatherEn: "", motherEn: "" },
  },
  eventDate: "",
  startTime: "",
  venueNameKm: "",
  venueNameEn: "",
  venueAddressKm: "",
  venueAddressEn: "",
  lat: sampleInvitation.lat,
  lng: sampleInvitation.lng,
  schedule: [],
  coverPhotoId: null,
  musicUrl: sampleInvitation.musicUrl,
  musicMutedDefault: false,
  giftQrUrl: null,
  giftNoteKm: sampleInvitation.giftNoteKm,
  giftNoteEn: sampleInvitation.giftNoteEn,
} satisfies Partial<Invitation>;

export type Rsvp = {
  id: string;
  invitationId: string;
  guestName: string;
  attending: boolean;
  partySize: number;
  message: string | null;
  createdAt: string; // YYYY-MM-DD
  /** Set when the reply came from a personal invitation link (Premium). */
  invitedGuestId?: string | null;
};

const rsvpRows: [string, boolean, number, string, string][] = [
  ["ចាន់ ធីតា", true, 2, "សូមជូនពរឲ្យមានសុភមង្គល!", "2026-11-20"],
  ["Sopheak Lim", true, 1, "Congratulations, see you there!", "2026-11-20"],
  ["ហេង សុវណ្ណ", true, 4, "", "2026-11-20"],
  ["Ratha Keo", false, 1, "Sorry, I will be in Siem Reap. Best wishes!", "2026-11-19"],
  ["សុខ ពិសី", true, 3, "រីករាយណាស់!", "2026-11-19"],
  ["Vannak Chea", true, 2, "", "2026-11-19"],
  ["ម៉ៅ សុជាតា", true, 2, "ជូនពរឲ្យស្រឡាញ់គ្នារហូត", "2026-11-18"],
  ["Dalin Pov", true, 1, "", "2026-11-18"],
  ["គឹម សុខា", false, 1, "សុំទោស មិនអាចចូលរួមបាន", "2026-11-18"],
  ["Bopha Nhem", true, 2, "So happy for you both!", "2026-11-17"],
  ["អ៊ុំ វិសាល", true, 5, "", "2026-11-17"],
  ["Pisey Tan", true, 2, "", "2026-11-17"],
  ["ឡុង ចន្ទា", true, 2, "សូមអបអរសាទរ", "2026-11-16"],
  ["Kosal Meas", true, 1, "See you at the reception", "2026-11-16"],
  ["ប៉ិច សុភាព", true, 3, "", "2026-11-16"],
  ["Sreymom Ouk", false, 2, "We are abroad, sending love", "2026-11-15"],
  ["ទេព ម៉ានិត", true, 2, "", "2026-11-15"],
  ["Chenda Sok", true, 1, "", "2026-11-15"],
  ["យឹម បូរ៉ា", true, 4, "ជូនពរឲ្យមានកូនឆាប់ៗ", "2026-11-14"],
  ["Visal Heng", true, 2, "", "2026-11-14"],
  ["ស៊ិន សុធា", true, 1, "", "2026-11-13"],
  ["Leakhena Chhay", true, 2, "Can not wait!", "2026-11-13"],
  ["នួន សំណាង", false, 1, "", "2026-11-12"],
  ["Rithy Prak", true, 3, "", "2026-11-12"],
];

export const rsvps: Rsvp[] = rsvpRows.map(([guestName, attending, partySize, message, createdAt], i) => ({
  id: `rsvp_${i + 1}`,
  invitationId: sampleInvitation.id,
  guestName,
  attending,
  partySize,
  message: message || null,
  createdAt,
}));

/** "Opened" count for the landing page demo. */
export const sampleViewCount = 186;

export function getRsvpStats(list: Rsvp[]) {
  const attending = list.filter((r) => r.attending);
  return {
    attending: attending.length,
    notAttending: list.length - attending.length,
    totalGuests: attending.reduce((sum, r) => sum + r.partySize, 0),
  };
}

export function getTemplate(id: string) {
  return templates.find((tpl) => tpl.id === id);
}
