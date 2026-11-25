const fragrances = [
  {
    slug: 'intrigue-pink',
    previousSlug: 'garnet-veil',
    name: 'Intrigue Pink',
    tag: 'Some fragrances are noticed. This one is remembered.',
    story: 'Golden pineapple brûlée opens with a caramelised sweetness. Turmeric, cinnamon and black pepper bring unexpected warmth before vanilla, cashmere and sandalwood settle into a soft, sensual trail.',
    inspiration: 'In the legend of Princess Badi’a al-Jamal and Prince Sayf al-Muluk, a portrait embroidered in gold on royal silk sets a prince on a journey to find a woman he has never met. The Forbidden Portrait is the inspiration for Intrigue Pink, a fragrance about fascination before the first encounter and the memory that follows.',
    composition: [
      ['The Temptation', 'Pineapple Brûlée. Golden, caramelised and sweet.'],
      ['The Pursuit', 'Turmeric · Cinnamon · Black Pepper. Warm spice with an unexpected edge.'],
      ['The Memory', 'Vanilla · Cashmere · Sandalwood. Soft, sensual and lingering.'],
    ],
    presence: 'Magnetic, distinctive and mysterious.',
    bestWorn: 'Late afternoon into evening. Elegant dinners, dates and nights meant to be remembered.',
    image: 'assets/intrigue-bottle.webp',
  },
  {
    slug: 'dynasty-green',
    previousSlug: 'moonlit-reverie',
    name: 'Dynasty Green',
    tag: 'Some inherit a name. Others create one.',
    story: 'Crisp bergamot and lemon give way to aquatic notes and lily. White musk settles close to the skin and leaves a soft, clean finish.',
    composition: [
      ['The First Impression', 'Bergamot · Lemon. Bright, crisp and fresh.'],
      ['The Signature', 'Aquatic Notes · Lily. Clean, luminous and refined.'],
      ['The Legacy', 'White Musk. Soft and close to the skin.'],
    ],
    presence: 'Understated and unmistakable.',
    bestWorn: 'From morning to evening. Business, travel, warm days and everyday wear.',
    image: 'assets/dynasty-bottle.webp',
  },
  {
    slug: 'intense-gold',
    previousSlug: 'ivory-mirage',
    name: 'Intense Gold',
    tag: 'Made to leave an impression.',
    story: 'Oud, amber, sandalwood and vanilla give Intense Gold its bold opening. The fragrance grows warmer and richer on the skin, leaving a lingering trail.',
    composition: [
      ['The Impact', 'Oud · Amber · Sandalwood · Vanilla. Bold and captivating.'],
      ['The Depth', 'Rich and evolving, with a deeper character that reveals itself slowly.'],
      ['The Trace', 'Warm and lingering.'],
    ],
    presence: 'Powerful, sophisticated and distinctive.',
    bestWorn: 'Late afternoon into night. Business dinners, dates and special occasions.',
    image: 'assets/intense-bottle.webp',
  },
  {
    slug: 'enigma-peach',
    previousSlug: 'velvet-nocturne',
    name: 'Enigma Peach',
    tag: 'Some mysteries are meant to be experienced.',
    story: 'Frankincense and myrrh open with a warm veil of smoke. Bakhoor and sandalwood deepen the fragrance, while burned woods leave a smoky trail.',
    composition: [
      ['The Awakening', 'Frankincense · Myrrh. Warm and captivating.'],
      ['The Mystery', 'Bakhoor · Sandalwood. Rich and enveloping.'],
      ['The Trace', 'Burned Woods. Smoky, sensual and lingering.'],
    ],
    presence: 'Mysterious, deep and magnetic.',
    bestWorn: 'Evening into night. Intimate dinners and special occasions.',
    image: 'assets/enigma-bottle.webp',
  },
];

const campaigns = {
  'intrigue-pink': {
    symbol: 'The Forbidden Portrait',
    story: 'Gold embroidery and palace silk set the scene for a fascination that begins with a portrait.',
    film: '01 - Intrigue Pink/18 - promos/01-Intrigue.mp4',
  },
  'dynasty-green': {
    symbol: 'The Golden Key',
    story: 'A golden key opens the gates to a palace garden of fountains, shaded paths and green crystal.',
    film: '02 - Dynasty Green/18 - promos/02-Dynasty.mp4',
  },
  'intense-gold': {
    symbol: 'The Scarab',
    story: 'The scarab accompanies a royal arrival on the Nile, where the evening light turns the river gold.',
    film: '03 - Intense Gold/20 - products/03 - promo/01.mp4',
  },
  'enigma-peach': {
    symbol: 'The Ring',
    story: 'A ring glints in a candlelit dressing salon amid folds of silk and deep plum velvet.',
  },
};

function productLink(fragrance) {
  return `product.html?fragrance=${fragrance.slug}`;
}

function campaignImage(fragrance, suffix) {
  return fragrance.image.replace('-bottle.webp', `-${suffix}`);
}

function setImage(image, fragrance) {
  image.src = fragrance.image;
  image.alt = `Sheba ${fragrance.name} perfume bottle`;
}

const collection = document.querySelector('#products');
if (collection) {
  const template = document.querySelector('#sold-out-card');
  for (const fragrance of fragrances) {
    const card = template.content.cloneNode(true);
    card.querySelector('a').href = productLink(fragrance);
    card.querySelector('h3').textContent = fragrance.name;
    card.querySelector('p').textContent = fragrance.tag;
    setImage(card.querySelector('img'), fragrance);
    collection.append(card);
  }
}

const feature = document.querySelector('.campaign-feature');
if (feature) {
  const picker = feature.querySelector('.campaign-picker');
  const buttons = fragrances.map(fragrance => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = fragrance.name;
    button.addEventListener('click', () => showCampaign(fragrance));
    picker.append(button);
    return button;
  });

  function showCampaign(fragrance) {
    const campaign = campaigns[fragrance.slug];
    const image = feature.querySelector('.campaign-feature-image');
    image.src = campaignImage(fragrance, 'world.webp');
    image.alt = `Sheba ${fragrance.name} campaign setting`;
    feature.querySelector('.campaign-symbol').src = campaignImage(fragrance, 'symbol.png');
    feature.querySelector('h3').textContent = campaign.symbol;
    feature.querySelector('.campaign-copy p').textContent = campaign.story;
    feature.querySelector('.campaign-copy a').href = productLink(fragrance);
    buttons.forEach((button, index) => {
      button.setAttribute('aria-pressed', String(fragrances[index] === fragrance));
    });
  }

  showCampaign(fragrances[0]);
}

const detail = document.querySelector('#fragrance-detail');
if (detail) {
  const slug = new URLSearchParams(location.search).get('fragrance');
  const fragrance = fragrances.find(product => product.slug === slug || product.previousSlug === slug);

  if (fragrance) {
    const campaign = campaigns[fragrance.slug];
    document.title = `${fragrance.name} | SHEBA`;
    detail.querySelector('h1').textContent = fragrance.name;
    detail.querySelector('.italic').textContent = fragrance.tag;
    detail.querySelector('.fragrance-story').textContent = fragrance.story;
    const hero = detail.querySelector('#fragrance-hero');
    setImage(hero, fragrance);
    const views = detail.querySelectorAll('[data-gallery]');
    for (const button of views) {
      const view = button.dataset.gallery;
      const source = campaignImage(fragrance, view === 'open-box' ? 'open-box.jpg' : `${view}.webp`);
      const alt = `Sheba ${fragrance.name} · ${button.textContent.trim()}`;
      button.querySelector('img').src = source;
      button.addEventListener('click', () => {
        hero.src = source;
        hero.alt = alt;
        for (const item of views) item.setAttribute('aria-pressed', String(item === button));
      });
    }
    const setting = detail.querySelector('.fragrance-setting');
    setting.querySelector('img').src = campaignImage(fragrance, 'environment.webp');
    setting.querySelector('figcaption').textContent = `The world of ${fragrance.name}`;
    const character = detail.querySelector('.campaign-character');
    character.src = campaignImage(fragrance, 'character.jpg');
    character.alt = `Campaign portrait for Sheba ${fragrance.name}`;
    detail.querySelector('.campaign-symbol').src = campaignImage(fragrance, 'symbol.png');
    detail.querySelector('#campaign-title').textContent = campaign.symbol;
    detail.querySelector('.campaign-story').textContent = campaign.story;
    detail.querySelector('.composition-art').src = campaignImage(fragrance, 'support.jpg');
    if (campaign.film) {
      const film = detail.querySelector('.campaign-film');
      const video = film.querySelector('video');
      video.poster = campaignImage(fragrance, 'world.webp');
      video.src = encodeURI(`assets/${campaign.film}`);
      film.hidden = false;
    }
    const related = detail.querySelector('.more-fragrances div');
    for (const other of fragrances.filter(product => product !== fragrance)) {
      const link = document.createElement('a');
      link.href = productLink(other);
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.src = other.image;
      link.append(image, other.name);
      related.append(link);
    }
    detail.querySelector('#fragrance-presence').textContent = fragrance.presence;
    detail.querySelector('#fragrance-best-worn').textContent = fragrance.bestWorn;
    const composition = detail.querySelector('#fragrance-composition');
    for (const [chapter, notes] of fragrance.composition) {
      const term = document.createElement('dt');
      term.textContent = chapter;
      const description = document.createElement('dd');
      description.textContent = notes;
      composition.append(term, description);
    }
    if (fragrance.inspiration) {
      const inspiration = detail.querySelector('#fragrance-inspiration');
      inspiration.querySelector('p').textContent = fragrance.inspiration;
      inspiration.hidden = false;
    }
    detail.hidden = false;
  } else {
    document.querySelector('#fragrance-missing').hidden = false;
  }
}
