import { JournalArticle } from '../types';
import { assetUrl } from '../utils/assetUrl';

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'geometry-of-slow-extraction',
    issueNumber: 'ISSUE 04 · BREWING STUDY',
    category: 'Craft & Brewing',
    title: 'The Geometry of Slow Extraction',
    subtitle: 'Why pour height, turbulence, and quiet pauses matter more than complex recipes.',
    excerpt:
      'Between first contact and final drawdown, a conical pour-over is less a recipe than a physical dialogue between gravity, bed depth, and patience.',
    author: 'Aarav Kulkarni',
    authorRole: 'Head Roaster & Sensory Director',
    publishedDate: '14 November 2026',
    readTime: '6 min read',
    coverImage: assetUrl('images/journal-extraction.jpg'),
    coverAlt: 'Macro study of freshly bloomed coffee grounds and caramel crema bubbles inside a smoked-glass conical dripper',
    featured: true,
    pullQuote:
      'Most over-extracted cups are not caused by the wrong grind—they are caused by impatience during the middle forty seconds of the pour.',
    sections: [
      {
        heading: 'Listening to the Bloom',
        paragraphs: [
          'When water at 93°C meets freshly roasted coffee, trapped carbon dioxide escapes rapidly, lifting the dry bed into a fragrant dome. Treating this opening bloom as a hurried technical obligation misses its true function: allowing gas to evacuate evenly so soluble aromatics can dissolve cleanly on subsequent pours.',
          'At the SABLE tasting bar, we pour three times the dry coffee weight for the bloom, pause for a full forty-five seconds, and watch the surface flatten into dark satin before touching the kettle again. When a light Ethiopian lot such as Solstice Washed is rushed past its bloom, its bergamot top notes disappear behind flat astringency.',
        ],
      },
      {
        heading: 'Height, Flow Rate, and Restraint',
        paragraphs: [
          'A gooseneck spout is an instrument of vertical control. Holding the kettle just three centimeters above the slurry produces a laminar stream that penetrates gently without dislodging fine silt toward the filter walls. Raising the spout even ten centimeters introduces air entrainment and agitation—useful for dense, high-elevation washed beans, yet unforgiving on honey-processed or anaerobic naturals.',
          'Aim for a quiet, uninterrupted flow rate around 4.5 grams per second. Rather than aggressive circular stirring, let concentric slow spirals keep the bed level and undisturbed.',
        ],
        specBox: {
          label: 'ATELIER REFERENCE RATIO — CONICAL FILTER',
          entries: [
            { key: 'Dry Dose', value: '15.0 g (Medium-Fine to Medium)' },
            { key: 'Total Water', value: '245 ml (92°C – 95°C by roast)' },
            { key: 'Bloom Phase', value: '45 ml · 0:00 – 0:45' },
            { key: 'Target Drawdown', value: '2:40 – 2:55 total contact' },
          ],
        },
      },
      {
        heading: 'Tasting Through Temperature',
        paragraphs: [
          'The final step of extraction occurs after the dripper is lifted. Freshly brewed filter coffee at 78°C overwhelms the palate with heat alone, masking delicate stone fruit and floral sweetness. Decant into a pre-warmed ceramic or thin glass vessel, wait two unhurried minutes, and taste again at 60°C and 48°C. Great terroir reveals its clearest architecture in the quiet cooling.',
        ],
      },
    ],
    relatedProductSlugs: ['solstice-washed', 'koraput-mist', 'atelier-vessel-01'],
  },
  {
    slug: 'mineral-architecture-water-terroir',
    issueNumber: 'ISSUE 03 · MATERIAL SCIENCE',
    category: 'Craft & Brewing',
    title: 'Mineral Architecture: How Water Shapes Terroir',
    subtitle: 'Coffee is ninety-eight percent water—yet water remains the quietest forgotten ingredient in the morning ritual.',
    excerpt:
      'Magnesium pulls bright floral aromatics into suspension; bicarbonate buffers acidity into velvet body. Understanding your tap transforms every bag on your shelf.',
    author: 'Meera Deshmukh',
    authorRole: 'Quality & Water Architecture Lead',
    publishedDate: '29 October 2026',
    readTime: '5 min read',
    coverImage: assetUrl('images/journal-water.jpg'),
    coverAlt: 'Matte obsidian stoneware pitcher pouring a crystalline arc of water into a smoked-glass tasting vessel',
    pullQuote:
      'Identical beans roasted to the exact second can taste vibrant and floral in soft mountain water, or hollow and chalky in heavy municipal hardness.',
    sections: [
      {
        heading: 'The Invisible Solvent',
        paragraphs: [
          'Distilled water makes a surprisingly lifeless cup of coffee. Without dissolved mineral ions—chiefly magnesium and calcium—water lacks the chemical bridges required to bind aromatic compounds from roasted cellular walls. Conversely, overly hard groundwater rich in carbonate scale neutralizes desirable malic and citric acidity, leaving delicate lots muted and flat.',
          'Across Indian cities, municipal and borewell water varies dramatically from under 60 ppm total dissolved solids in coastal monsoon months to well over 500 ppm in Bengaluru and Delhi groundwater. Reverse-osmosis filtration strips everything indiscriminately unless gently remineralized.',
        ],
        specBox: {
          label: 'SABLE TARGET BREWING WATER PROFILE',
          entries: [
            { key: 'Total Hardness (GH)', value: '55 – 75 ppm as CaCO₃' },
            { key: 'Alkalinity (KH)', value: '25 – 40 ppm as CaCO₃' },
            { key: 'Target TDS', value: '85 – 120 ppm' },
            { key: 'pH Range', value: '6.9 – 7.2 neutral' },
          ],
        },
      },
      {
        heading: 'Practical Calibration at Home',
        paragraphs: [
          'You do not need a laboratory to brew with balanced water. If you use home RO filtration measuring under 40 ppm, blending a small fraction of filtered mineral water—or using a remineralization cartridge—restores sweetness immediately. For espresso, slightly higher calcium supports crema richness in Nocturne Reserve and Monolith Estate; for filter pour-overs like Solstice Washed, magnesium-forward soft water unlocks crystalline jasmine and bergamot.',
        ],
      },
    ],
    relatedProductSlugs: ['solstice-washed', 'dusk-decaf', 'atelier-vessel-01'],
  },
  {
    slug: 'shade-altitude-western-ghats',
    issueNumber: 'ISSUE 02 · ORIGIN DISPATCH',
    category: 'Origin Dispatches',
    title: 'Shade, Altitude & The Western Ghats Harvest',
    subtitle: 'Notes from four mornings walking silver-oak ridges between Chikmagalur and the Biligirirangana hills.',
    excerpt:
      'Indian specialty arabica grows inside living forests rather than exposed monocultures—a slower ripening rhythm that imparts unmistakable quiet depth.',
    author: 'Rohan Nambiar',
    authorRole: 'Green Coffee Buyer & Co-Founder',
    publishedDate: '08 October 2026',
    readTime: '7 min read',
    coverImage: assetUrl('images/journal-monsoon.jpg'),
    coverAlt: 'Close-up portrait of a coffee grower gently cradling freshly picked deep burgundy ripe coffee cherries in dawn light',
    pullQuote:
      'Under two tiers of native forest shade, cherry maturation stretches weeks longer—trading loud acidity for serene structural sweetness.',
    sections: [
      {
        heading: 'Coffee Inside the Canopy',
        paragraphs: [
          'At 6:15 AM in late winter, fog sits waist-deep between pepper-draped silver oaks on the upper ridges of Chikmagalur. Unlike sun-grown plantations elsewhere in the tropics, Southern India’s finest estates are polyculture sanctuaries: wild fig, rosewood, cardamom, and black pepper share soil and shade with SLN 795 and Selection 9 arabica trees.',
          'That filtered light slows photosynthesis. Cherries take longer to shift from olive green to deep wine-crimson, accumulating complex sucrose precursors alongside a gentle, rounded organic acid profile.',
        ],
      },
      {
        heading: 'Selective Picking and Patient Drying',
        paragraphs: [
          'True specialty quality is won or lost in the picker’s basket before a single bean ever reaches our roastery in Indiranagar. Across our partner blocks at Ratnagiri Crest and Kalledevarapura, harvesters make three to four selective passes over the same branch, gathering only cherries measuring above 21° Brix.',
          'Once pulped, parchment dries slowly on raised beds over sixteen to twenty-one days, turned hourly by hand during midday sun and covered against cool mountain mist at dusk. It is patient, unhurried work—and you taste every calm afternoon in the cup.',
        ],
        specBox: {
          label: 'FIELD HARVEST LOG — WESTERN GHATS',
          entries: [
            { key: 'Harvest Window', value: 'December – February' },
            { key: 'Elevation Band', value: '1,350 m – 1,550 m ASL' },
            { key: 'Canopy Shade', value: '45 – 60% Filtered Native Forest' },
            { key: 'Resting Moisture', value: '10.6 – 11.2% Target Parchment' },
          ],
        },
      },
    ],
    relatedProductSlugs: ['nocturne-reserve', 'monolith-estate', 'koraput-mist'],
  },
  {
    slug: 'ritual-of-resting-coffee',
    issueNumber: 'ISSUE 01 · ROASTERY NOTES',
    category: 'Culture & Ritual',
    title: 'The Quiet Necessity of Resting Freshly Roasted Coffee',
    subtitle: 'Why the finest cup is rarely brewed on the day the beans leave the cooling tray.',
    excerpt:
      'Freshness is not a race to zero hours. Allowing volatile gas to settle unlocks sweetness, balance, and textural grace.',
    author: 'Aarav Kulkarni',
    authorRole: 'Head Roaster & Sensory Director',
    publishedDate: '19 September 2026',
    readTime: '4 min read',
    coverImage: assetUrl('images/story-roastery.jpg'),
    coverAlt: 'Freshly roasted specialty coffee beans cooling in a dark cast-iron tray with subtle wisps of roast smoke',
    pullQuote:
      'Patience begins in the roastery before the canister is ever unsealed at home.',
    sections: [
      {
        heading: 'Degassing as Maturation',
        paragraphs: [
          'During roasting, Maillard and caramelization reactions generate significant carbon dioxide inside each porous bean structure. Brewed immediately after leaving our 12-kilogram cast-iron drum, that escaping gas repels water from the grounds, producing uneven extraction and sharp carbonic bite.',
          'Every SABLE lot is rested in sealed aroma-preserving hoppers for 48 to 72 hours prior to packaging, and stamped clearly with its roast date rather than an arbitrary distant expiry.',
        ],
      },
      {
        heading: 'Opening Windows by Roast Profile',
        paragraphs: [
          'For filter-roasted lighter coffees such as Solstice Washed and Vesper Natural, peak aromatic clarity opens around days 7 through 28 post-roast. For deeper espresso expressions like Nocturne Reserve and SABLE No. 01, resting 10 to 14 days yields velvety crema and seamless sweetness without channeling.',
          'Store your beans inside their opaque SABLE matte vessel away from stove heat and morning sunlight—never in the freezer for daily use—and grind only moments before water meets coffee.',
        ],
      },
    ],
    relatedProductSlugs: ['nocturne-reserve', 'sable-no-01', 'the-ritual-trio'],
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}
