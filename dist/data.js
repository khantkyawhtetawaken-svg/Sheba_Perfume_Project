window.SHEBA_ARCHIVE = {
  brandMotto: 'Where Every Fragrance Holds a Secret.',
  assetBaseUrl: '', // Set to Shopify CDN or custom CDN origin in the future
  integrations: {
    shopify: {
      enabled: false,
      storeDomain: '', // e.g. 'maison-sheba.myshopify.com'
      storefrontApiVersion: '2025-01',
    },
    crm: {
      enabled: false,
      provider: 'none', // e.g. 'klaviyo', 'hubspot', or 'custom'
      endpoint: '', // Always route via a server-side Vercel Function (/api/leads), never expose API keys here
    },
  },
  baseCurrency: 'AED',
  basePriceAED: 489,
  currencies: [
    { code: 'AED', country: 'United Arab Emirates', flag: 'ae', symbol: 'AED ', rate: 1 },
    { code: 'USD', country: 'United States', flag: 'us', symbol: '$', rate: 0.2723 },
    { code: 'GBP', country: 'United Kingdom', flag: 'gb', symbol: '£', rate: 0.214 },
    { code: 'EUR', country: 'France / Europe', flag: 'eu', symbol: '€', rate: 0.251 },
    { code: 'SAR', country: 'Saudi Arabia', flag: 'sa', symbol: 'SAR ', rate: 1.021 },
    { code: 'QAR', country: 'Qatar', flag: 'qa', symbol: 'QAR ', rate: 0.991 },
    { code: 'KWD', country: 'Kuwait', flag: 'kw', symbol: 'KWD ', rate: 0.0836 },
    { code: 'BHD', country: 'Bahrain', flag: 'bh', symbol: 'BHD ', rate: 0.1026 },
    { code: 'OMR', country: 'Oman', flag: 'om', symbol: 'OMR ', rate: 0.1048 },
    { code: 'EUR', country: 'Germany', flag: 'de', symbol: '€', rate: 0.251 },
    { code: 'EUR', country: 'Italy', flag: 'it', symbol: '€', rate: 0.251 },
    { code: 'EUR', country: 'Spain', flag: 'es', symbol: '€', rate: 0.251 },
    { code: 'EUR', country: 'Netherlands', flag: 'nl', symbol: '€', rate: 0.251 },
    { code: 'CHF', country: 'Switzerland', flag: 'ch', symbol: 'CHF ', rate: 0.24 },
    { code: 'CAD', country: 'Canada', flag: 'ca', symbol: 'CA$', rate: 0.381 },
    { code: 'AUD', country: 'Australia', flag: 'au', symbol: 'A$', rate: 0.419 },
    { code: 'NZD', country: 'New Zealand', flag: 'nz', symbol: 'NZ$', rate: 0.46 },
    { code: 'SGD', country: 'Singapore', flag: 'sg', symbol: 'S$', rate: 0.365 },
    { code: 'JPY', country: 'Japan', flag: 'jp', symbol: '¥', rate: 41.8 },
    { code: 'HKD', country: 'Hong Kong', flag: 'hk', symbol: 'HK$', rate: 2.12 },
    { code: 'CNY', country: 'China', flag: 'cn', symbol: '¥', rate: 1.97 },
    { code: 'INR', country: 'India', flag: 'in', symbol: '₹', rate: 23.0 },
    { code: 'PKR', country: 'Pakistan', flag: 'pk', symbol: 'PKR ', rate: 75.8 },
    { code: 'MYR', country: 'Malaysia', flag: 'my', symbol: 'RM ', rate: 1.21 },
    { code: 'TRY', country: 'Turkey', flag: 'tr', symbol: '₺', rate: 9.45 },
    { code: 'EGP', country: 'Egypt', flag: 'eg', symbol: 'EGP ', rate: 13.45 },
    { code: 'JOD', country: 'Jordan', flag: 'jo', symbol: 'JOD ', rate: 0.193 },
    { code: 'PLN', country: 'Poland', flag: 'pl', symbol: 'PLN ', rate: 1.08 },
    { code: 'SEK', country: 'Sweden', flag: 'se', symbol: 'SEK ', rate: 2.92 },
    { code: 'NOK', country: 'Norway', flag: 'no', symbol: 'NOK ', rate: 2.98 },
    { code: 'DKK', country: 'Denmark', flag: 'dk', symbol: 'DKK ', rate: 1.87 },
    { code: 'ZAR', country: 'South Africa', flag: 'za', symbol: 'R ', rate: 4.95 },
  ],
  banners: {
    heroWide: 'assets/brand/banners/sheba-hero-wide.jpg',
    shelfWide: 'assets/brand/banners/sheba-shelf-wide.jpg?v=2',
    heroPortrait: 'assets/brand/banners/sheba-hero-portrait.jpg',
    heroPortraitAlt: 'assets/brand/banners/sheba-hero-portrait-alt.jpg',
  },
  fragrances: [
    {
      slug: 'intrigue-pink',
      shelfMobile: 'assets/products/intrigue-pink/images/intrigue-pink-shelf-mobile.jpg',
      handle: 'intrigue-pink',
      sku: 'SHB-EDP-100-INT',
      collection: 'signature-collection',
      volumeMl: 100,
      commerce: {
        provider: 'shopify',
        productId: null,
        variantId: null,
        availableForSale: false,
        inventoryPolicy: 'waitlist',
      },
      crm: {
        listTag: 'waitlist-intrigue-pink',
        segment: 'signature-collection',
      },
      aliases: ['intrigue', 'garnet-veil'],
      key: 'intrigue',
      roman: 'I',
      index: '01',
      archiveNo: 'ARCHIVE NO. 02 · THE FORBIDDEN PORTRAIT',
      archiveSubtitle: 'The Princess He Loved Before They Met',
      name: 'Intrigue Pink',
      shortName: 'Intrigue',
      subtitle: 'Sweet · Spiced',
      characterLine: 'PINEAPPLE BRÛLÉE · TURMERIC · CINNAMON · BLACK PEPPER · VANILLA · CASHMERE · SANDALWOOD',
      shortNotes: 'Pineapple brûlée · Warm spices · Cashmere sandalwood',
      color: '#b76d8c',
      edition: 'Eau de Parfum · 100 ml · 3.4 fl. oz.',
      priceAED: 489,
      status: 'Sold out',
      tag: 'Some fragrances are noticed. This one is remembered.',
      signature: 'Leave Them Wondering.',
      worldTitle: 'The Gilded Palace',
      worldCaption: 'He fell in love with a woman he had never met.',
      worldPrompt: 'A secret palace',
      story:
        'It begins with temptation — golden pineapple brûlée, sweet and touched by fire. Then comes the unexpected: turmeric, cinnamon and black pepper bring warmth, mystery and an addictive edge. Finally, vanilla melts into cashmere and sandalwood, leaving a soft, sensual trail on the skin.',
      storyQuote: 'You may forget who entered the room first. You will remember who wore Intrigue.',
      worldStory:
        'Step into a secret royal archive of plum silk, gilded corridors and rose-pink crystal—a world built around fascination before the first encounter.',
      inspirationTitle: 'The Forbidden Portrait',
      inspiration:
        'Inspired by the ancient Arabian legend of Princess Badi’a al-Jamal and Prince Sayf al-Muluk from One Thousand and One Nights, where a portrait embroidered in gold upon royal silk awakens a fascination so powerful a prince journeys across distant kingdoms to find a woman he has never met.',
      presence: 'Magnetic. Distinctive. Impossible to ignore.',
      presenceStatement: 'It doesn’t ask for attention. It creates curiosity.',
      bestWorn: 'Late afternoon into evening. Elegant dinners, intimate encounters and nights meant to be remembered.',
      closingCadence: 'The pineapple catches attention. The spices make them curious. The warmth makes them stay.',
      personality: [
        ['Emotion', 'Fascination & desire'],
        ['Character', 'Magnetic, mysterious, confident'],
        ['Mood', 'Sensual, elegant, captivating'],
        ['Signature', 'Leave Them Wondering.'],
      ],
      storybook: {
        editionLabel: 'SHEBA — THE SECRET ARCHIVES · ARCHIVE NO. 02',
        title: 'The Forbidden Portrait',
        subtitle: 'The Princess He Loved Before They Met',
        openingLine: 'He fell in love with a woman he had never met.',
        pillars: [
          ['Beauty', 'An image powerful enough to capture someone’s imagination.'],
          ['Mystery', 'A woman whose identity remains beyond reach.'],
          ['Desire', 'The longing to discover someone never encountered.'],
          ['Memory', 'An image that cannot be forgotten.'],
        ],
        paragraphs: [
          'Long ago, in a world of golden palaces, distant kingdoms and secrets carried across the desert, there lived a princess named Badi’a al-Jamal. Her beauty was spoken of far beyond the walls of her kingdom, yet few had ever seen her.',
          'One day, a young prince named Sayf al-Muluk discovered her portrait, delicately embroidered in golden thread upon royal silk. He had never heard her voice. Never touched her hand. Never stood in her presence. And yet, something about her image stayed with him.',
          'It was not simply her beauty. It was the mystery of a woman he had never known, yet could not forget. Driven by an irresistible fascination, the prince began a journey across distant lands in search of the princess whose image had captured his imagination.',
          'Inspired by this ancient Arabian legend, Intrigue Pink tells the story of attraction, mystery and unforgettable desire. It begins with temptation: golden pineapple brûlée, sweet and touched by fire. Then comes the unexpected: turmeric, cinnamon and black pepper, reminiscent of precious spices carried along ancient trade routes. Finally, vanilla melts into cashmere and sandalwood, leaving a soft, intimate trail upon the skin.',
          'A presence imagined. A desire awakened. A memory that refuses to disappear. For some encounters begin long before two people meet—and some impressions remain long after they are gone.',
        ],
        bookSpecs: '8-PAGE MINIATURE ARCHIVE BOOK · ROYAL PLUM & GOLD FOIL · FINE IVORY PAPER',
        disclaimer:
          'An original SHEBA fictional fragrance narrative inspired by the traditional literary legend of Badi’a al-Jamal and Sayf al-Muluk.',
      },
      muse: {
        name: 'Soraya',
        role: 'The Unforgettable Enchantress',
        portrait: 'assets/products/intrigue-pink/images/intrigue-pink-muse-portrait.jpg',
        sheet: 'assets/products/intrigue-pink/images/intrigue-pink-muse-sheet.jpg',
        quote: 'She does not seek admiration. She inspires curiosity.',
      },
      symbol: {
        name: 'The Forbidden Portrait',
        image: 'assets/products/intrigue-pink/images/intrigue-pink-symbol.png',
        scene: 'assets/products/intrigue-pink/images/intrigue-pink-symbol-scene.jpg',
        story:
          'A gold-embroidered portrait of a mysterious princess on royal silk—partially concealed so the viewer imagines her beauty rather than seeing everything.',
      },
      totem: {
        name: 'The Hummingbird',
        sprite: 'assets/products/intrigue-pink/images/intrigue-pink-totem-sprite.png',
        scene: 'assets/products/intrigue-pink/images/intrigue-pink-totem-scene.jpg',
        alt: 'assets/products/intrigue-pink/images/intrigue-pink-totem-alt.png',
        story: 'A flash of iridescent crimson through palace lattice windows—fleeting, luminous, impossible to forget.',
      },
      acts: [
        {
          roman: 'I',
          title: 'The Temptation',
          phase: 'Chapter I',
          notes: 'Pineapple Brûlée',
          detail:
            'Golden. Caramelised. Irresistible. The moment the prince first discovers the princess’s portrait—a sudden fascination before a single word is spoken.',
          image: 'assets/products/intrigue-pink/images/intrigue-pink-note-01.png?v=2',
          imageAlt: 'Golden brûlée pineapple resting on rose silk',
        },
        {
          roman: 'II',
          title: 'The Pursuit',
          phase: 'Chapter II · The Intrigue',
          notes: 'Turmeric · Cinnamon · Black Pepper',
          detail:
            'Warm. Mysterious. Unexpected. The journey across distant kingdoms, following the mystery of a woman who cannot be forgotten.',
          image: 'assets/products/intrigue-pink/images/intrigue-pink-note-02.png',
          imageAlt: 'Turmeric, cinnamon, and black pepper arranged on plum silk',
        },
        {
          roman: 'III',
          title: 'The Memory',
          phase: 'Chapter III',
          notes: 'Vanilla · Cashmere · Sandalwood',
          detail:
            'Soft. Sensual. Lingering. The warmth of a presence that stays in the imagination, even after the moment has passed.',
          image: 'assets/products/intrigue-pink/images/intrigue-pink-note-03.png',
          imageAlt: 'Golden amber resin and sandalwood',
        },
      ],
      environments: [
        { title: 'Master Palace Hall', src: 'assets/products/intrigue-pink/images/intrigue-pink-env-00.jpg' },
        { title: 'The Forbidden Portrait Wall', src: 'assets/products/intrigue-pink/images/intrigue-pink-env-01.jpg' },
        { title: 'The Royal Window', src: 'assets/products/intrigue-pink/images/intrigue-pink-env-02.jpg' },
        { title: 'The Archive Corridor', src: 'assets/products/intrigue-pink/images/intrigue-pink-env-03.jpg' },
        { title: 'The Royal Entrance', src: 'assets/products/intrigue-pink/images/intrigue-pink-env-04.jpg' },
      ],
      gallery: [
        { label: 'Crystal Flacon', src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-hero.jpg' },
        { label: 'With Ingredients', src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-spices.jpg' },
        { label: 'Reflection', src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-reflection.jpg' },
        { label: 'Desert Sunset', src: 'assets/products/intrigue-pink/images/intrigue-pink-editorial-01.jpg' },
        { label: 'Rose Plinth', src: 'assets/products/intrigue-pink/images/intrigue-pink-editorial-02.jpg' },
        { label: 'Outer Presentation', src: 'assets/products/intrigue-pink/images/intrigue-pink-box-outer-studio.jpg' },
        { label: 'Open Coffret', src: 'assets/products/intrigue-pink/images/intrigue-pink-box-open-scene.jpg' },
      ],
      unboxing: [
        {
          step: '01',
          short: 'Outer Box',
          title: 'The anticipation.',
          desc: 'Embossed royal-plum leather-grain carton stamped in gold foil with the monogram of Maison Sheba.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-box-outer-scene.jpg',
        },
        {
          step: '02',
          short: 'Inner Sleeve',
          title: 'The veil lifts.',
          desc: 'Slip away the outer sleeve to reveal the sculpted inner sanctuary cradling the crystal flacon.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-box-inner-scene.jpg',
        },
        {
          step: '03',
          short: 'Open Coffret',
          title: 'The unveiling.',
          desc: 'Framed in tonal velvet above a brushed gold plinth, Intrigue Pink rests like a palace archive treasure.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-box-open-scene.jpg',
        },
        {
          step: '04',
          short: 'The Flacon',
          title: 'Rose-pink crystal.',
          desc: 'Fluted architectural glass crowned with a faceted sphere cap and gold collar engraved SHEBA.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-hero.jpg',
        },
        {
          step: '05',
          short: 'The Light',
          title: 'Sculptural symmetry.',
          desc: 'Every vertical rib catches the light from gilded base to crystal crown.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-reflection.jpg',
        },
        {
          step: '06',
          short: 'The Accord',
          title: 'The composition revealed.',
          desc: 'Caramelised pineapple brûlée, warm spices, vanilla bean and dark resinous woods.',
          src: 'assets/products/intrigue-pink/images/intrigue-pink-bottle-spices.jpg',
        },
      ],
      visuals: [
        { title: 'Soraya in the Gilded Palace Library', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-01.jpg' },
        { title: 'Palace of Scent', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-02.jpg' },
        { title: 'Golden Arabian Vanity', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-03.jpg' },
        { title: 'Inside the Palace Boudoir', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-04.jpg' },
        { title: 'Palace of Gold', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-05.jpg' },
        { title: 'Opulent Boudoir Still Life', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-06.jpg' },
        { title: 'Intrigue at Golden Hour', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-07.jpg' },
        { title: 'Golden Hour Palace Reverie', src: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-08.jpg' },
      ],
      carouselVideo: {
        desktop: 'assets/products/intrigue-pink/media/intrigue-pink-curiosity-desktop.mp4',
        mobile: 'assets/products/intrigue-pink/media/intrigue-pink-curiosity-mobile.mp4',
        poster: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-01.jpg',
      },
      films: [
        {
          title: 'Chapter I — Intrigue Campaign Film',
          src: 'assets/products/intrigue-pink/media/intrigue-pink-film-01.mp4',
          poster: 'assets/products/intrigue-pink/images/intrigue-pink-campaign-01.jpg',
        },
      ],
    },
    {
      slug: 'dynasty-green',
      shelfMobile: 'assets/products/dynasty-green/images/dynasty-green-shelf-mobile.jpg',
      handle: 'dynasty-green',
      sku: 'SHB-EDP-100-DYN',
      collection: 'signature-collection',
      volumeMl: 100,
      commerce: {
        provider: 'shopify',
        productId: null,
        variantId: null,
        availableForSale: false,
        inventoryPolicy: 'waitlist',
      },
      crm: {
        listTag: 'waitlist-dynasty-green',
        segment: 'signature-collection',
      },
      aliases: ['dynasty', 'moonlit-reverie'],
      key: 'dynasty',
      roman: 'II',
      index: '02',
      archiveNo: 'SIGNATURE COLLECTION · CHAPTER II',
      archiveSubtitle: 'Fresh. Polished. Timeless.',
      name: 'Dynasty Green',
      shortName: 'Dynasty',
      subtitle: 'Crisp · Luminous',
      characterLine: 'BERGAMOT · LEMON · AQUATIC NOTES · LILY · WHITE MUSK',
      shortNotes: 'Bergamot · Aquatic lily · White musk',
      color: '#8c9f63',
      edition: 'Eau de Parfum · 100 ml · 3.4 fl. oz.',
      priceAED: 489,
      status: 'Sold out',
      tag: 'Some inherit a name. Others create one.',
      signature: 'Outlive Trends.',
      worldTitle: 'The Golden Garden',
      worldCaption: 'Dynasty doesn’t follow trends. It outlives them.',
      worldPrompt: 'A golden garden',
      story:
        'It begins with light — crisp bergamot and lemon, fresh and effortlessly refined. Aquatic notes and lily bring a clean, luminous elegance, while white musk settles softly onto the skin. Fresh. Polished. Timeless.',
      storyQuote: 'Dynasty doesn’t follow trends. It outlives them.',
      worldStory:
        'Beyond the wrought-iron garden gates, green crystal, sunlit marble fountains and golden light reveal a sovereign world waiting to be discovered.',
      inspirationTitle: 'The Golden Key',
      inspiration:
        'A jeweled golden key set with peridot and pearls unlocks the gates to the royal garden—a sanctuary of fountains, sunlit walkways, and quiet authority that endures beyond every passing season.',
      presence: 'Understated, yet unmistakable.',
      presenceStatement: 'It doesn’t demand attention. It naturally commands it.',
      bestWorn: 'From morning to evening. Business, travel, warm days and effortless everyday elegance.',
      closingCadence: 'Fresh enough for every day. Distinctive enough to be remembered.',
      personality: [
        ['Character', 'Fresh, polished, timeless'],
        ['Presence', 'Understated, yet unmistakable'],
        ['Poise', 'Naturally commands attention'],
        ['Legacy', 'Outlives every trend'],
      ],
      muse: {
        name: 'Sheba',
        role: 'Sovereign of the Golden Garden',
        portrait: 'assets/products/dynasty-green/images/dynasty-green-muse-portrait.jpg',
        sheet: 'assets/products/dynasty-green/images/dynasty-green-muse-sheet.jpg',
        quote: 'Some inherit a name. Others create one.',
      },
      symbol: {
        name: 'The Golden Key',
        image: 'assets/products/dynasty-green/images/dynasty-green-symbol.png',
        scene: 'assets/products/dynasty-green/images/dynasty-green-symbol-scene.jpg',
        story:
          'A golden key opens the gates to a palace garden of marble fountains, shaded walkways and emerald crystal.',
      },
      totem: {
        name: 'Fireflies & Butterfly',
        sprite: 'assets/products/dynasty-green/images/dynasty-green-totem-sprite.png',
        scene: 'assets/products/dynasty-green/images/dynasty-green-totem-scene.jpg',
        alt: 'assets/products/dynasty-green/images/dynasty-green-totem-alt.jpg',
        story: 'Golden fireflies over dusk water and emerald-winged butterflies drifting through citrus groves.',
      },
      acts: [
        {
          roman: 'I',
          title: 'The First Impression',
          phase: 'Opening',
          notes: 'Bergamot · Lemon',
          detail: 'Bright, crisp and effortlessly fresh — sunlit citrus opening with polished clarity.',
          image: 'assets/products/dynasty-green/images/dynasty-green-note-01.png',
          imageAlt: 'Moonlit bergamot and lemon resting on veined marble',
        },
        {
          roman: 'II',
          title: 'The Signature',
          phase: 'Heart',
          notes: 'Aquatic Notes · Lily',
          detail: 'Clean, luminous and refined — cool courtyard fountains meeting soft ivory lily.',
          image: 'assets/products/dynasty-green/images/dynasty-green-note-02.png',
          imageAlt: 'Soft silk ribbons, botanical woods and creamy accords',
        },
        {
          roman: 'III',
          title: 'The Legacy',
          phase: 'Drydown',
          notes: 'White Musk',
          detail: 'Soft, sensual and close to the skin — a quiet, unmistakable elegance that lasts.',
          image: 'assets/products/dynasty-green/images/dynasty-green-note-03.png',
          imageAlt: 'Antique bronze incense bowl with delicate curling mist',
        },
      ],
      environments: [
        { title: 'Master Garden Pavilion', src: 'assets/products/dynasty-green/images/dynasty-green-env-00.jpg' },
        { title: 'Royal Garden Entrance', src: 'assets/products/dynasty-green/images/dynasty-green-env-01.jpg' },
        { title: 'Fountain Courtyard', src: 'assets/products/dynasty-green/images/dynasty-green-env-02.jpg' },
        { title: 'Flowering Garden Walkway', src: 'assets/products/dynasty-green/images/dynasty-green-env-03.jpg' },
        { title: 'Gates Toward the Horizon', src: 'assets/products/dynasty-green/images/dynasty-green-env-04.jpg' },
      ],
      gallery: [
        { label: 'Crystal Flacon', src: 'assets/products/dynasty-green/images/dynasty-green-bottle-hero.jpg' },
        { label: 'With Ingredients', src: 'assets/products/dynasty-green/images/dynasty-green-bottle-spices.jpg' },
        { label: 'Reflection', src: 'assets/products/dynasty-green/images/dynasty-green-bottle-reflection.jpg' },
        { label: 'Atmospheric Light', src: 'assets/products/dynasty-green/images/dynasty-green-editorial-01.jpg' },
        { label: 'Outer Presentation', src: 'assets/products/dynasty-green/images/dynasty-green-box-outer-studio.jpg' },
        { label: 'Inner Sleeve', src: 'assets/products/dynasty-green/images/dynasty-green-box-inner-studio.jpg' },
        { label: 'Open Coffret', src: 'assets/products/dynasty-green/images/dynasty-green-box-open-scene.jpg' },
      ],
      unboxing: [
        {
          step: '01',
          short: 'Outer Box',
          title: 'The anticipation.',
          desc: 'Olive-emerald embossed presentation box accented with fine gold foil lettering.',
          src: 'assets/products/dynasty-green/images/dynasty-green-box-outer-scene.jpg',
        },
        {
          step: '02',
          short: 'Inner Sleeve',
          title: 'The veil lifts.',
          desc: 'A tailored inner case reveals the architectural silhouette of Dynasty Green.',
          src: 'assets/products/dynasty-green/images/dynasty-green-box-inner-scene.jpg',
        },
        {
          step: '03',
          short: 'Open Coffret',
          title: 'The unveiling.',
          desc: 'Set into deep botanical velvet atop a solid gold base, framed for display.',
          src: 'assets/products/dynasty-green/images/dynasty-green-box-open-scene.jpg',
        },
        {
          step: '04',
          short: 'The Flacon',
          title: 'Peridot-green crystal.',
          desc: 'Sculpted fluted crystal reflecting sunlit greenery through every facet.',
          src: 'assets/products/dynasty-green/images/dynasty-green-bottle-hero.jpg',
        },
        {
          step: '05',
          short: 'The Light',
          title: 'Crisp clarity.',
          desc: 'Luminous reflections echoing sunlit marble courtyards and clear fountain water.',
          src: 'assets/products/dynasty-green/images/dynasty-green-bottle-reflection.jpg',
        },
        {
          step: '06',
          short: 'The Accord',
          title: 'The composition revealed.',
          desc: 'Bright citrus zest, aquatic freshness, lily petals and skin-soft white musk.',
          src: 'assets/products/dynasty-green/images/dynasty-green-bottle-spices.jpg',
        },
      ],
      visuals: [
        { title: 'Dynasty in the Golden Garden', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-01.jpg' },
        { title: 'In the Emerald Palace', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-02.jpg' },
        { title: 'Golden Midnight Garden', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-03.jpg' },
        { title: 'Moonlit Perfume Portrait', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-04.jpg' },
        { title: 'Dynasty at Golden Hour', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-05.jpg' },
        { title: 'Golden Palace Still Life', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-06.jpg' },
        { title: 'Perfume & Jeweled Key', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-07.jpg' },
        { title: 'Palace Garden Fountain', src: 'assets/products/dynasty-green/images/dynasty-green-campaign-08.jpg' },
      ],
      carouselVideo: {
        desktop: 'assets/products/dynasty-green/media/dynasty-green-film-02.mp4',
        mobile: 'assets/products/dynasty-green/media/dynasty-green-film-02.mp4',
        poster: 'assets/products/dynasty-green/images/dynasty-green-campaign-01.jpg',
      },
      films: [
        {
          title: 'Chapter II — Dynasty Campaign Film',
          src: 'assets/products/dynasty-green/media/dynasty-green-film-01.mp4',
          poster: 'assets/products/dynasty-green/images/dynasty-green-campaign-01.jpg',
        },
      ],
    },
    {
      slug: 'intense-gold',
      shelfMobile: 'assets/products/intense-gold/images/intense-gold-shelf-mobile.jpg',
      handle: 'intense-gold',
      sku: 'SHB-EDP-100-INS',
      collection: 'signature-collection',
      volumeMl: 100,
      commerce: {
        provider: 'shopify',
        productId: null,
        variantId: null,
        availableForSale: false,
        inventoryPolicy: 'waitlist',
      },
      crm: {
        listTag: 'waitlist-intense-gold',
        segment: 'signature-collection',
      },
      aliases: ['intense', 'ivory-mirage'],
      key: 'intense',
      roman: 'III',
      index: '03',
      archiveNo: 'SIGNATURE COLLECTION · CHAPTER III',
      archiveSubtitle: 'Not Made to Blend In.',
      name: 'Intense Gold',
      shortName: 'Intense',
      subtitle: 'Oud · Amber',
      characterLine: 'OUD · AMBER · SANDALWOOD · VANILLA',
      shortNotes: 'Oud · Golden amber · Sandalwood · Vanilla',
      color: '#c5a06b',
      edition: 'Eau de Parfum · 100 ml · 3.4 fl. oz.',
      priceAED: 489,
      status: 'Sold out',
      tag: 'Not made to blend in. Made to leave an impression.',
      signature: 'Leave Them With Intense.',
      worldTitle: 'The Nile at Sunset',
      worldCaption: 'Intense doesn’t enter quietly. It leaves a trace.',
      worldPrompt: 'Sunset on the Nile',
      story:
        'It begins with confidence — bold, refined and impossible to overlook. As the fragrance develops, its deeper character reveals itself, becoming warmer, richer and more sensual on the skin.',
      storyQuote: 'Intense doesn’t enter quietly. It leaves a trace.',
      worldStory:
        'The sun slips over the Nile. Molten gold warms the river horizon, and a luminous ceremonial chapter begins.',
      inspirationTitle: 'The Scarab',
      inspiration:
        'Crowned with a faceted amber gemstone and traced in filigree gold, the Scarab accompanies a sovereign arrival along the Nile—an emblem of transformation, radiance, and unmistakable command.',
      presence: 'Powerful. Sophisticated. Unforgettable.',
      presenceStatement: 'It doesn’t seek attention. It holds it.',
      bestWorn:
        'From late afternoon into the night. Business dinners, special occasions, dates and moments when you want your presence to be felt.',
      closingCadence: 'Arrive with confidence. Leave them with Intense.',
      personality: [
        ['Impact', 'Bold & captivating'],
        ['Presence', 'Powerful, sophisticated, unforgettable'],
        ['Authority', 'Does not seek attention—holds it'],
        ['Trace', 'Warm, rich and lingering'],
      ],
      muse: {
        name: 'Amara',
        role: 'Sovereign of the Golden Nile',
        portrait: 'assets/products/intense-gold/images/intense-gold-muse-portrait.jpg?v=3',
        sheet: 'assets/products/intense-gold/images/intense-gold-muse-sheet.jpg',
        quote: 'Intense doesn’t enter quietly. It leaves a trace.',
      },
      symbol: {
        name: 'The Scarab',
        image: 'assets/products/intense-gold/images/intense-gold-symbol.png',
        scene: 'assets/products/intense-gold/images/intense-gold-symbol-scene.jpg',
        story:
          'The scarab accompanies a royal arrival on the Nile, where the evening light turns the river and colonnades to molten gold.',
      },
      totem: {
        name: 'The Ciconia Bird',
        sprite: 'assets/products/intense-gold/images/intense-gold-totem-sprite.png',
        scene: 'assets/products/intense-gold/images/intense-gold-totem-scene.jpg',
        alt: 'assets/products/intense-gold/images/intense-gold-totem-alt.png',
        story: 'Graceful silhouettes gliding across gilded water as ceremonial braziers awaken along the landing.',
      },
      acts: [
        {
          roman: 'I',
          title: 'The Impact',
          phase: 'Opening',
          notes: 'Oud · Amber · Sandalwood · Vanilla',
          detail: 'Bold and captivating. An opening that immediately draws attention.',
          image: 'assets/products/intense-gold/images/intense-gold-note-01.png?v=2',
          imageAlt: 'Dark oud wood with rising incense smoke and obsidian amber crystal',
        },
        {
          roman: 'II',
          title: 'The Depth',
          phase: 'Evolution',
          notes: 'Rich & Evolving Character',
          detail: 'Rich and evolving. A deeper, warmer character that reveals itself slowly on the skin.',
          image: 'assets/products/intense-gold/images/intense-gold-note-02.png',
          imageAlt: 'Moonlit white lilies beside carved marble',
        },
        {
          roman: 'III',
          title: 'The Trace',
          phase: 'Drydown',
          notes: 'Warm Woods · Velvet Vanilla',
          detail: 'Warm and lingering. The part they remember after you’ve gone.',
          image: 'assets/products/intense-gold/images/intense-gold-note-03.png',
          imageAlt: 'Vanilla pods and sandalwood resting on plum silk',
        },
      ],
      environments: [
        { title: 'The Royal Nile Arrival', src: 'assets/products/intense-gold/images/intense-gold-env-00.jpg' },
        { title: 'River Approach', src: 'assets/products/intense-gold/images/intense-gold-env-01.jpg' },
        { title: 'The Royal Landing', src: 'assets/products/intense-gold/images/intense-gold-env-02.jpg' },
        { title: 'The Ceremonial Deck', src: 'assets/products/intense-gold/images/intense-gold-env-03.jpg' },
        { title: 'Canopied Arrival Pavilion', src: 'assets/products/intense-gold/images/intense-gold-env-04.jpg' },
      ],
      gallery: [
        { label: 'Crystal Flacon', src: 'assets/products/intense-gold/images/intense-gold-bottle-hero.jpg' },
        { label: 'With Ingredients', src: 'assets/products/intense-gold/images/intense-gold-bottle-spices.jpg' },
        { label: 'Editorial Hold', src: 'assets/products/intense-gold/images/intense-gold-editorial-01.jpg' },
        { label: 'Dusk Dunes', src: 'assets/products/intense-gold/images/intense-gold-editorial-02.jpg' },
        { label: 'Amara Portrait', src: 'assets/products/intense-gold/images/intense-gold-muse-portrait.jpg?v=3' },
        { label: 'Outer Presentation', src: 'assets/products/intense-gold/images/intense-gold-box-outer-studio.jpg' },
        { label: 'Open Coffret', src: 'assets/products/intense-gold/images/intense-gold-box-open-scene.jpg' },
      ],
      unboxing: [
        {
          step: '01',
          short: 'Outer Box',
          title: 'The anticipation.',
          desc: 'Deep royal-plum textured coffret embossed with the interlocking Sheba monogram.',
          src: 'assets/products/intense-gold/images/intense-gold-box-outer-scene.jpg',
        },
        {
          step: '02',
          short: 'Inner Sleeve',
          title: 'The veil lifts.',
          desc: 'Candlelight catches the gold base as the inner chamber slides free.',
          src: 'assets/products/intense-gold/images/intense-gold-box-inner-scene.jpg',
        },
        {
          step: '03',
          short: 'Open Coffret',
          title: 'The unveiling.',
          desc: 'Nestled in velvet amid brass lanterns, Intense Gold glows like amber in dusk light.',
          src: 'assets/products/intense-gold/images/intense-gold-box-open-scene.jpg',
        },
        {
          step: '04',
          short: 'The Flacon',
          title: 'Amber-gold crystal.',
          desc: 'Warm golden juice refracted through sculptural fluted glass and faceted stopper.',
          src: 'assets/products/intense-gold/images/intense-gold-bottle-hero.jpg',
        },
        {
          step: '05',
          short: 'The Light',
          title: 'Radiant poise.',
          desc: 'A heavy architectural presence designed to catch sunset reflections.',
          src: 'assets/products/intense-gold/images/intense-gold-bottle-reflection.jpg',
        },
        {
          step: '06',
          short: 'The Accord',
          title: 'The composition revealed.',
          desc: 'Precious oud, molten amber, creamy sandalwood and dark vanilla.',
          src: 'assets/products/intense-gold/images/intense-gold-bottle-spices.jpg',
        },
      ],
      visuals: [
        { title: 'Intense by the Nile at Sunset', src: 'assets/products/intense-gold/images/intense-gold-campaign-01.jpg' },
        { title: 'Golden Scarab Vanity', src: 'assets/products/intense-gold/images/intense-gold-campaign-02.jpg' },
        { title: 'Amara Vanity Portrait', src: 'assets/products/intense-gold/images/intense-gold-campaign-03.jpg' },
        { title: 'Golden Palace Bath', src: 'assets/products/intense-gold/images/intense-gold-campaign-04.jpg' },
        { title: 'Golden Nile Reverie', src: 'assets/products/intense-gold/images/intense-gold-campaign-05.jpg' },
        { title: 'Gilded Palace at Sunset', src: 'assets/products/intense-gold/images/intense-gold-campaign-06.jpg' },
        { title: 'Egyptian Sunset Luxury', src: 'assets/products/intense-gold/images/intense-gold-campaign-07.jpg' },
        { title: 'Golden Nile Sunset Barge', src: 'assets/products/intense-gold/images/intense-gold-campaign-08.jpg' },
      ],
      films: [
        {
          title: 'Chapter III — Intense Film I',
          src: 'assets/products/intense-gold/media/intense-gold-film-01.mp4',
          poster: 'assets/products/intense-gold/images/intense-gold-campaign-01.jpg',
        },
        {
          title: 'Chapter III — Intense Film II',
          src: 'assets/products/intense-gold/media/intense-gold-film-02.mp4',
          poster: 'assets/products/intense-gold/images/intense-gold-campaign-08.jpg',
        },
      ],
    },
    {
      slug: 'enigma-peach',
      shelfMobile: 'assets/products/enigma-peach/images/enigma-peach-shelf-mobile.jpg',
      handle: 'enigma-peach',
      sku: 'SHB-EDP-100-ENG',
      collection: 'signature-collection',
      volumeMl: 100,
      commerce: {
        provider: 'shopify',
        productId: null,
        variantId: null,
        availableForSale: false,
        inventoryPolicy: 'waitlist',
      },
      crm: {
        listTag: 'waitlist-enigma-peach',
        segment: 'signature-collection',
      },
      aliases: ['enigma', 'enigma-brown', 'velvet-nocturne'],
      key: 'enigma',
      roman: 'IV',
      index: '04',
      archiveNo: 'SIGNATURE COLLECTION · CHAPTER IV',
      archiveSubtitle: 'Ancient in Soul. Modern in Presence.',
      name: 'Enigma Peach',
      shortName: 'Enigma',
      subtitle: 'Smoky · Incense',
      characterLine: 'FRANKINCENSE · MYRRH · BAKHOOR · SANDALWOOD · BURNED WOODS',
      shortNotes: 'Frankincense · Bakhoor · Burned woods',
      color: '#aa7a60',
      edition: 'Eau de Parfum · 100 ml · 3.4 fl. oz.',
      priceAED: 489,
      status: 'Sold out',
      tag: 'Some mysteries are not meant to be solved. Only experienced.',
      signature: 'Feel It In The Room.',
      worldTitle: 'The Candlelit Salon',
      worldCaption: 'Enigma doesn’t reveal itself all at once. That’s the mystery.',
      worldPrompt: 'A candlelit salon',
      story:
        'It begins with smoke — deep, warm and hypnotic. Frankincense and myrrh meet the richness of bakhoor, while sandalwood and burned woods create a sensual, lingering depth. Ancient in soul. Modern in presence.',
      storyQuote: 'Enigma doesn’t reveal itself all at once. That’s the mystery.',
      worldStory:
        'Candlelight, draped champagne silk and the hushed intimacy of a baroque dressing salon. Some mysteries are meant to linger.',
      inspirationTitle: 'The Golden Ring',
      inspiration:
        'Set with champagne and smoky stones in baroque filigree, the Golden Ring gleams in a candlelit dressing alcove—an invitation into an evening that reveals itself only slowly after dark.',
      presence: 'Mysterious. Deep. Magnetic.',
      presenceStatement: 'You don’t just notice Enigma. You feel it in the room.',
      bestWorn: 'Evening into night. Intimate dinners, special occasions and moments meant to leave an impression.',
      closingCadence: 'The smoke draws them in. The mystery makes them stay.',
      personality: [
        ['Soul', 'Ancient in soul, modern in presence'],
        ['Character', 'Mysterious, deep, magnetic'],
        ['Aura', 'Felt across the entire room'],
        ['Trail', 'Smoky, enveloping, Arabian'],
      ],
      muse: {
        name: 'Aleksa',
        role: 'Hostess of the Baroque Salon',
        portrait: 'assets/products/enigma-peach/images/enigma-peach-muse-portrait.jpg?v=2',
        sheet: 'assets/products/enigma-peach/images/enigma-peach-muse-sheet.jpg',
        quote: 'Enigma doesn’t reveal itself all at once. That’s the mystery.',
      },
      symbol: {
        name: 'The Golden Ring',
        image: 'assets/products/enigma-peach/images/enigma-peach-symbol.png',
        scene: 'assets/products/enigma-peach/images/enigma-peach-symbol-scene.jpg',
        story:
          'A ring glints in a candlelit dressing salon amid folds of champagne satin, smoky incense and deep plum velvet.',
      },
      totem: {
        name: 'The Silk Moth',
        sprite: 'assets/products/enigma-peach/images/enigma-peach-totem-sprite.png',
        scene: 'assets/products/enigma-peach/images/enigma-peach-totem-scene.png',
        alt: 'assets/products/enigma-peach/images/enigma-peach-totem-sprite.png',
        story: 'Velvet-winged and drawn to candlelight—a nocturnal creature of quiet magnetism.',
      },
      acts: [
        {
          roman: 'I',
          title: 'The Awakening',
          phase: 'Opening',
          notes: 'Frankincense · Myrrh',
          detail: 'Mystical, warm and captivating — deep resin embers rising in hypnotic smoke.',
          image: 'assets/products/enigma-peach/images/enigma-peach-note-01.png',
          imageAlt: 'Frankincense resin and glowing ember in an antique brass censer',
        },
        {
          roman: 'II',
          title: 'The Mystery',
          phase: 'Heart',
          notes: 'Bakhoor · Sandalwood',
          detail: 'Rich, enveloping and unmistakably Arabian — silk mist layered with sacred bakhoor.',
          image: 'assets/products/enigma-peach/images/enigma-peach-note-02.png',
          imageAlt: 'Ivory silk draped in moonlit mist',
        },
        {
          roman: 'III',
          title: 'The Trace',
          phase: 'Drydown',
          notes: 'Burned Woods',
          detail: 'Smoky, sensual and lingering — sandalwood, amber and fading embers long into the night.',
          image: 'assets/products/enigma-peach/images/enigma-peach-note-03.png',
          imageAlt: 'Sandalwood, glowing amber resin and fading embers',
        },
      ],
      environments: [
        { title: 'The Master Suite', src: 'assets/products/enigma-peach/images/enigma-peach-env-00.jpg' },
        { title: 'Plum Salon & Dressing Alcove', src: 'assets/products/enigma-peach/images/enigma-peach-env-01.jpg' },
        { title: 'Opulent Passage', src: 'assets/products/enigma-peach/images/enigma-peach-env-02.jpg' },
        { title: 'Plum-Gold Dressing Salon', src: 'assets/products/enigma-peach/images/enigma-peach-env-03.jpg' },
        { title: 'The Veiled Window Boudoir', src: 'assets/products/enigma-peach/images/enigma-peach-env-04.jpg' },
      ],
      gallery: [
        { label: 'Crystal Flacon', src: 'assets/products/enigma-peach/images/enigma-peach-bottle-hero.jpg' },
        { label: 'With Ingredients', src: 'assets/products/enigma-peach/images/enigma-peach-bottle-spices.jpg' },
        { label: 'Reflection', src: 'assets/products/enigma-peach/images/enigma-peach-bottle-reflection.jpg' },
        { label: 'Baroque Salon', src: 'assets/products/enigma-peach/images/enigma-peach-editorial-01.jpg' },
        { label: 'Outer Presentation', src: 'assets/products/enigma-peach/images/enigma-peach-box-outer-studio.jpg' },
        { label: 'Inner Sleeve', src: 'assets/products/enigma-peach/images/enigma-peach-box-inner-studio.jpg' },
        { label: 'Open Coffret', src: 'assets/products/enigma-peach/images/enigma-peach-box-open-scene.jpg' },
      ],
      unboxing: [
        {
          step: '01',
          short: 'Outer Box',
          title: 'The anticipation.',
          desc: 'Deep bronze-mahogany embossed carton stamped in champagne gold foil.',
          src: 'assets/products/enigma-peach/images/enigma-peach-box-outer-scene.jpg',
        },
        {
          step: '02',
          short: 'Inner Sleeve',
          title: 'The veil lifts.',
          desc: 'Smoke drifts from brass censers as the inner sanctuary emerges.',
          src: 'assets/products/enigma-peach/images/enigma-peach-box-inner-scene.jpg',
        },
        {
          step: '03',
          short: 'Open Coffret',
          title: 'The unveiling.',
          desc: 'Framed in espresso-brown velvet above a brushed gold plinth, revealing peach-rose crystal.',
          src: 'assets/products/enigma-peach/images/enigma-peach-box-open-scene.jpg',
        },
        {
          step: '04',
          short: 'The Flacon',
          title: 'Champagne-peach crystal.',
          desc: 'Warm fluted crystal reflecting candlelight through every carved rib.',
          src: 'assets/products/enigma-peach/images/enigma-peach-bottle-hero.jpg',
        },
        {
          step: '05',
          short: 'The Light',
          title: 'Nocturnal glow.',
          desc: 'Polished gold collar and multifaceted crystal stopper designed to hold evening light.',
          src: 'assets/products/enigma-peach/images/enigma-peach-bottle-reflection.jpg',
        },
        {
          step: '06',
          short: 'The Accord',
          title: 'The composition revealed.',
          desc: 'Sacred frankincense, myrrh, bakhoor smoke, sandalwood and dark embers.',
          src: 'assets/products/enigma-peach/images/enigma-peach-bottle-spices.jpg',
        },
      ],
      visuals: [
        { title: 'Opulent Vanity Still Life', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-01.jpg' },
        { title: 'Baroque Perfume Elegance', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-02.jpg' },
        { title: 'Golden Vanity Portrait', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-03.jpg' },
        { title: 'Aleksa Perfume Portrait', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-04.jpg' },
        { title: 'Velvet Ritual', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-05.jpg' },
        { title: 'Golden Bath Ritual', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-06.jpg' },
        { title: 'Embroidered Portrait', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-07.jpg' },
        { title: 'Enigma at Sunset', src: 'assets/products/enigma-peach/images/enigma-peach-campaign-08.jpg' },
      ],
      films: [],
    },
  ],

  productUrl(fragrance) {
    return `product.html?fragrance=${encodeURIComponent(fragrance.slug)}`;
  },

  findBySlug(rawSlug) {
    if (!rawSlug) return null;
    const s = String(rawSlug).trim().toLowerCase();
    return (
      this.fragrances.find(
        (f) => f.slug === s || f.key === s || (f.aliases && f.aliases.includes(s))
      ) || null
    );
  },

  getSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem('sheba-saved') || '[]');
      if (!Array.isArray(parsed)) return [];
      const normalized = [];
      for (const item of parsed) {
        const match = this.findBySlug(item);
        if (match && !normalized.includes(match.slug)) normalized.push(match.slug);
      }
      return normalized;
    } catch {
      return [];
    }
  },

  setSaved(list) {
    try {
      localStorage.setItem('sheba-saved', JSON.stringify(list));
    } catch {}
    document.dispatchEvent(new CustomEvent('sheba:saved-changed', { detail: list }));
  },

  toggleSaved(slug) {
    const match = this.findBySlug(slug);
    if (!match) return [];
    const current = this.getSaved();
    const next = current.includes(match.slug)
      ? current.filter((s) => s !== match.slug)
      : [...current, match.slug];
    this.setSaved(next);
    return next;
  },

  getCurrency() {
    try {
      const saved = JSON.parse(localStorage.getItem('sheba-currency') || 'null');
      if (saved && saved.code && saved.flag) {
        const match = this.currencies.find(
          (c) => c.code === saved.code && c.flag === saved.flag
        );
        if (match) return match;
      }
    } catch {}
    return this.currencies[0];
  },

  setCurrency(code, flag) {
    const match =
      this.currencies.find((c) => c.code === code && (!flag || c.flag === flag)) ||
      this.currencies[0];
    try {
      localStorage.setItem(
        'sheba-currency',
        JSON.stringify({ code: match.code, flag: match.flag })
      );
    } catch {}
    document.dispatchEvent(new CustomEvent('sheba:currency-changed', { detail: match }));
    return match;
  },

  formatPrice(aedAmount = this.basePriceAED, currencyObj = this.getCurrency()) {
    const c = currencyObj || this.currencies[0];
    const converted = Math.round(Number(aedAmount || this.basePriceAED) * c.rate);
    const formattedNum = converted.toLocaleString('en-US');
    return `${c.symbol}${formattedNum}`;
  },

  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  assetUrl(relativePath) {
    const clean = String(relativePath || '').replace(/^\/+/, '');
    if (!this.assetBaseUrl) return clean;
    return `${this.assetBaseUrl.replace(/\/+$/, '')}/${clean}`;
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  },

  async submitLead({ type, email, fragrance = null }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!this.isValidEmail(cleanEmail)) {
      return { ok: false, message: 'Please enter a valid email address.' };
    }

    // Basic client-side rate limit (1 submission per 5 seconds)
    const now = Date.now();
    if (this._lastLeadSubmitAt && now - this._lastLeadSubmitAt < 5000) {
      return { ok: false, message: 'Please wait a moment before submitting again.' };
    }
    this._lastLeadSubmitAt = now;

    const payload = {
      type: type === 'waitlist' ? 'waitlist' : 'newsletter',
      email: cleanEmail,
      currency: this.getCurrency().code,
      sku: fragrance?.sku || null,
      handle: fragrance?.handle || null,
      crmTag: fragrance?.crm?.listTag || 'newsletter-maison-sheba',
      submittedAt: new Date().toISOString(),
    };

    const crm = this.integrations?.crm;
    if (crm?.enabled && crm.endpoint) {
      try {
        const res = await fetch(crm.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Lead submission failed');
        return { ok: true, remote: true, payload };
      } catch {
        return { ok: false, message: 'Could not reach Maison Sheba right now. Please try again.' };
      }
    }

    return { ok: true, remote: false, payload };
  },
};
