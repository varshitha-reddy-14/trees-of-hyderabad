/*
 * Trees of Hyderabad — Shared Interactive Botanical Script
 * Pure vanilla JavaScript. Zero frameworks, zero build step.
 * Powers: Index filter/search/bloom calendar, Specimen modal,
 * Canopy Atlas map & strata, Field checklist, Shade Estimator & Planting Plan CSV,
 * Glossary accordion, and Citation copy.
 */

(function () {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var LEAF_SHAPES = {
    broad: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 88 C20 72 16 40 34 20 C41 12 50 10 50 10 C50 10 59 12 66 20 C84 40 80 72 50 88 Z"/><path d="M50 12 L50 92"/><path d="M50 32 L34 26 M50 48 L29 40 M50 64 L34 58 M50 32 L66 26 M50 48 L71 40 M50 64 L66 58"/></svg>',
    heart: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 88 C22 72 14 44 26 28 C34 18 45 20 50 28 C55 20 66 18 74 28 C86 44 78 72 50 88 Z"/><path d="M50 88 L50 96 M50 28 L50 86"/><path d="M50 44 L33 34 M50 58 L28 48 M50 72 L36 64 M50 44 L67 34 M50 58 L72 48 M50 72 L64 64"/></svg>',
    pinnate: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 90 L50 12"/><path d="M50 74 C36 74 26 68 24 62 C36 60 44 64 50 74 Z M50 74 C64 74 74 68 76 62 C64 60 56 64 50 74 Z"/><path d="M50 56 C34 56 24 49 22 43 C34 41 44 46 50 56 Z M50 56 C66 56 76 49 78 43 C66 41 56 46 50 56 Z"/><path d="M50 38 C36 38 28 31 27 25 C38 24 45 29 50 38 Z M50 38 C64 38 72 31 73 25 C62 24 55 29 50 38 Z"/><path d="M50 24 C44 16 47 9 50 8 C53 9 56 16 50 24 Z"/></svg>',
    palm: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 92 L50 48"/><path d="M50 50 L18 32 M50 50 L24 18 M50 50 L38 11 M50 50 L50 9 M50 50 L62 11 M50 50 L76 18 M50 50 L82 32 M50 50 L26 48 M50 50 L74 48"/><path d="M50 50 C38 44 26 40 16 42 M50 50 C62 44 74 40 84 42"/></svg>',
    oval: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="50" cy="48" rx="22" ry="34"/><path d="M50 14 L50 92"/><path d="M50 30 L34 38 M50 46 L30 56 M50 62 L35 70 M50 30 L66 38 M50 46 L70 56 M50 62 L65 70"/></svg>',
    bipinnate: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M50 92 L50 14"/><path d="M50 72 L20 62 M50 72 L80 62 M50 52 L16 40 M50 52 L84 40 M50 32 L24 22 M50 32 L76 22"/><path d="M36 67 L32 61 M28 65 L24 59 M64 67 L68 61 M72 65 L76 59 M34 46 L30 39 M24 43 L20 36 M66 46 L70 39 M76 43 L80 36 M38 27 L35 21 M62 27 L65 21"/></svg>',
    pod: '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 26 C40 20 56 36 58 62 C59 74 52 84 46 84 C36 84 26 70 22 46 C20 34 20 28 24 26 Z"/><path d="M56 20 C68 20 76 34 74 50 C72 60 66 64 62 62 C58 58 52 44 52 32 C52 24 53 20 56 20 Z"/><circle cx="38" cy="44" r="2.2"/><circle cx="43" cy="58" r="2.2"/><circle cx="45" cy="72" r="2.2"/></svg>'
  };

  var LEAF_CORNER_ICON = '<svg class="leaf-vein-mark" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M26 6 C14 6 7 14 6 26 C18 25 26 18 26 6 Z"/><path d="M6 26 L21 11"/><path d="M12 20 L12 14 M17 15 L17 10 M14 22 L20 21"/></svg>';

  /* Curated Hyderabad Tree Catalogue — 14 authentic species across Deccan micro-habitats */
  var SPECIES = [
    {
      id: 'banyan',
      accession: 'HYD-001',
      common: 'Indian Banyan',
      latin: 'Ficus benghalensis',
      telugu: 'Marri Chettu',
      hindi: 'Bargad',
      family: 'Moraceae',
      categories: ['native', 'shade'],
      origin: 'Native to Deccan & India',
      leafShape: 'broad',
      image: 'src/assets/images/hero_banyan_hyderabad_1798555063440.jpg',
      crownMeters: 22,
      heightMeters: 18,
      carbonFactor: 34,
      rainLiters: 2900,
      coolingC: 3.1,
      spacingMeters: 16,
      bloomMonths: [2, 3, 4, 8, 9],
      bloomLabel: 'Feb–Apr · Sep–Oct (figs)',
      locations: 'KBR National Park, Public Gardens, Old City temple courtyards',
      summary: 'Spreading keystone fig whose aerial prop roots anchor into Deccan soil and shelter birds, bats, and pollinators year-round.',
      ecologicalNote: 'Produces figs nearly twice a year, sustaining rose-ringed parakeets, koels, barbets, and flying foxes across dry Hyderabad summers.'
    },
    {
      id: 'neem',
      accession: 'HYD-002',
      common: 'Neem',
      latin: 'Azadirachta indica',
      telugu: 'Vepa Chettu',
      hindi: 'Neem',
      family: 'Meliaceae',
      categories: ['native', 'shade'],
      origin: 'Native dry-deciduous stalwart',
      leafShape: 'pinnate',
      image: 'src/assets/images/specimen_neem_foliage_1798555064258.jpg',
      crownMeters: 12,
      heightMeters: 14,
      carbonFactor: 22,
      rainLiters: 1450,
      coolingC: 2.3,
      spacingMeters: 9,
      bloomMonths: [2, 3, 4],
      bloomLabel: 'Mar–May',
      locations: 'Every Hyderabad neighbourhood, Kundapally, Secunderabad avenues',
      summary: 'Drought-hardy evergreen-to-semi-deciduous shade tree prized for cool canopies, fragrant spring blossoms, and medicinal leaflets.',
      ecologicalNote: 'Tolerates rocky alkaline soils and low rainfall; fallen leaf litter enriches courtyard soil while keeping surface temperatures noticeably lower.'
    },
    {
      id: 'gulmohar',
      accession: 'HYD-003',
      common: 'Gulmohar',
      latin: 'Delonix regia',
      telugu: 'Turaayi Chettu',
      hindi: 'Gulmohar',
      family: 'Fabaceae',
      categories: ['avenue', 'flowering'],
      origin: 'Naturalised ornamental (Madagascar)',
      leafShape: 'bipinnate',
      image: 'src/assets/images/specimen_gulmohar_bloom_1798555063277.jpg',
      crownMeters: 15,
      heightMeters: 12,
      carbonFactor: 19,
      rainLiters: 1620,
      coolingC: 2.4,
      spacingMeters: 11,
      bloomMonths: [3, 4, 5, 6],
      bloomLabel: 'Apr–Jun',
      locations: 'Tank Bund, Banjara Hills, Osmania University walkways',
      summary: 'Unmistakable scarlet-orange canopy bursting across late summer streets, paired with airy fern-like bipinnate foliage.',
      ecologicalNote: 'Flat umbrella crowns cast dappled shade quickly; surface roots benefit from generous unpaved tree pits along city footpaths.'
    },
    {
      id: 'amaltas',
      accession: 'HYD-004',
      common: 'Amaltas (Golden Shower)',
      latin: 'Cassia fistula',
      telugu: 'Rela Chettu',
      hindi: 'Amaltas',
      family: 'Fabaceae',
      categories: ['native', 'flowering', 'avenue'],
      origin: 'Native to Indian subcontinent',
      leafShape: 'oval',
      image: 'src/assets/images/specimen_amaltas_bloom_1798555063566.jpg',
      crownMeters: 10,
      heightMeters: 11,
      carbonFactor: 17,
      rainLiters: 1150,
      coolingC: 1.9,
      spacingMeters: 8,
      bloomMonths: [3, 4, 5, 6],
      bloomLabel: 'Apr–Jun',
      locations: 'Jubilee Hills, Sanjeevaiah Park, residential school gardens',
      summary: 'Medium deciduous beauty celebrated for long cascading golden-yellow flower racemes just before the onset of monsoon.',
      ecologicalNote: 'Attracts carpenter bees, sunbirds, and butterflies; long cylindrical seed pods remain on branches through autumn as quiet field markers.'
    },
    {
      id: 'peepal',
      accession: 'HYD-005',
      common: 'Peepal (Sacred Fig)',
      latin: 'Ficus religiosa',
      telugu: 'Raavi Chettu',
      hindi: 'Peepal',
      family: 'Moraceae',
      categories: ['native', 'shade'],
      origin: 'Native keystone species',
      leafShape: 'heart',
      image: 'src/assets/images/specimen_peepal_leaf_1798555066379.jpg',
      crownMeters: 17,
      heightMeters: 19,
      carbonFactor: 29,
      rainLiters: 2150,
      coolingC: 2.8,
      spacingMeters: 13,
      bloomMonths: [1, 2, 3, 10, 11],
      bloomLabel: 'Feb–Apr · Nov (figs)',
      locations: 'Golconda approach, Begumpet heritage compounds, tank bunds',
      summary: 'Graceful wide-crowned fig known for rustling heart-shaped leaves with slender drip tips and pale grey fluted trunks.',
      ecologicalNote: 'Its glossy leaves tremble in light breezes, helping dissipate trapped dust and heat while figs feed green pigeons and hornbills.'
    },
    {
      id: 'raintree',
      accession: 'HYD-006',
      common: 'Rain Tree',
      latin: 'Samanea saman',
      telugu: 'Nidra Ganneru',
      hindi: 'Vilayati Siris',
      family: 'Fabaceae',
      categories: ['avenue', 'shade'],
      origin: 'Naturalised heritage avenue tree',
      leafShape: 'bipinnate',
      image: 'src/assets/images/canopy_avenue_hyderabad_1798555063363.jpg',
      crownMeters: 21,
      heightMeters: 18,
      carbonFactor: 32,
      rainLiters: 2650,
      coolingC: 3.0,
      spacingMeters: 15,
      bloomMonths: [3, 4, 5, 8, 9],
      bloomLabel: 'Apr–Jun · Sep',
      locations: 'Secunderabad Parade Ground, Osmania University, Public Gardens',
      summary: 'Arching cathedral-canopy giant whose leaflets fold shut before dusk and rain showers, cooling broad historic boulevards.',
      ecologicalNote: 'Creates linked roadside shade tunnels; thrives best in spacious medians and campus avenues with room for wide crowns.'
    },
    {
      id: 'tamarind',
      accession: 'HYD-007',
      common: 'Tamarind',
      latin: 'Tamarindus indica',
      telugu: 'Chinta Chettu',
      hindi: 'Imli',
      family: 'Fabaceae',
      categories: ['avenue', 'shade'],
      origin: 'Ancient naturalised staple',
      leafShape: 'pinnate',
      image: null,
      crownMeters: 14,
      heightMeters: 16,
      carbonFactor: 26,
      rainLiters: 1800,
      coolingC: 2.5,
      spacingMeters: 11,
      bloomMonths: [4, 5, 6],
      bloomLabel: 'May–Jul',
      locations: 'Afzal Gunj, historic highways, village groves near Kundapally',
      summary: 'Long-lived avenue pillar with dense feathery foliage and tangy brown pods deeply woven into Deccan culinary life.',
      ecologicalNote: 'Strong deep root system anchors dry red-earth embankments and resists summer dust storms with minimal supplemental watering.'
    },
    {
      id: 'jamun',
      accession: 'HYD-008',
      common: 'Jamun (Black Plum)',
      latin: 'Syzygium cumini',
      telugu: 'Neredu Chettu',
      hindi: 'Jamun',
      family: 'Myrtaceae',
      categories: ['native', 'shade', 'avenue'],
      origin: 'Native riparian & park tree',
      leafShape: 'oval',
      image: null,
      crownMeters: 12,
      heightMeters: 15,
      carbonFactor: 24,
      rainLiters: 1700,
      coolingC: 2.4,
      spacingMeters: 9,
      bloomMonths: [2, 3, 4],
      bloomLabel: 'Mar–Apr (fruit Jun–Jul)',
      locations: 'Public Gardens, Hussain Sagar fringe, school playgrounds',
      summary: 'Dense glossy evergreen canopy producing sweet-tart purple fruits each early monsoon beloved by children and starlings.',
      ecologicalNote: 'Valuable mid-story windbreak and stormwater interceptor near tank overflows and moist Deccan valley soils.'
    },
    {
      id: 'pongamia',
      accession: 'HYD-009',
      common: 'Pongamia (Indian Beech)',
      latin: 'Millettia pinnata',
      telugu: 'Kanuga Chettu',
      hindi: 'Karanj',
      family: 'Fabaceae',
      categories: ['native', 'avenue', 'shade'],
      origin: 'Native nitrogen-fixing tree',
      leafShape: 'pinnate',
      image: null,
      crownMeters: 11,
      heightMeters: 10,
      carbonFactor: 20,
      rainLiters: 1320,
      coolingC: 2.1,
      spacingMeters: 8,
      bloomMonths: [2, 3, 4, 5],
      bloomLabel: 'Mar–May',
      locations: 'Outer Ring greenways, KBR trail edges, neighbourhood parks',
      summary: 'Compact shade tree displaying pale pink-lilac pea flowers and fixing soil nitrogen along urban drains and bunds.',
      ecologicalNote: 'One of the most resilient native choices for compact street planting pits because roots tolerate compaction and periodic drought.'
    },
    {
      id: 'arjun',
      accession: 'HYD-010',
      common: 'Arjun Tree',
      latin: 'Terminalia arjuna',
      telugu: 'Tella Maddi',
      hindi: 'Arjun',
      family: 'Combretaceae',
      categories: ['native', 'shade'],
      origin: 'Native riverine hardwood',
      leafShape: 'oval',
      image: null,
      crownMeters: 13,
      heightMeters: 18,
      carbonFactor: 28,
      rainLiters: 1920,
      coolingC: 2.5,
      spacingMeters: 10,
      bloomMonths: [3, 4, 5, 6],
      bloomLabel: 'Apr–Jun',
      locations: 'Musi riverfront remnants, Himayat Sagar, botanical parks',
      summary: 'Tall straight trunk clad in flaking pale silver-grey bark and winged five-angled fruits beside tanks and seasonal streams.',
      ecologicalNote: 'Helps stabilise lake-edge embankments and filters surface runoff during intense Deccan cloudbursts.'
    },
    {
      id: 'copperpod',
      accession: 'HYD-011',
      common: 'Copper Pod (Yellow Flame)',
      latin: 'Peltophorum pterocarpum',
      telugu: 'Konda Chinta',
      hindi: 'Peela Gulmohar',
      family: 'Fabaceae',
      categories: ['avenue', 'flowering'],
      origin: 'Naturalised avenue tree',
      leafShape: 'bipinnate',
      image: null,
      crownMeters: 14,
      heightMeters: 15,
      carbonFactor: 21,
      rainLiters: 1550,
      coolingC: 2.2,
      spacingMeters: 10,
      bloomMonths: [2, 3, 4, 8, 9],
      bloomLabel: 'Mar–May · Sep',
      locations: 'Necklace Road, Madhapur boulevards, university campuses',
      summary: 'Graceful sister to the Gulmohar crowned in crinkled yellow blooms followed by copper-rust winged seed pods.',
      ecologicalNote: 'Provides dependable twin-season nectar for native bees and bright overhead structure beside wider arterial roads.'
    },
    {
      id: 'palmyra',
      accession: 'HYD-012',
      common: 'Palmyra Palm (Toddy Palm)',
      latin: 'Borassus flabellifer',
      telugu: 'Taati Chettu',
      hindi: 'Taad',
      family: 'Arecaceae',
      categories: ['native'],
      origin: 'Native Telangana state tree marker',
      leafShape: 'palm',
      image: null,
      crownMeters: 6,
      heightMeters: 18,
      carbonFactor: 11,
      rainLiters: 720,
      coolingC: 1.0,
      spacingMeters: 5,
      bloomMonths: [1, 2, 3],
      bloomLabel: 'Feb–Apr',
      locations: 'Shameerpet, Kundapally ridge margins, peri-urban lake bunds',
      summary: 'Iconic fan-crowned sentinel standing tall against rocky Telangana horizons, anchoring rural and fringe tank embankments.',
      ecologicalNote: 'Deep fibrous roots prevent bund erosion while crowns provide prized nesting sites for weaver birds and barn owls.'
    },
    {
      id: 'sitaphal',
      accession: 'HYD-013',
      common: 'Custard Apple',
      latin: 'Annona squamosa',
      telugu: 'Sitaphalam',
      hindi: 'Sharifa',
      family: 'Annonaceae',
      categories: ['native', 'flowering'],
      origin: 'Naturalised Deccan rock-scrub favourite',
      leafShape: 'oval',
      image: null,
      crownMeters: 5,
      heightMeters: 5,
      carbonFactor: 9,
      rainLiters: 540,
      coolingC: 0.9,
      spacingMeters: 4,
      bloomMonths: [4, 5, 6, 7],
      bloomLabel: 'May–Jul (fruit Oct–Nov)',
      locations: 'Golconda boulder slopes, Balapur, granite hillock fringes',
      summary: 'Low branching orchard tree famous in Hyderabad markets for creamy autumn fruit grown across sun-baked rocky slopes.',
      ecologicalNote: 'Thrives on shallow gravelly soil where larger timber species struggle, forming vital understory cover for small birds.'
    },
    {
      id: 'millingtonia',
      accession: 'HYD-014',
      common: 'Indian Cork Tree',
      latin: 'Millingtonia hortensis',
      telugu: 'Aakaasa Malli',
      hindi: 'Akash Neem',
      family: 'Bignoniaceae',
      categories: ['avenue', 'flowering'],
      origin: 'Naturalised historic garden tree',
      leafShape: 'pod',
      image: null,
      crownMeters: 9,
      heightMeters: 17,
      carbonFactor: 16,
      rainLiters: 1180,
      coolingC: 1.7,
      spacingMeters: 7,
      bloomMonths: [9, 10, 11],
      bloomLabel: 'Oct–Dec',
      locations: 'Secunderabad bungalow lanes, Begumpet, Public Gardens',
      summary: 'Slender tall column with furrowed corky bark dropping carpets of sweetly perfumed white trumpet blossoms at dawn.',
      ecologicalNote: 'Late-autumn flowering bridges a quiet nectar gap for hawk moths and sunbirds after monsoon rains recede.'
    }
  ];

  /* Canopy Atlas Corridor Survey Data */
  var CORRIDORS = [
    {
      id: 'kbr',
      name: 'KBR National Park',
      zone: 'West-Central Granite Ridge',
      cover: '68%',
      area: '1.42 km²',
      elevation: '540 m',
      dominant: 'Banyan, Neem, Custard Apple, Tamarind',
      soil: 'Shallow red loam over weathered granite boulders',
      notes: 'Preserved dry-deciduous scrub forest enclave inside Banjara and Jubilee Hills supporting over 140 bird species and intact understory litter.'
    },
    {
      id: 'ou',
      name: 'Osmania University Campus',
      zone: 'East Institutional Grove',
      cover: '54%',
      area: '6.5 km²',
      elevation: '505 m',
      dominant: 'Rain Tree, Gulmohar, Jamun, Peepal',
      soil: 'Deep sandy loam with seasonal drainage channels',
      notes: 'Wide historic campus boulevards preserve continuous arched canopies that keep pedestrian paths markedly cooler during April and May afternoons.'
    },
    {
      id: 'public',
      name: 'Public Gardens (Bagh-e-Aam)',
      zone: 'Central Heritage Core',
      cover: '61%',
      area: '0.26 km²',
      elevation: '495 m',
      dominant: 'Rain Tree, Banyan, Indian Cork Tree, Jamun',
      soil: 'Mature park humus and alluvial tank-basin soil',
      notes: 'Established in the 19th century as a civic botanical retreat, blending rare ornamental avenues with broad evergreen shade lawns.'
    },
    {
      id: 'tankbund',
      name: 'Tank Bund & Necklace Road',
      zone: 'Hussain Sagar Lakefront',
      cover: '39%',
      area: '1.8 km corridor',
      elevation: '487 m',
      dominant: 'Copper Pod, Gulmohar, Pongamia, Arjun',
      soil: 'Built embankment fill and moist lacustrine fringe',
      notes: 'Linear flowering avenues catch cross-lake breezes, demonstrating how wind-hardy blooms soften exposed hardscape beside water.'
    },
    {
      id: 'golconda',
      name: 'Golconda Fort Environs',
      zone: 'South-West Rocky Outcrop',
      cover: '42%',
      area: '2.1 km²',
      elevation: '525 m',
      dominant: 'Peepal, Neem, Custard Apple, Tamarind',
      soil: 'Granitic gravel terraces and dry hillside pockets',
      notes: 'Hardy rock-clinging figs and dry-adapted orchard species soften centuries-old masonry walls and ancient water cistern rims.'
    },
    {
      id: 'kundapally',
      name: 'Kundapally Northern Fringe',
      zone: 'North Deccan School Corridor',
      cover: '34%',
      area: 'Field study belt',
      elevation: '548 m',
      dominant: 'Neem, Palmyra Palm, Tamarind, Pongamia',
      soil: 'Red sandy earth alternating with tank-bed silt',
      notes: 'Growing school and neighbourhood landscape where palmyra palms, native neem rows, and new courtyard plantations bridge rural and urban habitats.'
    }
  ];

  /* Vertical Avenue Canopy Strata */
  var STRATA = [
    {
      id: 'emergent',
      name: 'Emergent Canopy',
      height: '14–22 m',
      examples: 'Indian Banyan, Rain Tree, Peepal, Arjun, Palmyra Palm',
      function: 'Forms the uppermost solar shield above roads and parks. Intercepts direct midday radiation, slows wind gusts, and provides roosting platforms for raptors, owls, and flying foxes.'
    },
    {
      id: 'midstory',
      name: 'Mid-Story Crown',
      height: '7–14 m',
      examples: 'Neem, Jamun, Tamarind, Amaltas, Copper Pod, Pongamia',
      function: 'Delivers continuous sidewalk shade, abundant seasonal fruit and nectar, and broad leaf surfaces that capture airborne dust and dampen traffic sound.'
    },
    {
      id: 'understory',
      name: 'Understory & Orchard',
      height: '2–7 m',
      examples: 'Custard Apple, young saplings, native flowering shrubs',
      function: 'Offers sheltered nesting forks for bulbuls, tailorbirds, and sunbirds while buffering soil moisture beneath taller heritage crowns.'
    },
    {
      id: 'litter',
      name: 'Groundcover & Leaf Litter',
      height: '0–1 m',
      examples: 'Fallen pods, dry leaves, native grasses, mossy rock seams',
      function: 'Acts as a living sponge during monsoon cloudbursts, slows runoff into drains, feeds soil fungi and insects, and cools tree root zones naturally.'
    }
  ];

  /* Local Storage Keys */
  var STORAGE_CHECKLIST = 'hyd_trees_field_checklist_v1';
  var STORAGE_PLAN = 'hyd_trees_planting_plan_v1';

  /* Helper: Find species by ID */
  function getSpecies(id) {
    for (var i = 0; i < SPECIES.length; i += 1) {
      if (SPECIES[i].id === id) return SPECIES[i];
    }
    return SPECIES[0];
  }

  /* Helper: Escape CSV value */
  function csvCell(val) {
    var str = String(val == null ? '' : val);
    return '"' + str.replace(/"/g, '""') + '"';
  }

  /* Helper: Escape HTML */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Shared Mobile Navigation Toggle */
  function initNav() {
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
  }

  /* Shared: Build Leaf Visual (photo or custom botanical SVG plate) */
  function buildVisualMarkup(sp) {
    if (sp.image) {
      return (
        '<img src="' + esc(sp.image) + '" alt="' + esc(sp.common) + ' (' + esc(sp.latin) + ') botanical specimen in Hyderabad" loading="lazy" referrerpolicy="no-referrer" />'
      );
    }
    var svg = LEAF_SHAPES[sp.leafShape] || LEAF_SHAPES.broad;
    return (
      '<div class="specimen-plate-svg">' +
      '<div class="specimen-plate-rule" aria-hidden="true"></div>' +
      svg +
      '<span class="specimen-plate-family">' + esc(sp.family) + '</span>' +
      '</div>'
    );
  }

  /* ========================================================================
     INDEX.HTML — Botanical Catalogue, Bloom Calendar & Specimen Modal
     ======================================================================== */
  function initIndexPage() {
    var grid = document.getElementById('specimenGrid');
    if (!grid) return;

    var state = {
      category: 'all',
      search: '',
      sort: 'alpha',
      month: null
    };

    var filterBtns = document.querySelectorAll('[data-filter]');
    var searchInput = document.getElementById('speciesSearch');
    var sortSelect = document.getElementById('speciesSort');
    var resultCount = document.getElementById('resultCount');
    var activeFilterNote = document.getElementById('activeFilterNote');
    var clearBtn = document.getElementById('clearFiltersBtn');
    var bloomCalendar = document.getElementById('bloomCalendar');

    /* Render 12-month bloom ribbon */
    if (bloomCalendar) {
      bloomCalendar.innerHTML = MONTHS.map(function (m, idx) {
        var count = SPECIES.filter(function (sp) {
          return sp.bloomMonths.indexOf(idx) !== -1;
        }).length;
        return (
          '<button type="button" class="month-btn" data-month="' + idx + '" aria-pressed="false">' +
          '<span class="month-name">' + m + '</span>' +
          '<span class="month-count">' + count + ' sp.</span>' +
          '</button>'
        );
      }).join('');

      bloomCalendar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-month]');
        if (!btn) return;
        var m = Number(btn.getAttribute('data-month'));
        state.month = state.month === m ? null : m;
        updateMonthButtons();
        render();
      });
    }

    function updateMonthButtons() {
      var btns = document.querySelectorAll('[data-month]');
      btns.forEach(function (btn) {
        var m = Number(btn.getAttribute('data-month'));
        var active = state.month === m;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value.trim().toLowerCase();
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        render();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.category = 'all';
        state.search = '';
        state.sort = 'alpha';
        state.month = null;
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'alpha';
        filterBtns.forEach(function (b) {
          var active = b.getAttribute('data-filter') === 'all';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateMonthButtons();
        render();
      });
    }

    function getFiltered() {
      var list = SPECIES.filter(function (sp) {
        if (state.category !== 'all' && sp.categories.indexOf(state.category) === -1) {
          return false;
        }
        if (state.month !== null && sp.bloomMonths.indexOf(state.month) === -1) {
          return false;
        }
        if (state.search) {
          var haystack = (
            sp.common + ' ' + sp.latin + ' ' + sp.telugu + ' ' + sp.hindi + ' ' + sp.family + ' ' + sp.locations
          ).toLowerCase();
          if (haystack.indexOf(state.search) === -1) return false;
        }
        return true;
      });

      list.sort(function (a, b) {
        if (state.sort === 'canopy') return b.crownMeters - a.crownMeters;
        if (state.sort === 'bloom') return a.bloomMonths[0] - b.bloomMonths[0];
        if (state.sort === 'accession') return a.accession.localeCompare(b.accession);
        return a.common.localeCompare(b.common);
      });

      return list;
    }

    function render() {
      var items = getFiltered();
      if (resultCount) {
        resultCount.textContent = items.length + ' of ' + SPECIES.length + ' documented species';
      }
      if (activeFilterNote) {
        var notes = [];
        if (state.month !== null) notes.push('Blooming in ' + MONTHS[state.month]);
        if (state.search) notes.push('Matching "' + state.search + '"');
        activeFilterNote.textContent = notes.join(' · ');
      }
      if (clearBtn) {
        clearBtn.hidden = state.category === 'all' && !state.search && state.month === null;
      }

      if (!items.length) {
        grid.innerHTML =
          '<div class="empty-state">' +
          '<h3 class="section-title" style="font-size:1.35rem;">No matching specimen sheets</h3>' +
          '<p style="margin:10px auto 20px;max-width:44ch;color:var(--ink-muted);">Try clearing your flowering month or search term to return to the full Hyderabad index.</p>' +
          '<button type="button" class="btn btn-secondary" id="emptyResetBtn">Show all species</button>' +
          '</div>';
        var emptyReset = document.getElementById('emptyResetBtn');
        if (emptyReset && clearBtn) {
          emptyReset.addEventListener('click', function () {
            clearBtn.click();
          });
        }
        return;
      }

      grid.innerHTML = items.map(function (sp) {
        var dots = MONTHS.map(function (m, idx) {
          var isBloom = sp.bloomMonths.indexOf(idx) !== -1;
          return '<span class="bloom-dot' + (isBloom ? ' is-bloom' : '') + '" title="' + m + (isBloom ? ' (in bloom)' : '') + '"></span>';
        }).join('');

        return (
          '<button type="button" class="specimen-card leaf-fade" data-species-id="' + esc(sp.id) + '" aria-label="Open specimen sheet for ' + esc(sp.common) + '">' +
          '<div class="specimen-media leaf-fade-media">' +
          buildVisualMarkup(sp) +
          '</div>' +
          '<div class="specimen-body">' +
          '<div class="meta-line">' +
          '<span class="mono-num">' + esc(sp.accession) + '</span>' +
          '<span class="meta-sep" aria-hidden="true">·</span>' +
          '<span>' + esc(sp.telugu) + '</span>' +
          '</div>' +
          '<h3 class="specimen-title">' + esc(sp.common) + '</h3>' +
          '<p class="specimen-latin">' + esc(sp.latin) + '</p>' +
          '<p class="specimen-note">' + esc(sp.summary) + '</p>' +
          '<div class="specimen-footer">' +
          '<span>Crown ~' + sp.crownMeters + ' m</span>' +
          '<span class="bloom-dots" aria-label="Bloom months ' + esc(sp.bloomLabel) + '">' + dots + '</span>' +
          '</div>' +
          '</div>' +
          LEAF_CORNER_ICON +
          '</button>'
        );
      }).join('');
    }

    /* Specimen Detail Modal */
    var modalBackdrop = document.getElementById('specimenModal');
    var modalClose = document.getElementById('modalCloseBtn');
    var lastFocused = null;

    function openSpecimen(id) {
      var sp = getSpecies(id);
      if (!modalBackdrop) return;
      lastFocused = document.activeElement;

      document.getElementById('modalAccession').textContent = sp.accession + ' · ' + sp.family;
      document.getElementById('modalTitle').textContent = sp.common;
      document.getElementById('modalLatin').textContent = sp.latin;
      document.getElementById('modalVisual').innerHTML = buildVisualMarkup(sp);
      document.getElementById('modalSummary').textContent = sp.summary;
      document.getElementById('modalEcology').textContent = sp.ecologicalNote;
      document.getElementById('modalVernacular').textContent = sp.telugu + ' (Telugu) · ' + sp.hindi + ' (Hindi)';
      document.getElementById('modalOrigin').textContent = sp.origin;
      document.getElementById('modalDimensions').textContent = 'Crown ~' + sp.crownMeters + ' m · Mature height ~' + sp.heightMeters + ' m';
      document.getElementById('modalLocations').textContent = sp.locations;
      document.getElementById('modalBloomText').textContent = sp.bloomLabel;

      var calEl = document.getElementById('modalCalendar');
      calEl.innerHTML = MONTHS.map(function (m, idx) {
        var active = sp.bloomMonths.indexOf(idx) !== -1;
        return '<span class="cal-cell' + (active ? ' is-active' : '') + '">' + m.slice(0, 1) + '</span>';
      }).join('');

      var estLink = document.getElementById('modalEstimatorLink');
      estLink.setAttribute('href', 'estimator.html?species=' + encodeURIComponent(sp.id));

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    }

    function closeSpecimen() {
      if (!modalBackdrop) return;
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-species-id]');
      if (!card) return;
      openSpecimen(card.getAttribute('data-species-id'));
    });

    if (modalClose) modalClose.addEventListener('click', closeSpecimen);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) closeSpecimen();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        closeSpecimen();
      }
    });

    render();
  }

  /* ========================================================================
     CANOPY.HTML — Interactive Hyderabad Map, Strata & Field Checklist
     ======================================================================== */
  function initCanopyPage() {
    var surveyName = document.getElementById('corridorName');
    if (!surveyName) return;

    function selectCorridor(id) {
      var c = CORRIDORS[0];
      for (var i = 0; i < CORRIDORS.length; i += 1) {
        if (CORRIDORS[i].id === id) {
          c = CORRIDORS[i];
          break;
        }
      }

      document.getElementById('corridorZone').textContent = c.zone;
      surveyName.textContent = c.name;
      document.getElementById('corridorCover').textContent = c.cover;
      document.getElementById('corridorArea').textContent = c.area;
      document.getElementById('corridorElevation').textContent = c.elevation;
      document.getElementById('corridorDominant').textContent = c.dominant;
      document.getElementById('corridorSoil').textContent = c.soil;
      document.getElementById('corridorNotes').textContent = c.notes;

      document.querySelectorAll('[data-corridor]').forEach(function (el) {
        var active = el.getAttribute('data-corridor') === c.id;
        el.classList.toggle('is-active', active);
        if (el.tagName === 'BUTTON') {
          el.setAttribute('aria-pressed', String(active));
        }
      });
    }

    document.querySelectorAll('[data-corridor]').forEach(function (el) {
      el.addEventListener('click', function () {
        selectCorridor(el.getAttribute('data-corridor'));
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCorridor(el.getAttribute('data-corridor'));
        }
      });
    });

    selectCorridor('kbr');

    /* Strata interactive selector */
    function selectStrata(id) {
      var s = STRATA[0];
      for (var i = 0; i < STRATA.length; i += 1) {
        if (STRATA[i].id === id) {
          s = STRATA[i];
          break;
        }
      }
      document.getElementById('strataDetailTitle').textContent = s.name;
      document.getElementById('strataDetailHeight').textContent = 'Typical band: ' + s.height;
      document.getElementById('strataDetailExamples').textContent = s.examples;
      document.getElementById('strataDetailFunction').textContent = s.function;

      document.querySelectorAll('[data-strata]').forEach(function (btn) {
        var active = btn.getAttribute('data-strata') === s.id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    document.querySelectorAll('[data-strata]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectStrata(btn.getAttribute('data-strata'));
      });
    });
    selectStrata('emergent');

    /* Field Walk Checklist with localStorage */
    var checklistEl = document.getElementById('fieldChecklist');
    var progressEl = document.getElementById('checklistProgress');
    var resetChecklistBtn = document.getElementById('resetChecklistBtn');
    if (checklistEl) {
      var saved = {};
      try {
        saved = JSON.parse(localStorage.getItem(STORAGE_CHECKLIST) || '{}') || {};
      } catch (err) {
        saved = {};
      }

      var inputs = checklistEl.querySelectorAll('input[type="checkbox"]');
      function syncChecklist() {
        var doneCount = 0;
        inputs.forEach(function (cb) {
          var row = cb.closest('.check-item');
          if (cb.checked) doneCount += 1;
          if (row) row.classList.toggle('is-done', cb.checked);
        });
        if (progressEl) {
          progressEl.textContent = doneCount + ' of ' + inputs.length + ' observations logged';
        }
      }

      inputs.forEach(function (cb) {
        cb.checked = Boolean(saved[cb.value]);
        cb.addEventListener('change', function () {
          saved[cb.value] = cb.checked;
          try {
            localStorage.setItem(STORAGE_CHECKLIST, JSON.stringify(saved));
          } catch (err) {
            /* ignore storage quota issues */
          }
          syncChecklist();
        });
      });

      if (resetChecklistBtn) {
        resetChecklistBtn.addEventListener('click', function () {
          saved = {};
          inputs.forEach(function (cb) {
            cb.checked = false;
          });
          try {
            localStorage.removeItem(STORAGE_CHECKLIST);
          } catch (err) {
            /* ignore */
          }
          syncChecklist();
        });
      }

      syncChecklist();
    }
  }

  /* ========================================================================
     ESTIMATOR.HTML — Interactive Shade & Ecological Estimator + Plan CSV
     ======================================================================== */
  function initEstimatorPage() {
    var speciesSelect = document.getElementById('estSpecies');
    if (!speciesSelect) return;

    var countRange = document.getElementById('estCountRange');
    var countLabel = document.getElementById('estCountLabel');
    var girthRange = document.getElementById('estGirthRange');
    var girthLabel = document.getElementById('estGirthLabel');
    var siteSelect = document.getElementById('estSite');
    var stageBtns = document.querySelectorAll('[data-stage]');
    var previewSvg = document.getElementById('canopyPreviewSvg');
    var addPlanBtn = document.getElementById('addToPlanBtn');
    var planBody = document.getElementById('planTableBody');
    var planTotals = document.getElementById('planTotals');
    var exportBtn = document.getElementById('exportCsvBtn');
    var clearPlanBtn = document.getElementById('clearPlanBtn');
    var planFeedback = document.getElementById('planFeedback');

    var STAGES = {
      sapling: { label: 'Sapling (3 yr)', girth: 22, maturity: 0.28 },
      young: { label: 'Young (8 yr)', girth: 65, maturity: 0.56 },
      mature: { label: 'Mature (18 yr)', girth: 135, maturity: 1.0 },
      heritage: { label: 'Heritage (40+ yr)', girth: 240, maturity: 1.24 }
    };

    var SITE_MULT = {
      park: { shade: 1.0, carbon: 1.05, rain: 1.04, note: 'Unpaved park soil supports wide root and crown development.' },
      campus: { shade: 0.96, carbon: 1.0, rain: 1.0, note: 'School courtyards benefit from paired seating and permeable mulch rings.' },
      avenue: { shade: 0.88, carbon: 0.92, rain: 0.94, note: 'Roadside paving restricts crown expansion slightly; widen planting pits to 2 m × 2 m.' },
      plot: { shade: 0.94, carbon: 0.96, rain: 0.95, note: 'Check compound wall clearances before choosing wide-crowned figs or rain trees.' }
    };

    /* Populate species select */
    speciesSelect.innerHTML = SPECIES.map(function (sp) {
      return '<option value="' + esc(sp.id) + '">' + esc(sp.common) + ' — ' + esc(sp.latin) + '</option>';
    }).join('');

    /* Honour URL query parameter ?species= */
    try {
      var params = new URLSearchParams(window.location.search);
      var requested = params.get('species');
      if (requested && SPECIES.some(function (s) { return s.id === requested; })) {
        speciesSelect.value = requested;
      }
    } catch (err) {
      /* ignore */
    }

    var currentStage = 'mature';
    var plan = [];
    try {
      plan = JSON.parse(localStorage.getItem(STORAGE_PLAN) || '[]');
      if (!Array.isArray(plan)) plan = [];
    } catch (err) {
      plan = [];
    }

    function computeCurrent() {
      var sp = getSpecies(speciesSelect.value);
      var count = Number(countRange.value);
      var girth = Number(girthRange.value);
      var site = SITE_MULT[siteSelect.value] || SITE_MULT.campus;

      /* Smooth girth-linked maturity multiplier (reference mature girth = 135 cm) */
      var maturity = Math.max(0.22, Math.min(1.38, Math.pow(girth / 135, 0.72)));
      var effDiameter = sp.crownMeters * maturity * site.shade;
      var areaPerTree = Math.PI * Math.pow(effDiameter / 2, 2);
      var totalShade = Math.round(areaPerTree * count);
      var totalCarbon = Math.round(sp.carbonFactor * maturity * site.carbon * count);
      var totalRain = Math.round(sp.rainLiters * maturity * site.rain * count);
      var cooling = Math.min(4.2, +(sp.coolingC * maturity * Math.min(1.32, 0.78 + count * 0.06)).toFixed(1));
      var spacing = Math.max(3, Math.round(sp.spacingMeters * Math.max(0.75, Math.min(1.1, maturity))));

      return {
        species: sp,
        count: count,
        girth: girth,
        siteKey: siteSelect.value,
        siteNote: site.note,
        diameter: effDiameter,
        shade: totalShade,
        carbon: totalCarbon,
        rain: totalRain,
        cooling: cooling,
        spacing: spacing
      };
    }

    function drawPreview(calc) {
      var maxPreview = Math.min(calc.count, 12);
      var cols = maxPreview <= 2 ? maxPreview : maxPreview <= 6 ? 3 : 4;
      var rows = Math.ceil(maxPreview / cols);
      var width = 520;
      var height = 220;
      var cellW = width / (cols + 0.6);
      var cellH = height / (rows + 0.5);
      var baseR = Math.min(cellW, cellH) * 0.42;
      var scaleFactor = Math.max(0.45, Math.min(1.05, calc.diameter / 18));
      var r = Math.max(14, baseR * scaleFactor);

      var startX = (width - (cols - 1) * cellW) / 2;
      var startY = (height - (rows - 1) * cellH) / 2;
      var circles = '';

      for (var i = 0; i < maxPreview; i += 1) {
        var col = i % cols;
        var row = Math.floor(i / cols);
        var cx = startX + col * cellW;
        var cy = startY + row * cellH;
        /* Soft cast afternoon shade circle + layered canopy crown */
        circles +=
          '<circle cx="' + (cx + 6).toFixed(1) + '" cy="' + (cy + 6).toFixed(1) + '" r="' + (r * 0.96).toFixed(1) + '" fill="#19231b" fill-opacity="0.09" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#1f4d36" fill-opacity="0.22" stroke="#1f4d36" stroke-width="1.4" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (r * 0.62).toFixed(1) + '" fill="#1f4d36" fill-opacity="0.18" />' +
          '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3" fill="#5b4628" />';
      }

      var extraLabel = calc.count > maxPreview
        ? '<text x="260" y="208" text-anchor="middle" fill="#566658" font-size="11" font-family="sans-serif">Showing 12 of ' + calc.count + ' crowns · Estimated crown width ~' + calc.diameter.toFixed(1) + ' m each</text>'
        : '<text x="260" y="208" text-anchor="middle" fill="#566658" font-size="11" font-family="sans-serif">Top-down canopy plan · Approx. ' + calc.diameter.toFixed(1) + ' m crown width · Spacing ' + calc.spacing + ' m</text>';

      previewSvg.innerHTML =
        '<rect x="1" y="1" width="518" height="218" rx="4" fill="#fafbf8" stroke="rgba(25,35,27,0.12)" />' +
        circles +
        extraLabel;
    }

    function updateOutputs() {
      var calc = computeCurrent();
      countLabel.textContent = calc.count + (calc.count === 1 ? ' tree' : ' trees');
      girthLabel.textContent = calc.girth + ' cm';

      document.getElementById('outShade').textContent = calc.shade.toLocaleString() + ' m²';
      document.getElementById('outCarbon').textContent = calc.carbon.toLocaleString() + ' kg/yr';
      document.getElementById('outRain').textContent = calc.rain.toLocaleString() + ' L/yr';
      document.getElementById('outCooling').textContent = '1.0–' + calc.cooling.toFixed(1) + ' °C';
      document.getElementById('outSpeciesLine').textContent = calc.species.common + ' (' + calc.species.latin + ') · Recommended spacing ~' + calc.spacing + ' m';
      document.getElementById('outSiteNote').textContent = calc.siteNote;
      drawPreview(calc);
    }

    function renderPlan() {
      if (!planBody) return;
      if (!plan.length) {
        planBody.innerHTML = '<tr><td colspan="6" style="color:var(--ink-muted);text-align:center;padding:24px;">Your planting plan is empty. Configure a species above and click "Add to Planting Plan".</td></tr>';
        if (planTotals) planTotals.hidden = true;
        if (exportBtn) exportBtn.disabled = true;
        if (clearPlanBtn) clearPlanBtn.disabled = true;
        return;
      }

      var sumTrees = 0;
      var sumShade = 0;
      var sumCarbon = 0;
      var sumRain = 0;

      planBody.innerHTML = plan.map(function (entry, idx) {
        sumTrees += entry.count;
        sumShade += entry.shade;
        sumCarbon += entry.carbon;
        sumRain += entry.rain;
        return (
          '<tr>' +
          '<td><strong>' + esc(entry.common) + '</strong><br><span style="font-size:0.82rem;font-style:italic;color:var(--ink-muted);">' + esc(entry.latin) + '</span></td>' +
          '<td class="num">' + entry.count + '</td>' +
          '<td class="num">' + entry.girth + ' cm</td>' +
          '<td class="num">' + entry.shade.toLocaleString() + ' m²</td>' +
          '<td class="num">' + entry.carbon.toLocaleString() + ' kg/yr</td>' +
          '<td><button type="button" class="btn-quiet" data-remove-idx="' + idx + '" style="font-size:0.82rem;">Remove</button></td>' +
          '</tr>'
        );
      }).join('');

      if (planTotals) {
        planTotals.hidden = false;
        planTotals.innerHTML =
          '<span><strong>' + sumTrees + '</strong> total trees</span>' +
          '<span><strong>' + sumShade.toLocaleString() + ' m²</strong> combined shade</span>' +
          '<span><strong>' + sumCarbon.toLocaleString() + ' kg/yr</strong> est. CO₂ absorbed</span>' +
          '<span><strong>' + sumRain.toLocaleString() + ' L/yr</strong> rainfall intercepted</span>';
      }
      if (exportBtn) exportBtn.disabled = false;
      if (clearPlanBtn) clearPlanBtn.disabled = false;
    }

    function savePlan() {
      try {
        localStorage.setItem(STORAGE_PLAN, JSON.stringify(plan));
      } catch (err) {
        /* ignore */
      }
    }

    speciesSelect.addEventListener('change', updateOutputs);
    countRange.addEventListener('input', updateOutputs);
    siteSelect.addEventListener('change', updateOutputs);

    girthRange.addEventListener('input', function () {
      stageBtns.forEach(function (btn) {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
      updateOutputs();
    });

    stageBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentStage = btn.getAttribute('data-stage');
        var st = STAGES[currentStage];
        if (!st) return;
        girthRange.value = String(st.girth);
        stageBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        updateOutputs();
      });
    });

    if (addPlanBtn) {
      addPlanBtn.addEventListener('click', function () {
        var calc = computeCurrent();
        plan.push({
          id: calc.species.id,
          common: calc.species.common,
          latin: calc.species.latin,
          count: calc.count,
          girth: calc.girth,
          site: calc.siteKey,
          shade: calc.shade,
          carbon: calc.carbon,
          rain: calc.rain
        });
        savePlan();
        renderPlan();
        if (planFeedback) {
          planFeedback.textContent = 'Added ' + calc.count + ' ' + calc.species.common + ' to your planting plan.';
        }
      });
    }

    if (planBody) {
      planBody.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-remove-idx]');
        if (!btn) return;
        var idx = Number(btn.getAttribute('data-remove-idx'));
        plan.splice(idx, 1);
        savePlan();
        renderPlan();
      });
    }

    if (clearPlanBtn) {
      clearPlanBtn.addEventListener('click', function () {
        plan = [];
        savePlan();
        renderPlan();
        if (planFeedback) planFeedback.textContent = 'Planting plan cleared.';
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        if (!plan.length) return;
        var headers = ['Species', 'Botanical Name', 'Tree Count', 'Trunk Girth (cm)', 'Site Type', 'Est Shade Area (m2)', 'Est Annual CO2 (kg)', 'Est Rainfall Intercepted (L)'];
        var rows = [headers.map(csvCell).join(',')];
        plan.forEach(function (entry) {
          rows.push([
            entry.common,
            entry.latin,
            entry.count,
            entry.girth,
            entry.site,
            entry.shade,
            entry.carbon,
            entry.rain
          ].map(csvCell).join(','));
        });
        var blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'trees-of-hyderabad-planting-plan.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }

    updateOutputs();
    renderPlan();
  }

  /* ========================================================================
     ABOUT.HTML — Glossary Accordion & Copy Citation
     ======================================================================== */
  function initAboutPage() {
    var glossaryTriggers = document.querySelectorAll('.glossary-trigger');
    glossaryTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var panelId = btn.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        btn.setAttribute('aria-expanded', String(!expanded));
        var sym = btn.querySelector('.glossary-symbol');
        if (sym) sym.textContent = expanded ? '+' : '−';
        if (panel) panel.hidden = expanded;
      });
    });

    var copyBtn = document.getElementById('copyCitationBtn');
    var citationText = document.getElementById('citationText');
    if (copyBtn && citationText) {
      copyBtn.addEventListener('click', function () {
        var text = citationText.textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = 'Citation copied';
            setTimeout(function () {
              copyBtn.textContent = 'Copy citation';
            }, 2200);
          });
        } else {
          copyBtn.textContent = 'Select text above to copy';
        }
      });
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initIndexPage();
    initCanopyPage();
    initEstimatorPage();
    initAboutPage();
  });
})();
