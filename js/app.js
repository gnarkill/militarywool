// Keep assets and links stable while navigating static pages with the History API.
const siteBase = new URL('../', document.currentScript.src);
document.querySelector('base').href = siteBase.href;
const pageHref = (code, section) => new URL('pages/' +
  (['fit', 'saved', 'compare', 'about'].includes(section) ? section : code + '-' + section) + '.html', siteBase).pathname;
const garmentHref = id => new URL('pages/garment-' + id + '.html', siteBase).pathname;
function setPageMetadata(path, title, description) {
  document.title = title;
  document.querySelector('link[rel="canonical"]').href = 'https://militarywool.com' + path;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[property="og:url"]').content = 'https://militarywool.com' + path;
}

const $ = s => document.querySelector(s),
  main = $('main'),
  dlg = $('dialog'),
  names = ['Catalog', 'ID guide', 'Fit reference', 'Saved', 'Compare', 'Sources & price notes', 'Timeline', 'About', 'Sales archive']
const icons = {
  book: 'M5 3h14v18l-7-5-7 5z',
  compare: 'M9 4H3v16h6zM15 4h6v16h-6z',
  search: 'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
  check: 'M3 12l6 6L21 5',
  fit: 'M2 15L15 2l7 7L9 22zM6 11l3 3m0-6 2 2m1-5 3 3'
}
const ico = n => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[n] + '"/></svg>',
  link = (url, label) => '<a target="_blank" rel="noreferrer" href="' + url.replaceAll('"', '%22') +
  '">' + label + '</a>',
  img = (f, alt) => '<img loading="lazy" decoding="async" src="' + photos[f][0] + '" alt="' + alt + '">',
  read = (key, def) => {
    try {
      return JSON.parse(localStorage.getItem('qm1' + key)) ?? def
    } catch {
      return def
    }
  },
  save = (k, v) => {
    try {
      localStorage.setItem('qm1' + k, JSON.stringify(v));
      return true
    } catch {
      const status = $('#storage-status');
      status.hidden = false;
      status.textContent =
        'Changes work in this tab, but could not be saved in this browser. They may be lost when you reload.';
      return false
    }
  }

// Country is a catalog scope. Favorites, measurements and the comparison pair are global.
const countries = {
  all: {
    name: 'All countries',
    heading: 'Military Wool Outerwear',
    note: 'A collector’s field guide to wool military outerwear, from World War II through the early Cold War.'
  },
  us: {
    name: 'United States',
    heading: 'U.S. Wool Outerwear',
    note: 'A collector’s field guide to American military coats from World War II through the Vietnam era.'
  },
  uk: {
    name: 'United Kingdom',
    heading: 'British Wool Outerwear',
    note: 'Army greatcoats, RAF blue-grey wool and Royal Navy duffles. Read the pattern and manufacturing date separately.'
  },
  ca: {
    name: 'Canada',
    heading: 'Canadian Wool Outerwear',
    note: 'Wartime army and RCAF coats, alongside the postwar 49 pattern. Canadian labels distinguish familiar Commonwealth silhouettes.'
  },
  de: {
    name: 'Germany',
    heading: 'German Wool Outerwear',
    note: 'Wartime Heer, West German Bundeswehr and East German NVA coats, identified as separate services and periods.'
  },
  su: {
    name: 'Soviet Union',
    heading: 'Soviet Wool Outerwear',
    note: 'Wartime and 1969-pattern shinels. Factory marks, fastening details and surviving dates matter more than a seller’s model name.'
  },
  au: {
    name: 'Australia',
    heading: 'Australian Wool Outerwear',
    note: 'AWAS, postwar army and National Service examples. Museum records help separate manufacturing dates from service histories.'
  },
  fr: {
    name: 'France',
    heading: 'French Wool Outerwear',
    note: 'The wartime capote, postwar M47 and naval caban. Distinguish wool outerwear from cotton field jackets with similar names.'
  },
  it: {
    name: 'Italy',
    heading: 'Italian Wool Outerwear',
    note: 'Wartime army officer tailoring and postwar Aeronautica coats. Read service marks and individual tailoring details together.'
  },
  jp: {
    name: 'Japan',
    heading: 'Japanese Wool Outerwear',
    note: 'Type 98 and late-war Type 3 marked army coats. Compare the issue stamps, cloth and fastenings on each surviving example.'
  }
};
const heroPhotos = {
  us: {
    image: '../images/hero-1.jpg',
    source: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/t/the-sullivans-dd-537-i.html',
    credit: 'The Sullivan brothers · U.S. Navy',
    description: 'The Sullivan brothers serving in the U.S. Navy.'
  },
  uk: {
    image: '../images/hero-uk.jpg',
    position: '58%',
    source: 'https://commons.wikimedia.org/wiki/File:The_British_Army_in_Normandy_1944_B5289.jpg',
    credit: 'Sgt Christie · No. 5 Army Film & Photographic Unit / IWM',
    license: 'Public domain',
    description: 'Gordon Highlanders advance into Benouville, Normandy, 9 June 1944.'
  },
  ca: {
    image: '../images/hero-ca.jpg',
    position: '52%',
    source: 'https://commons.wikimedia.org/wiki/File:Canadian_Forces_in_Normandy,_1944_B5301.jpg',
    credit: 'Capt Knight · No. 5 Army Film & Photographic Unit / IWM',
    license: 'Public domain',
    description: 'Major Evan Shelly of Toronto greeting a French child in Normandy, 1944.'
  },
  de: {
    image: '../images/hero-de.jpg',
    position: '48%',
    source: 'https://commons.wikimedia.org/wiki/File:Group_of_three_German_soldiers_in_S%C3%B8rfold_during_World_War_II.jpg',
    credit: 'Lyder Kvantoland / Nordland Museum',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    recompressed: true,
    description: 'Three German mountain troops in Sørfold during World War II.'
  },
  su: {
    image: '../images/hero-su.jpg',
    position: '60%',
    source: 'https://commons.wikimedia.org/wiki/File:Soldiers_of_the_Red_Army_entering_the_territory_of_the_Lithuanian_Soviet_Socialist_Republic_in_July_1944.jpg',
    credit: 'Unknown photographer · source via lrytas.lt',
    license: 'Public domain',
    description: 'Red Army soldiers entering the Lithuanian SSR in July 1944.'
  },
  au: {
    image: '../images/hero-au.jpg',
    position: '40%',
    source: 'https://commons.wikimedia.org/wiki/File:Tobruk_trenches.jpg',
    credit: 'Lt Smith · No. 1 Army Film & Photographic Unit / IWM',
    license: 'Public domain',
    description: 'Australian troops in the Tobruk perimeter, 13 August 1941.'
  },
  fr: {
    image: '../images/hero-fr.jpg',
    position: '66%',
    source: 'https://commons.wikimedia.org/wiki/File:Crowds_of_French_patriots_line_the_Champs_Elysees.jpg',
    credit: 'Jack Downey · U.S. Office of War Information',
    license: 'Public domain',
    description: 'Free French tanks pass through Paris after its liberation, 26 August 1944.'
  },
  it: {
    image: '../images/hero-it.jpg',
    position: '52%',
    source: 'https://commons.wikimedia.org/wiki/File:Gromalia_prisoner_of_war_camp.jpg',
    credit: 'Lt Whicker · No. 2 Army Film & Photographic Unit / IWM',
    license: 'Public domain',
    description: 'German and Italian prisoners at Gromalia camp after the fall of Tunis, 12 May 1943.'
  },
  jp: {
    image: '../images/hero-jp.jpg',
    position: '70%',
    source: 'https://commons.wikimedia.org/wiki/File:GuadAoba.jpg',
    credit: 'Japanese troops at Guadalcanal · photographer unknown',
    license: 'Public domain',
    description: 'Japanese troops of the Aoba Regiment landing at Guadalcanal in September 1942.'
  }
};
let country = 'us';
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
} [c]));
const countryName = c => countries[c.country].name;
const priceText = c => c.p ? '$' + c.p : 'Check listings';
const serviceText = c => c.service || c.b;
const scopedCoats = () => Object.values(coats).filter(c => country === 'all' || c.country === country);
const catalogPool = () => page === 3 ? Object.values(coats).filter(c => saved.includes(c.i)) : scopedCoats();


// Catalog IDs never change. New coats must receive a new, unused coatId.
// Short aliases below keep the existing display templates compact.
const coats = Object.fromEntries(records.map(c => [c.coatId, {
  ...c,
  countryName: countries[c.country].name,
  i: c.coatId,
  pics: c.photos.split(' '),
  b: c.branch,
  e: c.era,
  d: c.dates,
  t: c.title,
  r: c.role,
  m: c.material,
  p: c.price,
  s: c.style,
  id: c.identification,
  tip: c.datingNotes,
  fit: c.fitNotes,
  q: c.searchTerms,
  low: c.price ? Number(c.price.split('–')[0]) : null,
  high: c.price ? Number(c.price.split('–').at(-1)) : null,
  searchText: (countries[c.country].name + ' ' + Object.values(c).join(' ')).toLowerCase()
}]));

function readCoatIds(key, limit = Infinity) {
  const value = read(key, []);
  return Array.isArray(value) ? [...new Set(value.filter(id => Number.isInteger(id) && Object
    .hasOwn(coats, id)))].slice(0, limit) : [];
}

function readMeasurements() {
  const value = read('fit', []);
  return Array.from({
      length: 5
    }, (_, i) => Array.isArray(value) && Number.isFinite(value[i]) && value[i] > 0 ? value[i] :
    null);
}
let saved = readCoatIds('saved'),
  pair = readCoatIds('pair', 2),
  page = 0,
  F = {},
  measurements = readMeasurements(),
  unit = read('unit', 'in') === 'cm' ? 'cm' : 'in',
  current = -1;
let sellerNote = read('sellerNote', null);
if (typeof sellerNote !== 'string') sellerNote = null;

const listing = (c, sold = false) => link('https://www.ebay.com/sch/i.html?_nkw=' +
  encodeURIComponent(c.q) + (sold ? '&LH_Sold=1&LH_Complete=1' : ''), sold ? 'Sold listings' :
  'Search eBay').replace('<a ', '<a class="btn" ')

function bookmark(i) {
  return '<button title="' + (saved.includes(i) ? 'Remove from saved' : 'Save coat') +
    '" aria-label="Save ' + coats[i].t + '" aria-pressed="' + saved.includes(i) +
    '" class="bookmark ' + (saved.includes(i) ? 'saved' : '') + '" onclick="toggle(' + i + ')">' +
    ico('book') + '</button>'
}

function toggle(i) {
  saved = saved.includes(i) ? saved.filter(n => n !== i) : saved.concat(i);
  save('saved', saved);
  sync()
}

function choose(i) {
  if (pair.includes(i)) pair = pair.filter(n => n !== i);
  else if (pair.length < 2) pair.push(i);
  else {
    dlg.close();
    go(4);
    $('#replace').innerHTML = '<div class="panel">Choose a coat to replace with <b>' + coats[i].t +
      '</b><div class="actions section">' + pair.map((j, k) => '<button onclick="pair[' + k + ']=' +
        i + ';sync()">' + coats[j].t + '</button>').join('') +
      '<button onclick="compare()">Cancel</button></div></div>';
    return
  }
  sync()
}

function clearPair() {
  pair = [];
  sync()
}

function sync() {
  save('pair', pair);
  head();
  if ((page === 0 || page === 3) && !main.dataset.garmentId) results();
  if (main.dataset.garmentId) {
    $('.hero').hidden = true;
    main.querySelector('#tools').innerHTML = actions(coats[main.dataset.garmentId]);
  }
  if (page === 4) compare();
  if (dlg.open) dlg.querySelector('#tools').innerHTML = actions(coats[current])
}

function check(i) {
  return '<button class="bare ' + (pair.includes(i) ? 'checked' : '') + '" aria-pressed="' + pair
    .includes(i) + '" onclick="choose(' + i + ')">' + (pair.includes(i) ? ico('check') +
      'Selected' : ico('compare') + 'Compare') + '</button>'
}

function select(key, label, values) {
  return '<select aria-label="' + label + '" onchange="F.' + key +
    '=this.value;results()"><option value="">' + label + '</option>' + values.map(x => '<option ' +
      (F[key] === x ? 'selected' : '') + '>' + x + '</option>').join('') + '</select>'
}

function actions(c) {
  return '<button onclick="toggle(' + c.i + ')">' + ico('book') + (saved.includes(c.i) ? 'Saved' :
    'Save') + '</button>' + check(c.i) + '<button onclick="go(2)">Check fit</button>' + (pair
    .length === 2 ? '<button class="primary" onclick="go(4)">Compare pair</button>' : '')
}

dlg.onclick = e => {
  if (e.target === dlg) dlg.close()
}

function usGuide() {
  main.innerHTML =
    markingsGuide() + '<h2 class="section">Compare the silhouettes</h2><p class="section">Select a photo to inspect the garment.</p><div class="two">' + [
      ['Count the buttons', 1, 8, 'Five pairs', 'Four pairs',
        'Raise the collar before counting. Ten suggests an earlier Navy coat. Eight spans several postwar decades.'
      ],
      ['Check the hem', 5, 9, 'Reefer', 'Bridge coat',
        'Gold buttons appear on both. The reefer finishes near the hip, while the bridge coat extends down the leg.'
      ],
      ['Read the insignia', 0, 2, 'Army roll collar', 'Marine green',
        'Compare button faces and depot stamps. Indoor light can make olive drab look like Marine green.'
      ],
      ['Look under the belt', 6, 24, 'Wool gabardine', 'Wool liner',
        'Check the shell and liner tags separately. A green belted coat may have cotton outside and wool only inside.'
      ],
      ['Trace the collar', 20, 21, 'Exposed wool', 'Cloth facing',
        'Both short coats have shawl collars. The later covered style loses the contrasting wool face. The late beltless version has a notch.'
      ],
      ['Follow the service', 13, 3, 'Army Air Forces', 'U.S. Air Force',
        'An air patch on wartime olive drab is consistent with Army service. Compare the blue postwar uniform and its insignia.'
      ],
      ['Read the Army tag', 0, 0, 'PQD 164 label', 'Collar closed',
        'On the illustrated tag, the contract and specification have different dates. The latter dates the design revision.',
        1, 4
      ],
      ['Read the Navy tag', 1, 11, 'Naval Clothing Factory', 'DSA contract',
        'A maker label narrows the period. A dated contract gives firmer evidence. Compare the typeface, fabric wording and size.',
        2, 2
      ]
    ].map(([title, a, b, x, y, p, j = 0, k = 0]) => '<div class="plate"><h3>' + title +
      '</h3><div class="comparegrid">' + [
        [a, x, j],
        [b, y, k]
      ].map(([i, l, n]) => '<div><button class="pic" onclick="openCoat(' + i + ');photo(' + n +
        ')">' + img(coats[i].pics[n], l) + '</button><small>' + l + '</small></div>').join('') +
      '</div><p>' + p + '</p><button class="bare" onclick="' + (a === b ? 'openCoat(0);return;' :
        '') + 'pair=[' + a + ',' + b + '];save(\'pair\',pair);go(4)">' + (a === b ?
        'View label and collar' : 'Compare these coats') + '</button></div>').join('') + '</div>'
}

function fit() {
  main.innerHTML =
    `<div class="bar"><h2>Fit reference</h2><select aria-label="Measurement units" onchange="unit=this.value;save('unit',unit);fit()"><option value="in">Inches</option><option value="cm">Centimeters</option></select></div>
<p class="scope-note">An anonymous reference case, retained for consistent garment comparisons. These dimensions and field notes describe one profile, not a universal sizing recommendation.</p><div class="two"><div class="panel"><small>Listing checker</small><h3>Compare a listing</h3><p>Enter the seller’s flat garment measurements. This checker compares them with the fixed dimensions in Reference profile No. 01, not with the visitor’s body. Leave any unknowns blank.</p><div class="measure"></div><div id="verdict" aria-live="polite"></div><button onclick="measurements=[];save('fit',[]);fit()">Clear measurements</button></div>
<div class="panel"><small>Reference profile No. 01 · inches</small><svg class="diagram" viewBox="0 0 360 270" role="img" aria-label="Back of coat showing shoulder width, chest width, outer sleeve and underarm measurements">
<path fill="#e1e5d8" stroke="#46553d" d="M145 28L153 12H207L215 28L253 41L268 54L320 192L288 205L245 108L254 255H106L115 108L72 205L40 192L92 54L107 41Z"/>
<path stroke="#687758" d="M145 28H215M180 28V255M107 41Q126 63 115 108M253 41Q234 63 245 108M115 145H245V158H115Z"/>
<g stroke="#994728" stroke-width="2"><path d="M107 41H253M107 36V46M253 36V46M115 108H245M115 103V113M245 103V113M262 38L326 190M80 208L121 115" stroke-dasharray="4 3"/></g>
<text x="180" y="61" text-anchor="middle">19–20″</text><text x="180" y="99" text-anchor="middle">20–22″</text><text x="316" y="114">24″</text><text x="57" y="158">15″</text></svg>
<p><b>Shoulders</b> · Across the back, seam to seam. <b>Chest</b> · Button the coat, lay it flat and measure straight across under the arms.</p><p><b>Top sleeve</b> · Shoulder seam to cuff along the outside. <b>Underarm</b> · Armpit seam to cuff. The profile’s middle reading of 21″ needs the same starting point to be comparable. Raglan sleeves lack a fixed shoulder seam.</p></div></div>
<div class="panel"><h3>Field notes</h3><p class="muted">Reference profile No. 01 · Recorded garment dimensions in inches. Sleeve readings run top / middle / underarm.</p>
<div class="scroll"><table><thead><tr><th>Garment</th><th>Shoulders</th><th>Pit to pit</th><th>Sleeve</th><th>Fit</th></tr></thead><tbody>
<tr><td>1944 Army 40S</td><td>20</td><td>20</td><td>24 / 21.5 / 16</td><td>Best Army fit</td></tr>
<tr><td>1944 Army 40R</td><td>20</td><td>22</td><td>25 / — / —</td><td>Good body, long sleeves</td></tr>
<tr><td>USMC 6L</td><td>20</td><td>21</td><td>24 / 21 / 15</td><td>Best Marine fit</td></tr>
<tr><td>USMC greens jacket 5M</td><td>18</td><td>18</td><td>24 / 22 / 17</td><td>Tight, smallest wearable</td></tr>
<tr><td>USMC greens jacket 4M</td><td>17</td><td>18</td><td>—</td><td>Too small</td></tr></tbody></table></div></div>
<div class="two"><div class="panel"><h3>Profile No. 01 · sizing context</h3><p>6′1″ · 168 lb · 39″ chest · 35″ measured waist · 38″ hips · 15½″ neck. Reference sizes are 40R suit and 34 waist.</p><p>The 1942 Marine green trousers measured about 36–36½″ around and felt tight. Look for <b>37–38″ actual waistband</b> or 18½–19″ flat, buttoned and aligned. Check the rise. The recorded 41″ length was 2–3″ too long for this profile, so compare about 38–39″ using the same endpoints. Confirm inseam separately.</p></div>
<div class="panel"><h3>Ask the seller</h3><textarea rows="7" aria-label="Message to seller" oninput="sellerNote=this.value;save('sellerNote',sellerNote)">Could you button the coat, lay it flat with the liner in, and measure across the back shoulder seams, pit to pit, outside shoulder seam to cuff, armpit to cuff and base of collar to hem? Could you also send photos of the contract and fabric tags, button faces and any moth damage or alterations? Thanks!</textarea><button onclick="copyNote(this)">Copy message</button></div></div>`
  if (sellerNote !== null) $('textarea').value = sellerNote;
  $('.bar select').value = unit
  $('.measure').innerHTML = ['Shoulders', 'Pit to pit', 'Top sleeve', 'Middle sleeve', 'Underarm']
    .map((n, i) => '<label>' + n + ' (' + unit +
      ')<input type="number" min="0" step="any" inputmode="decimal" value="' + (measurements[i] ? +(
        measurements[i] * (unit === 'cm' ? 2.54 : 1)).toFixed(2) : '') +
      '" oninput="measurements[' + i +
      ']=Number.isFinite(this.valueAsNumber)&&this.valueAsNumber>0?this.valueAsNumber/(unit===\'cm\'?2.54:1):null;assess()"></label>'
    ).join('')
  assess()
}
async function copyNote(b) {
  let t = $('textarea');
  try {
    await navigator.clipboard.writeText(t.value);
    b.textContent = 'Copied'
  } catch {
    t.select();
    b.textContent = 'Selected · copy with keyboard'
  }
}

function assess() {
  save('fit', measurements);
  let output = '',
    miss = 0,
    flags = 0;
  [
    [19, 20, 'Shoulders'],
    [20, 22, 'Chest'],
    [23.5, 24.5, 'Top sleeve'],
    [21, 21.5, 'Middle'],
    [15, 16, 'Underarm']
  ].forEach(([lo, hi, n], i) => {
    let v = measurements[i];
    if (!v) {
      if (i < 3) miss++;
      return
    }
    let side = v < lo - .005 ? -1 : v > hi + .005 ? 1 : 0
    let note = side ? (side < 0 ? ['Narrower than the reference range', 'Below the reference 40S width',
      'Shorter than the reference target', 'Check where the tape starts',
      'Shorter than both reference coats'
    ] : ['Wider shoulders can lengthen the sleeve', 'Extra room, check with layers',
      'Longer than the reference target; the recorded 25″ sleeve was too long for this profile', 'Check where the tape starts',
      'Longer than both reference coats'
    ])[i] : 'Within the reference range'
    if (side && i < 3) flags++
    output += '<div class="fitline ' + (side ? 'warning' : '') + '"><b>' + n + '</b> · ' +
      note + '</div>'
  })
  $('#verdict').innerHTML = '<h3>' + (flags ? 'Check before bidding' : miss ? 'Missing ' + miss +
      ' key measurement' + (miss === 1 ? '' : 's') : 'Close match to profile No. 01 on all three key measurements') +
    '</h3>' + output +
    '<p class="sub">Reference profile No. 01 uses 19–20″ shoulders, 20–22″ chest and a 24″ outer sleeve with a ½″ allowance. Middle and underarm are secondary checks. Lining thickness and layers can change the fit.</p>'
}

function usSources() {
  let examples = [
    [0, 1, 'Army size 40 · $85 displayed, accepted offer undisclosed'],
    [0, 0, 'Army 40R · $150, ended with zero bids'],
    [1, 0, 'Marine 1942 listing · $25 displayed, best offer accepted'],
    [1, 1, 'Marine 1965 · $60 displayed'],
    [2, 1, 'Navy 1973 38R · $175 dealer listing, 19 / 21 / 24'],
    [2, 0, 'Navy 1974 40R · $165 dealer listing, 19 / 22 / 25'],
    [2, 2, 'Officer 1968 size 40 · $225 dealer listing'],
    [3, 0, 'WWII Navy size 40 · $275 dealer listing'],
    [3, 1, '1952 Navy size 36 · $175 dealer listing'],
    [4, 1, 'First pattern mackinaw · $285 dealer listing'],
    [5, 1, 'Bridge coat 42L · $150 displayed'],
    [6, 2, '1950s USAF · $99.99 displayed'],
    [7, 1, 'Named WAVES with liner · $225 dealer listing'],
    [8, 0, 'Army AG-44 · $30 displayed'],
    [9, 3, '1969 USAF size 39R · $59.99 displayed'],
    [10, 0, 'Army short officer coat · $85 displayed'],
    [11, 0, '1950 cotton trench · $69.99 displayed']
  ]
  main.innerHTML =
    '<h2>Sources & price notes</h2><div class="two"><div class="panel"><h3>How to use the prices</h3><p>These are broad buying estimates for wearable examples in US dollars before shipping. They combine listing observations with judgment about related styles. They are not calculated sale averages. When an offer is hidden, the displayed amount is only a reference.</p><p>Use Sold listings on each coat to check recent results. Compare the same size, condition and hardware. A missing belt, damaged lining, moth tracks under the collar or short altered cuffs can erase a bargain.</p><p>Evidence is thinner for Coast Guard attribution, private officer purchases and later jeep coats. Avoid paying a rarity premium without documentation. Budget filters use the bottom of each range.</p><h3 class="section">Scope & evidence</h3><p>This is a visual selection of 20 wool coat entries and five wool-lined comparisons. Entries include changes in hardware and service use. Dates describe the examples or general period, not exact adoption or retirement dates. An era filter groups designs and examples, without implying combat use.</p><p>Each gallery credits the specific image source. Commercial titles are leads. Look for the actual specification, maker, shell percentage and contract on the coat you are buying. A weave name alone cannot establish pure wool.</p><h3 class="section">Further reading</h3>' + [
      ['https://usww2uniforms.com/164.html', 'Army PQD 164 specification and views'],
      ['https://www.raregearusa.com/ja/blogs/military-guides/us-navy-peacoat-label-history-from-ww2-until-now-rare-gear-usa',
        'Rare Gear USA · dated Navy labels'
      ],
      [photos['6_1'][1], 'The Fedora Lounge · bridge coat guide'],
      ['https://www.history.uscg.mil/Browse-by-Topic/History-Heritage-Traditions/Uniforms/',
        'Coast Guard uniform history'
      ],
      ['https://www.usmilitariaforum.com/forums/topic/1771-m38-m41-m43-mackinaws/',
        'Collector discussion · mackinaw patterns'
      ],
      [photos['32_0'][1], 'Army Navy Warehouse · officer field coat']
    ].map(([url, n]) => '<p>' + link(url, n) + '</p>').join('') +
    '</div><div class="panel"><h3>Market references</h3><p class="sub">December 2026 research snapshot. Listings may expire. Dimensions are shoulder / chest / outer sleeve in inches.</p>' +
    examples.map(([i, j, n]) => '<p>' + link(urls[i][j], n) + '</p>').join('') + '</div></div>'
}

function saleDate(s) {
  return new Date(s.date + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  });
}

function salePrice(s) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: s.currency,
    maximumFractionDigits: 2
  }).format(s.amount);
}

function saleSummary(records) {
  const exact = records.filter(s => s.status === 'confirmed' && s.match === 'exact');
  const currencies = [...new Set(exact.map(s => s.currency))];
  if (exact.length < 3 || currencies.length !== 1) {
    return '<p class="sale-summary sub">' +
      (exact.length ?
        exact.length + ' verified exact-pattern sale' + (exact.length === 1 ? '' : 's') +
          ' in the archive; this sample is too small to establish a price range.' :
        'No verified exact-pattern sales are in the archive yet. Related examples are not used to estimate a range.') +
      '</p>';
  }
  const amounts = exact.map(s => s.amount).sort((a, b) => a - b);
  const middle = Math.floor(amounts.length / 2);
  const median = amounts.length % 2 ? amounts[middle] : (amounts[middle - 1] + amounts[middle]) / 2;
  const byDate = [...exact].sort((a, b) => a.date.localeCompare(b.date));
  const currency = currencies[0];
  const format = value => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2
  }).format(value);
  return '<p class="sale-summary sub">Median realized price ' + format(median) + ' · range ' +
    format(amounts[0]) + '–' + format(amounts[amounts.length - 1]) + ' across ' + exact.length +
    ' exact-pattern sales, ' + saleDate(byDate[0]) + '–' + saleDate(byDate[byDate.length - 1]) + '.</p>';
}

function saleCard(s, includeCoat = false) {
  const c = coats[s.coatId];
  const visual = s.image ?
    '<img src="' + escapeHTML(s.image) + '" alt="' + escapeHTML(s.imageAlt || s.title + ' reference image') +
      '" loading="lazy" decoding="async">' :
    '<div class="sale-photo-placeholder" role="img" aria-label="Sale photograph not included">Photo not included</div>';
  const caption = s.imageCaption ?
    '<span class="sale-photo-caption">' + escapeHTML(s.imageCaption) + '</span>' : '';
  const relationship = s.match === 'exact' ?
    'Exact pattern' :
    'Related example · exact pattern not confirmed';
  return '<article class="sale-card"><div class="sale-visual">' + visual + caption + '</div><div class="sale-copy">' +
    '<div class="sale-meta"><span>' + escapeHTML(saleDate(s)) + '</span><span>' + escapeHTML(relationship) + '</span></div>' +
    '<h4>' + escapeHTML(s.title) + '</h4>' +
    (includeCoat ? '<p class="sale-coat">' + escapeHTML(c.countryName) + ' · <button class="bare" onclick="openCoat(' +
      c.i + ')">' + escapeHTML(c.t) + '</button></p>' : '') +
    '<p class="sale-realized"><b>' + escapeHTML(salePrice(s)) + '</b> realized · ' + escapeHTML(s.source) + '</p>' +
    (s.notes ? '<p>' + escapeHTML(s.notes) + '</p>' : '') +
    '<p>' + link(s.url, 'View original sold listing') + '</p></div></article>';
}

function coatSales(c) {
  const records = sales.filter(s => s.status === 'confirmed' && s.coatId === c.i)
    .sort((a, b) => b.date.localeCompare(a.date));
  if (!records.length) return '';
  return '<section class="coat-sales section" aria-labelledby="coat-sales-title"><h3 id="coat-sales-title">Recent sold examples</h3>' +
    saleSummary(records) + '<div class="sale-list">' + records.map(s => saleCard(s)).join('') + '</div></section>';
}

function salesArchive() {
  const records = sales.filter(s => s.status === 'confirmed' &&
    Object.hasOwn(coats, s.coatId) &&
    (country === 'all' || coats[s.coatId].country === country))
    .sort((a, b) => b.date.localeCompare(a.date));
  const exact = records.filter(s => s.match === 'exact').length;
  const related = records.length - exact;
  main.innerHTML = '<h2>' + (country === 'all' ? 'Sales archive' : countries[country].name + ' · sales archive') +
    '</h2><div class="panel"><p>Completed sales with an explicit realized price are recorded here. Exact pattern matches and related examples are kept separate; asking prices, undisclosed offers, and listings without a confirmed sale price are excluded.</p>' +
    '<p>Illustrative images are placeholders, not photographs of the sold items. Auction listing photos are not copied here without permission; use each source link to view the original listing.</p>' +
    '<p><b>' + records.length + ' verified sale' + (records.length === 1 ? '' : 's') + '</b> · ' + exact +
    ' exact pattern' + (exact === 1 ? '' : 's') + ' · ' + related + ' related example' + (related === 1 ? '' : 's') + '.</p></div>' +
    (records.length ? '<div class="sale-list archive-sales">' + records.map(s => saleCard(s, true)).join('') + '</div>' :
      '<div class="empty"><h3>No verified sales in this collection yet</h3><p>Choose All countries to see every archived record.</p>' +
      '<button onclick="setCountry(\'all\')">Browse all countries</button></div>');
}

function setCountry(code) {
  if (!Object.hasOwn(countries, code)) return;
  country = code;
  F = {};
  go([0, 1, 5, 6, 8].includes(page) ? page : 0);
}

function head() {
  $('#country-nav').innerHTML = Object.entries(countries).map(([code, c]) => {
    const count = Object.values(coats).filter(x => code === 'all' || x.country === code).length;
    return '<a href="' + pageHref(code, [0, 1, 5, 6, 8].includes(page) ? routes[page] : 'catalog') + '" ' + (country === code ? 'aria-current="page" class="active"' : '') +
      ' onclick="setCountry(\'' + code + '\');return false">' + c.name + '<span>' + count + '</span></a>';
  }).join('');
  $('#section-nav').innerHTML = [0, 6, 1, 2, 3, 8].map(i =>
    '<a href="' + pageHref(i === 8 && page !== 8 ? 'all' : country, routes[i]) + '" class="section-link ' + (page === i ? 'active' : '') + '" ' + (page === i ? 'aria-current="page"' : '') + ' onclick="go(' + i + ');return false">' +
    (i === 3 ? ico('book') : i === 2 ? ico('fit') : '') + names[i] + (i === 3 ? ' (' + saved.length + ')' : '') + '</a>').join('');
  $('#comp').setAttribute('aria-current', page === 4 ? 'page' : 'false');
  $('#comp').innerHTML = ico('compare') + 'Compare' + (pair.length ? ' (' + pair.length + ')' : '');
  const hero = $('.hero'),
    isAbout = page === 7;
  hero.hidden = page !== 0 && !isAbout;
  hero.classList.toggle('about-hero', isAbout);
  $('.country-bar').hidden = isAbout;
  hero.classList.toggle('international', !isAbout && country !== 'us');
  $('.hero h1').textContent = isAbout ? 'A History in Uniform.' : countries[country].heading;
  $('.hero h1').id = isAbout ? 'about-title' : 'collection-title';
  $('.hero .eyebrow').textContent = isAbout ? '' : (country === 'all' ? 'Nine countries' : countries[country].name) + ' / 1935–1980';
  $('.hero .inner p').textContent = isAbout ? 'Preserving the story of military wool clothing' : countries[country].note;
  const photo = isAbout ? {image: '../images/about-hero-banner.png?v=2', position: 'center', source: 'images/about-hero.jpg', credit: 'AI-extended hero', description: 'A decorative AI extension of the supplied shipboard photograph; not an unaltered historical image.', license: ''} : (heroPhotos[country] || heroPhotos.us);
  hero.style.setProperty('--hero-image', 'url("' + photo.image + '")');
  hero.style.setProperty('--hero-position', photo.position || '16%');
  $('.brand-logo').src = isAbout ? 'images/militarywool-logo-white.svg' : 'images/militarywool-logo.svg';
  const creditSource = $('.credit-source');
  creditSource.href = photo.source;
  creditSource.textContent = photo.credit;
  creditSource.setAttribute('aria-label', 'Photo credit: ' + photo.credit + '. ' + photo.description);
  const creditLicense = $('.credit-license');
  creditLicense.replaceChildren();
  if (photo.licenseUrl) {
    const licenseLink = document.createElement('a');
    licenseLink.href = photo.licenseUrl;
    licenseLink.target = '_blank';
    licenseLink.rel = 'noreferrer';
    licenseLink.textContent = photo.license;
    creditLicense.append(licenseLink);
  } else {
    creditLicense.textContent = photo.license || '';
  }
  creditLicense.hidden = !photo.license;
  $('.credit-divider').hidden = !photo.license;
  $('.credit-changes').hidden = !photo.recompressed;
  $('.credit').hidden = hero.hidden || !photo.source;
  $('.tray').hidden = !pair.length || page === 4;
  $('.tray').innerHTML = '<button onclick="go(4)">' + pair.length + ' of 2 selected</button><button class="primary" onclick="go(' +
    (pair.length === 2 ? 4 : 0) + ')">' + (pair.length === 2 ? 'Compare' : 'Pick another') + '</button><button aria-label="Clear selection" onclick="clearPair()">✕</button>';
  $('#footer-about').href = pageHref(country, 'about');
  $('#footer-about').setAttribute('aria-current', page === 7 ? 'page' : 'false');
}

function timelineFlag(c) {
  if (c.country === 'us') {
    const starRows = c.sortYear >= 1960 ? [6, 5, 6, 5, 6, 5, 6, 5, 6] :
      c.sortYear >= 1959 ? Array(7).fill(7) : Array(8).fill(6);
    const cantonHeight = 36 * 7 / 13;
    const stripes = Array.from({
      length: 13
    }, (_, i) => '<rect y="' + (i * 36 / 13) + '" width="60" height="' + (36 / 13) + '" fill="' +
      (i % 2 ? '#fff' : '#b22234') + '"/>').join('');
    const star = (cx, cy) => '<polygon points="' + Array.from({
      length: 10
    }, (_, i) => {
      const angle = i * Math.PI / 5 - Math.PI / 2;
      const radius = i % 2 ? .45 : 1;
      return (cx + Math.cos(angle) * radius) + ',' + (cy + Math.sin(angle) * radius);
    }).join(' ') + '" fill="#fff"/>';
    const stars = starRows.flatMap((count, row) => Array.from({
      length: count
    }, (_, col) => {
      const x = count === 7 ? 2.2 + col * 3.5 : count === 6 ? 2.7 + col * 3.9 : 4.6 + col * 3.9;
      return star(x, (row + .5) * cantonHeight / starRows.length);
    })).join('');
    return '<svg viewBox="0 0 60 36" aria-hidden="true">' + stripes +
      '<rect width="25.5" height="' + cantonHeight + '" fill="#3c3b6e"/>' + stars + '</svg>';
  }
  if (c.country === 'su') {
    return '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="36" fill="#c8102e"/>' +
      '<path d="M14 3l2.4 5h5.4l-4.2 3.3 1.6 5.3-5.2-3.2-5.2 3.2 1.6-5.3L6.2 8h5.4z" fill="#f4d35e"/>' +
      '<path d="M29 10h10v4H29zM32 7h4v10h-4zM29 22a8 8 0 0 0 13 5 9 9 0 0 1-12-2" fill="#f4d35e"/></svg>';
  }
  if (c.country === 'ca' && c.sortYear < 1965) {
    return '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="36" fill="#c8102e"/>' +
      '<rect width="24" height="18" fill="#fff"/><path d="M0 0l24 18M24 0L0 18" stroke="#c8102e" stroke-width="3"/>' +
      '<path d="M12 0v18M0 9h24" stroke="#fff" stroke-width="5"/><path d="M12 0v18M0 9h24" stroke="#c8102e" stroke-width="2"/>' +
      '<path d="M38 7h15v8c0 6-7.5 11-7.5 11S38 21 38 15z" fill="#fff"/>' +
      '<path d="M43 10l1 1.5 1.5-1-0.5 2 1.5 1-2 0.3-0.5 2-1-1.5-1.5 1 0.5-2-1.5-1 2-0.3zM48 14l1 1.5 1.5-1-0.5 2 1.5 1-2 0.3-0.5 2-1-1.5-1.5 1 0.5-2-1.5-1 2-0.3z" fill="#c8102e"/></svg>';
  }
  if (c.country === 'de' && (c.service || '').includes('East Germany')) {
    return '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="12" fill="#111"/>' +
      '<rect y="12" width="60" height="12" fill="#d00"/><rect y="24" width="60" height="12" fill="#f4c542"/>' +
      '<circle cx="30" cy="18" r="7" fill="#d8c28a"/><path d="M26 14h8v2h-8zM29 12h2v8h-2zM25 20l10-7m-8 7 7-2" stroke="#222" stroke-width="1.2"/></svg>';
  }
  if (c.country === 'it' && c.sortYear < 1946) {
    return '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="20" height="36" fill="#009246"/>' +
      '<rect x="40" width="20" height="36" fill="#ce2b37"/><path d="M25 8h10v13c0 5-5 8-5 8s-5-3-5-8z" fill="#fff" stroke="#b69a49" stroke-width="1"/>' +
      '<path d="M30 11v13m-4-7h8" stroke="#ce2b37" stroke-width="1.5"/></svg>';
  }
  if (c.country === 'de' && (c.service || '').includes('wartime Germany')) {
    return '<svg viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="12" fill="#111"/>' +
      '<rect y="12" width="60" height="12" fill="#fff"/><rect y="24" width="60" height="12" fill="#c8102e"/></svg>';
  }
  return {
    uk: '🇬🇧',
    ca: '🇨🇦',
    de: '🇩🇪',
    au: '🇦🇺',
    fr: '🇫🇷',
    it: '🇮🇹',
    jp: '🇯🇵'
  }[c.country] || '';
}

function timelineFlagLabel(c) {
  if (c.country === 'us') return (c.sortYear >= 1960 ? '50-star' : c.sortYear >= 1959 ? '49-star' : '48-star') + ' United States flag';
  if (c.country === 'ca' && c.sortYear < 1965) return 'Canadian Red Ensign';
  if (c.country === 'de' && (c.service || '').includes('East Germany')) return 'East German flag · simplified emblem';
  if (c.country === 'de' && (c.service || '').includes('West Germany')) return 'West German flag';
  if (c.country === 'de' && (c.service || '').includes('wartime Germany')) return 'Wartime German flag colours · emblem omitted';
  if (c.country === 'it' && c.sortYear < 1946) return 'Kingdom of Italy flag · simplified arms';
  return c.country === 'su' ? 'Soviet Union flag' : countries[c.country].name + ' flag';
}

function renderTimeline() {
  const pool = scopedCoats().slice().sort((a, b) => a.sortYear - b.sortYear || a.i - b.i);
  const decades = [...new Set(pool.map(c => Math.floor(c.sortYear / 10) * 10))].sort((a, b) => a - b);
  const selectedDecade = decades.includes(Number(F.timelineDecade)) ? Number(F.timelineDecade) : '';
  const visible = selectedDecade ? pool.filter(c => Math.floor(c.sortYear / 10) * 10 === selectedDecade) : pool;
  const groups = [...new Set(visible.map(c => Math.floor(c.sortYear / 10) * 10))];

  main.innerHTML = '<div class="bar"><div><h2>Coat timeline</h2><p class="sub">Chronological index · ' +
    (country === 'all' ? 'all countries' : countries[country].name) + '</p></div>' +
    '<select id="timeline-decade" aria-label="Filter timeline by decade"><option value="">All decades</option>' +
    decades.map(year => '<option value="' + year + '" ' + (selectedDecade === year ? 'selected' : '') + '>' + year + 's</option>').join('') +
    '</select></div><p class="scope-note">' + visible.length + ' catalog ' + (visible.length === 1 ? 'entry' : 'entries') +
    '. Each coat opens its identification notes and sources. The date ranges are catalog descriptions; the decade grouping uses an approximate sorting year, not an exact production date.</p>' +
    '<p class="timeline-note">Flag markers use selected period versions, including U.S. star counts and Canadian, German, and Italian variants; they do not reproduce every historic insignia. Photos show surviving-coat reference examples, not verified wartime or theatre scenes. No archival theatre photos are included without verified rights and identification.</p>' +
    (groups.length ? '<div class="timeline">' + groups.map(decade => '<section class="timeline-period"><h3>' + decade +
      's</h3><div class="timeline-list">' + visible.filter(c => Math.floor(c.sortYear / 10) * 10 === decade).map(c =>
        '<article class="timeline-entry"><button class="timeline-photo" aria-label="Open ' + c.t + ' details">' +
        img(c.pics[0], c.t + ' surviving-coat reference photograph') +
        '</button><div class="timeline-copy"><div class="timeline-meta"><span class="timeline-flag" role="img" aria-label="' +
        timelineFlagLabel(c) + '">' + timelineFlag(c) + '</span><span class="country-label">' + countryName(c) +
        '</span><span class="meta">' + c.d + '</span></div>' +
        '<h4><button class="bare" onclick="openCoat(' + c.i + ')">' + c.t + '</button></h4>' +
        '<p>' + (c.service || c.b) + ' · ' + c.r + '</p><span class="timeline-era">' + c.e + '</span></div></article>'
      ).join('') + '</div></section>').join('') + '</div>' :
      '<div class="empty"><h3>No coats in this decade</h3><button onclick="F.timelineDecade=\'\';renderTimeline()">Show all decades</button></div>');
  main.querySelector('#timeline-decade').onchange = event => {
    F.timelineDecade = event.target.value;
    renderTimeline();
  };
  main.querySelectorAll('.timeline-photo').forEach((button, index) => {
    button.onclick = () => openCoat(visible[index].i);
  });
}

function card(c) {
  return '<div class="card"><a class="pic" href="' + garmentHref(c.i) + '" onclick="openCoat(' + c.i + ');return false">' + img(c.pics[0], c.t) +
    '</a>' + bookmark(c.i) + '<div class="cardbody"><div class="country-label">' + countryName(c) +
    '</div><div class="row"><small>' + c.b + '</small><span class="meta">' + c.d + '</span></div><h3><a class="bare" href="' + garmentHref(c.i) + '" onclick="openCoat(' + c.i + ');return false">' +
    c.t + '</a></h3><div class="sub">' + c.m + '</div>' + (c.service ? '<div class="service-label">' + c.service + '</div>' : '') +
    '</div><div class="row cardfoot"><b>' + priceText(c) + '</b>' + check(c.i) + '</div></div>';
}

function catalog() {
  const pool = catalogPool(),
    opts = k => [...new Set(pool.map(c => c[k]).filter(Boolean))].sort();
  const hasLiners = pool.some(c => c.materialCategory === 'liner');
  const materials = ['Wool shells', ...(hasLiners ? ['Wool liners'] : []), ...['Kersey', 'Gabardine', 'Serge', 'Melton'].filter(m => pool.some(c => c.m.toLowerCase().includes(m.toLowerCase())))];
  main.innerHTML = '<div class="bar"><div class="row"><h2>' + (page === 3 ? 'Saved coats' : country === 'all' ? 'All countries' : countries[country].name + ' catalog') +
    '</h2><span id="count" class="sub" aria-live="polite"></span></div><div class="actions">' +
    select('order', 'Featured', ['Oldest first', 'Lowest price', 'Highest price', 'Branch A–Z', 'Country A–Z']) +
    '<button id="more" aria-expanded="' + !!F.more + '" onclick="F.more=!F.more;catalog()">More filters ' + (F.more ? '−' : '+') + '</button></div></div>' +
    '<p class="scope-note">' + (page === 3 ? 'Your bookmarks from every country.' : country === 'all' ? 'Browse the whole collection, or choose a country above.' : 'Search and filters apply to ' + countries[country].name + '.') +
    ' Select any two coats to compare across countries.</p><div class="filters"><div class="search">' + ico('search') +
    '<input aria-label="Search coats" type="search" placeholder="Search coats, countries, fabric, labels…" oninput="F.q=this.value;results()"></div>' +
    ((country === 'all' || page === 3) ? select('countryName', 'All countries', opts('countryName')) : '') +
    select('b', 'All branches', opts('b')) + select('e', 'All eras', ['WWII', 'Korea', 'Vietnam'].filter(e => pool.some(c => c.e.includes(e)))) +
    select('s', 'All styles', opts('s')) + select('fabric', 'All materials', materials) +
    (F.more ? select('r', 'All roles', opts('r')) + select('price', 'Any budget', ['Up to $50', 'Up to $100', 'Up to $150', 'Up to $200', 'No USD estimate']) +
      (opts('service').length ? select('service', 'All services', opts('service')) : '') : '') +
    '<button class="bare" onclick="F={};catalog()">Reset</button></div><div id="results"></div>' +
    '<p class="sub section">Era filters describe the garment period, not proof of combat use. USD ranges are estimates before shipping; “Check listings” means no range is established. Budget limits exclude entries without a USD estimate. ' +
    '<a href="#' + country + '/sources" onclick="go(5);return false">Sources & price notes</a></p>';
  $('.search input').value = F.q || '';
  results();
}

function results() {
  let list = catalogPool().filter(c => ['b', 's', 'r', 'service', 'countryName'].every(k => !F[k] || F[k] === c[k]) &&
    c.e.includes(F.e || '') && (!F.price || (F.price === 'No USD estimate' ? c.low === null : c.low !== null && c.low <= Number(F.price.split('$')[1]))) &&
    (!F.fabric || (F.fabric === 'Wool shells' ? c.materialCategory === 'shell' : F.fabric === 'Wool liners' ? c.materialCategory === 'liner' : c.m.toLowerCase().includes(F.fabric.toLowerCase()))) &&
    (F.q || '').toLowerCase().trim().split(/\s+/).every(w => c.searchText.includes(w)));
  if (F.order) list.sort((a, b) => {
    if (F.order === 'Oldest first') return a.sortYear - b.sortYear;
    if (F.order === 'Country A–Z') return a.countryName.localeCompare(b.countryName) || a.i - b.i;
    if (F.order === 'Branch A–Z') return a.b.localeCompare(b.b);
    if (a.low === null) return b.low === null ? 0 : 1;
    if (b.low === null) return -1;
    return F.order === 'Lowest price' ? a.low - b.low : b.high - a.high;
  });
  $('#count').textContent = list.length + ' ' + (list.length === 1 ? 'entry' : 'entries');
  $('#results').innerHTML = list.length ? '<div class="grid">' + list.map(card).join('') + '</div>' :
    '<div class="empty"><h3>' + (page === 3 && !saved.length ? 'Save a coat with the bookmark icon' : 'No matching coats') +
    '</h3><button onclick="F={};catalog()">Clear filters</button><button onclick="setCountry(\'all\')">Browse all countries</button></div>';
  const advanced = [F.price, F.r, F.service].filter(Boolean).length;
  $('#more').textContent = 'More filters' + (advanced ? ' (' + advanced + ')' : '') + ' ' + (F.more ? '−' : '+');
}

function photo(j) {
  const c = coats[!dlg.open && main.dataset.garmentId ? main.dataset.garmentId : current],
    f = c.pics[j],
    url = photos[f][1],
    credit = photos[f][2] || 'Photo source · ' + new URL(url).hostname.replace('www.', '');
  (dlg.open ? dlg : main).querySelector('#gallery').innerHTML = '<button class="big" aria-label="Toggle photo size" onclick="this.classList.toggle(\'zoom\')">' + img(f, c.t + ' reference ' + (j + 1)) +
    '</button><div class="thumbs">' + c.pics.map((v, k) => '<button aria-label="View photo ' + (k + 1) + '" aria-pressed="' + (j === k) + '" onclick="photo(' + k + ')" class="' + (j === k ? 'current' : '') + '">' + img(v, 'Photo ' + (k + 1)) + '</button>').join('') +
    '</div><div class="sub">' + (j + 1) + ' / ' + c.pics.length + ' · ' + link(url, credit) +
    '<p>Reference photographs may show different surviving examples. Read the dating notes and the linked source.</p></div>';
}

function openCoat(i) {
  if (!Object.hasOwn(coats, i)) return;
  current = i;
  const c = coats[i];
  $('#inside').innerHTML = '<div class="detail"><div class="gallery" id="gallery"></div><article><div class="country-label">' + countryName(c) +
    '</div><small>' + serviceText(c) + ' · ' + c.d + '</small><h2 id="coat-title">' + c.t + '</h2><p>' + c.r + ' &nbsp;·&nbsp; ' + c.m +
    '</p><p><a href="' + garmentHref(c.i) + '">Permanent link to this garment</a></p><div class="actions" id="tools">' + actions(c) + '</div><h4>What to look for</h4><p>' + c.id + '</p><h4>Dating & variations</h4><p>' + c.tip +
    '</p><div class="fitbox"><h4>Reference fit · profile No. 01</h4>' + c.fit + '</div><h3>' + priceText(c) + '</h3><div class="sub">' +
    (c.p ? 'Estimated USD shopping range' + (c.limitedEvidence ? ' · Limited evidence' : '') : 'No USD buying range established') +
    ' · <a href="#' + country + '/sources" onclick="go(5);return false">Price notes</a></div>' +
    (c.marketNote ? '<p class="sub section">' + escapeHTML(c.marketNote) + '</p>' : '') +
    coatSales(c) +
    '<div class="actions">' + listing(c) + listing(c, true) + '</div>' + sourceLinks(c) +
    '<p class="sub section">Search terms: ' + c.q + '</p></article></div>';
  if (!dlg.open) dlg.showModal();
  photo(0);
  dlg.scrollTop = 0;
}

// Reuse credited photo pages instead of downloading or hotlinking more images.
// Optional externalReferences entries: {url, label, note, relationship}.
// relationship is descriptive: e.g. "Related variant" or "Pattern reference".
function coatReferences(c) {
  const items = new Map();
  const add = (raw, label, note, relationship, photo = false, preview = null) => {
    let url;
    try {
      url = new URL(raw);
      if (!['https:', 'http:'].includes(url.protocol)) return;
    } catch { return; }
    url.hash = '';
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|itmmeta|itmprp|_skw|mkcid|mkevt|mkrid|campid|toolid|customid|google_free_listing_action|chn)/i.test(key)) url.searchParams.delete(key);
    }
    if (url.hostname.endsWith('ebay.com') && url.pathname.startsWith('/itm/')) url.search = '';
    // Shopify variant IDs usually point to the same photograph gallery.
    url.searchParams.delete('variant');
    const key = url.href.replace(/\/$/, '');
    const existing = items.get(key);
    if (existing) {
      existing.photo = existing.photo || photo;
      if (!existing.preview && preview) existing.preview = preview;
      if (label) existing.label = label;
      if (note) existing.note = note;
      if (relationship) existing.relationship = relationship;
      return;
    }
    items.set(key, {url: url.href, host: url.hostname.replace(/^www\./, ''), label, note, relationship, photo, preview});
  };
  c.pics.forEach(key => add(photos[key][1], '', '', '', true, key));
  (c.sources || []).forEach(s => add(s.url, s.label, s.note || '', s.relationship || ''));
  (c.externalReferences || []).forEach(s => add(s.url, s.label, s.note || '', s.relationship || 'Additional reference'));
  return [...items.values()];
}

function referenceThumbnail(c, r) {
  const keys = [...new Set([r.preview, ...c.pics].filter(Boolean))];
  const paths = keys.map(key => photos[key][0]);
  const caption = r.preview ? 'Photo from this reference' : 'Catalog preview · linked source may differ';
  return '<div class="reference-visual"><a class="reference-preview" href="' + escapeHTML(r.url) +
    '" target="_blank" rel="noreferrer" aria-label="Open reference gallery for ' + escapeHTML(c.t) + ' (new tab)">' +
    '<img src="' + escapeHTML(paths[0]) + '" alt="' + escapeHTML(c.t + ' — ' + caption) +
    '" loading="lazy" decoding="async" data-candidates="' + escapeHTML(JSON.stringify(paths)) +
    '" data-next="1" onerror="referenceThumbnailError(this)">' +
    '<span class="reference-fallback" hidden><svg viewBox="0 0 36 43" aria-hidden="true"><path fill="currentColor" d="M1 2L18 0 35 2V24Q34 34 18 42Q2 34 1 24Z"/></svg><b>Military Wool</b><span>View reference ↗</span></span></a>' +
    '<span class="reference-caption">' + caption + '</span></div>';
}

function referenceThumbnailError(image) {
  const visual = image.closest('.reference-visual');
  const caption = visual.querySelector('.reference-caption');
  const paths = JSON.parse(image.dataset.candidates);
  const next = Number(image.dataset.next);
  if (next < paths.length) {
    image.dataset.next = String(next + 1);
    image.alt = 'Alternative catalog photo; not necessarily from the linked source';
    caption.textContent = 'Catalog preview · source image unavailable';
    image.src = paths[next];
  } else {
    image.onerror = null;
    image.hidden = true;
    visual.querySelector('.reference-fallback').hidden = false;
    caption.textContent = 'Reference link · photograph unavailable';
  }
}

function sourceLinks(c) {
  const refs = coatReferences(c);
  const cards = refs.map(r => {
    const museum = ['awm.gov.au', 'collection.powerhouse.com.au', 'mpmuseum.org'].includes(r.host);
    const kind = r.relationship || (museum ? 'Museum reference' : r.photo ? 'Catalog photo source' : 'Reference page');
    const description = r.note || (r.photo ? 'Open the source page for this catalog’s photograph(s), their context and any additional views available there.' : 'Read the linked description and inspect any photographs provided by the source.');
    const title = r.label || (museum ? 'View museum example' : 'View reference gallery');
    return '<li class="reference-card">' + referenceThumbnail(c, r) + '<div class="reference-copy"><small>' + escapeHTML(kind) + '</small><h4>' +
      link(r.url, escapeHTML(title) + ' ↗') + '</h4><p>' + escapeHTML(description) +
      '</p><span class="sub">' + escapeHTML(r.host) + ' · Opens in a new tab</span></div></li>';
  }).join('');
  const query = encodeURIComponent(c.q);
  return '<section class="source-links more-references" aria-label="More photos and references"><h3>More photos & references</h3>' +
    '<p class="sub">Explore the credited examples without leaving your place in the catalog. Sources may show other sizes, altered garments or related variants; compare the pattern and dating notes. Older listings may no longer be available.</p>' +
    '<ul class="reference-list">' + cards + '</ul><div class="reference-search"><h4>Find more examples</h4><p class="sub">Search results are not curated or authenticated; they can include reproductions and different patterns.</p><div class="actions">' +
    link('https://www.google.com/search?tbm=isch&q=' + query, 'Search reference images ↗') +
    link('https://www.google.com/search?q=' + query + '%20museum%20collection', 'Search museum collections ↗') +
    '</div><p class="sub">External searches and reference pages open in a new tab.</p></div></section>';
}

function compare() {
  main.innerHTML = '<div class="bar"><h2>Compare coats</h2><button onclick="clearPair()">Clear pair</button></div>' +
    '<p class="scope-note">Your comparison pair stays selected as you browse different countries.</p><div id="replace"></div><div class="comparegrid">' + [0, 1].map(k => {
      const c = coats[pair[k]];
      return c ? '<div class="compare"><div class="bar"><div><div class="country-label">' + countryName(c) + '</div><small>' + serviceText(c) +
        '</small></div><button onclick="choose(' + c.i + ')" aria-label="Remove ' + escapeHTML(c.t) + '">✕</button></div><button class="pic" onclick="openCoat(' + c.i + ')">' +
        img(c.pics[0], c.t) + '</button><h3>' + c.t + '</h3>' + c.d + ' · ' + c.r + '<p>' + c.m + '</p><b>' + priceText(c) +
        '</b><h4>Identification</h4>' + c.id + '<h4>Dating</h4>' + c.tip + '<h4>Reference fit · profile No. 01</h4>' + c.fit +
        '<div class="actions section"><button onclick="openCoat(' + c.i + ')">Photos & sources</button>' + listing(c) + '</div></div>' :
        '<div class="compare empty"><h3>Choose a coat</h3><button onclick="setCountry(\'all\')">Browse all countries</button></div>';
    }).join('') + '</div>';
}

// Each country has visual comparisons, using the same permanent coat IDs as favorites.
const guidePairs = {
  uk: [
    ['Read the pattern label', 100, 101, '1940 pattern', '1951 pattern', 'Similar fronts can conceal different pattern labels. Compare the maker, manufacture date and later reuse marks.'],
    ['Follow the service', 102, 103, 'RAF greatcoat', 'Navy duffle', 'Buttoned blue-grey wool and a hooded toggle-fastened duffle are different families. Confirm the service on labels and hardware.']
  ],
  ca: [
    ['Inspect the rear belt', 110, 111, 'Wartime army', '49 pattern', 'Compare the wartime buttoned half-belt with the postwar fixed back. Date the garment from its label rather than its buttons alone.'],
    ['Read the national marks', 110, 112, 'Army', 'RCAF', 'Commonwealth silhouettes can look alike. Canadian manufacturers and service markings establish more than colour alone.']
  ],
  de: [
    ['Compare the collars', 120, 121, 'M36', 'M40', 'A contrasting dark collar versus matching cloth is a starting point. Depot stamps, fabric and repairs provide the supporting evidence.'],
    ['Separate postwar services', 122, 123, 'West Germany', 'East Germany', 'Bundeswehr and NVA coats are distinct postwar families. A grey double-breasted coat is not automatically a WWII original.'],
    ['Check wartime attribution', 120, 123, 'Wartime Heer', 'Postwar NVA', 'Similar collars can mislead. Inspect internal labels and avoid treating replacement insignia as proof of age.']
  ],
  su: [
    ['Read the factory stamp', 130, 131, 'Wartime shinel', 'M1969 family', 'Check the fastening and internal stamps. An undated wartime attribution and a documented 1974 production stamp carry different levels of certainty.']
  ],
  au: [
    ['Check service and cut', 140, 141, 'AWAS', 'Postwar army', 'The AWAS museum example is a women’s-service coat. Compare shaping and shoulder titles before using a men’s sizing assumption.'],
    ['Date the actual example', 141, 142, '1951 example', '1966 example', 'The label can separate similar khaki coats. A period grouping does not prove that the wearer served overseas.']
  ],
  fr: [
    ['Count the front rows', 150, 151, '1938 capote', 'M47 greatcoat', 'Compare the single-breasted wartime example with the double-breasted postwar coat, then inspect the date stamp and any alterations.'],
    ['Check the length', 151, 152, 'Army greatcoat', 'Naval caban', 'A long wool army coat and a short naval caban need different measurements. Anchor buttons are a clue, not complete provenance.']
  ],
  it: [
    ['Read the service details', 160, 161, 'Army officer', 'Aeronautica officer', 'Compare collar and cuff details with air-force buttons and the tailor’s label. Private tailoring makes dimensions especially important.']
  ],
  jp: [
    ['Read the issue marks', 170, 171, 'Type 98', 'Type 3 marked', 'Both examples have simple buttoned fronts. The late-war source uses mixed model terminology, so prioritize stamp photos over the listing title.']
  ],
  all: [
    ['Compare Commonwealth labels', 100, 110, 'United Kingdom', 'Canada', 'Shared design traditions do not make the country interchangeable. Inspect manufacturers, acceptance marks and documented dates.'],
    ['Separate German periods', 120, 123, 'Wartime Heer', 'Postwar NVA', 'Check the service and date before treating similar grey wool coats as the same pattern.'],
    ['Compare naval cuts', 1, 152, 'U.S. peacoat', 'French caban', 'Compare fronts, collars and button designs, then use garment measurements rather than a tag-size conversion.'],
    ['Compare long wool coats', 0, 130, 'U.S. Army', 'Soviet Army', 'Look inside the overlapping front. Fastenings, labels and cloth can distinguish superficially similar long military coats.'],
    ['Trace the postwar family', 141, 142, 'Australia · 1951', 'Australia · 1966', 'A documented manufacture date is stronger than a broad era label. Similar cuts can span decades.'],
    ['Inspect officer tailoring', 160, 161, 'Italy · Army', 'Italy · Air Force', 'The tailor, service marks and actual dimensions matter more than a modern size estimate.'],
    ['Read Japanese stamps', 170, 171, 'Type 98', 'Type 3 marked', 'Inspect issue marks before relying on overlapping seller model names.']
  ]
};

function guide() {
  if (country === 'us') {
    usGuide();
    return;
  }
  main.innerHTML = '<p class="scope-note"><button onclick="country=\'us\';go(1)">U.S. stamps, sizing & trousers</button></p><h2>' + countries[country].name + ' · identification guide</h2><p class="section">Start with the silhouette, then check the label. Select a photograph to inspect its reference example.</p><div class="two">' +
    guidePairs[country].map(([title, a, b, x, y, note]) => '<div class="plate"><h3>' + title + '</h3><div class="comparegrid">' + [
        [a, x],
        [b, y]
      ].map(([id, label]) => '<div><button class="pic" onclick="openCoat(' + id + ')">' + img(coats[id].pics[0], label) + '</button><small>' + label + '</small></div>').join('') +
      '</div><p>' + note + '</p><button class="bare" onclick="pair=[' + a + ',' + b + '];save(\'pair\',pair);go(4)">Compare these coats</button></div>').join('') + '</div>';
}

function sources() {
  if (country === 'us') {
    usSources();
    return;
  }
  const list = scopedCoats().filter(c => c.sources);
  main.innerHTML = '<h2>' + countries[country].name + ' · sources & price notes</h2><div class="panel"><h3>Read the evidence with the coat</h3>' +
    '<p>This is a curated selection of wool military outerwear from approximately 1935–1980, not an exhaustive uniform encyclopedia. Each new entry links to its museum, auction or dealer reference. Dealer dating and model names are identified as attributions where appropriate.</p>' +
    '<p>Country tabs group the issuing service, not necessarily the place a coat was manufactured. Wartime, West German and East German services are labelled separately. The Korea and Vietnam filters are period groupings; they do not establish combat use.</p>' +
    '<p>New entries show “Check listings” where a defensible USD buying range is unavailable. Any quoted market observation below is a single asking price or auction result in its stated currency, not a current offer or sale average. Shipping, premiums, tax and currency conversion can change the total. Budget limits exclude entries with no USD estimate; use “No USD estimate” to find those entries.</p>' +
    '<p>Use Sold listings to research comparable size and condition. Check whether a listing is an original, reproduction, later pattern example or altered survivor. A weave name alone does not establish pure wool.</p>' +
    '<p><a href="#us/sources" onclick="country=\'us\';go(5);return false">Read the original U.S. sources and pricing notes</a></p></div>' +
    '<div class="two">' + list.map(c => '<div class="panel"><div class="country-label">' + countryName(c) + '</div><h3>' + c.t + '</h3>' + sourceLinks(c) +
      '<p class="sub section">' + escapeHTML(c.marketNote) + '</p><button onclick="openCoat(' + c.i + ')">Inspect coat</button></div>').join('') + '</div>';
}

function selectAboutDetail(id, focusDetail = true) {
  document.querySelectorAll('.about-marker').forEach(button => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === id));
  });
  document.querySelectorAll('.about-detail').forEach(card => {
    card.classList.toggle('selected', card.id === id);
    card.querySelector('.about-detail-button').setAttribute('aria-pressed', String(card.id === id));
  });
  if (focusDetail) document.getElementById(id).focus();
}

function about() {
  main.innerHTML = `<article class="about-page" aria-labelledby="about-title">
    <section class="about-feature" aria-labelledby="about-feature-title">
    <h2 id="about-feature-title">Designed for <em>Duty</em><br>Built to Endure</h2>
    <div class="about-feature-layout">
      <div class="about-coat">
        <img src="images/about-author.png" alt="The author wearing a green wool military overcoat" width="1088" height="1446" loading="lazy" decoding="async">
        <button class="about-marker marker-collar" aria-label="Highlight protective collar" aria-controls="about-collar" aria-pressed="true" onclick="selectAboutDetail('about-collar')">+</button>
        <button class="about-marker marker-closure" aria-label="Highlight double-breasted closure" aria-controls="about-closure" aria-pressed="false" onclick="selectAboutDetail('about-closure')">+</button>
        <button class="about-marker marker-construction" aria-label="Highlight reinforced construction" aria-controls="about-construction" aria-pressed="false" onclick="selectAboutDetail('about-construction')">+</button>
        <button class="about-marker marker-wool" aria-label="Highlight heavyweight wool" aria-controls="about-wool" aria-pressed="false" onclick="selectAboutDetail('about-wool')">+</button>
      </div>
      <div class="about-details">
        <article class="about-detail selected" id="about-collar" tabindex="-1"><h3 id="about-collar-title">Protective collar</h3><p id="about-collar-description">A broad collar can be turned upward to shield the neck from wind and cold.</p><button class="about-detail-button" aria-labelledby="about-collar-title" aria-describedby="about-collar-description" aria-pressed="true" onclick="selectAboutDetail('about-collar', false)"></button></article>
        <article class="about-detail" id="about-closure" tabindex="-1"><h3 id="about-closure-title">Double-breasted closure</h3><p id="about-closure-description">Overlapping front panels provide an additional layer of insulation across the chest.</p><button class="about-detail-button" aria-labelledby="about-closure-title" aria-describedby="about-closure-description" aria-pressed="false" onclick="selectAboutDetail('about-closure', false)"></button></article>
        <article class="about-detail" id="about-construction" tabindex="-1"><h3 id="about-construction-title">Reinforced construction</h3><p id="about-construction-description">Durable stitching and substantial seams withstand the demands of military service.</p><button class="about-detail-button" aria-labelledby="about-construction-title" aria-describedby="about-construction-description" aria-pressed="false" onclick="selectAboutDetail('about-construction', false)"></button></article>
        <article class="about-detail" id="about-wool" tabindex="-1"><h3 id="about-wool-title">Heavyweight wool</h3><p id="about-wool-description">Dense wool provides natural insulation, breathability and protection in harsh conditions.</p><button class="about-detail-button" aria-labelledby="about-wool-title" aria-describedby="about-wool-description" aria-pressed="false" onclick="selectAboutDetail('about-wool', false)"></button></article>
      </div>
    </div>
    </section>
    <section class="about-configurations" aria-labelledby="configurations-title">
      <h2 class="configurations-title" id="configurations-title"><span>Why<br>this</span> <em>Exists</em></h2>
      <div class="configuration-cards">
        <article class="configuration-card configuration-foundation">
          <div class="configuration-art"><img src="images/about-foundation.png" alt="Two helmeted men in military-style trousers" width="1194" height="1317" loading="lazy" decoding="async"></div>
          <div class="configuration-copy">
            <h3>The Foundation</h3>
            <p class="configuration-label">Preserving the past</p>
            <ul><li>Original military garments</li><li>Historical research and documentation</li><li>Identification and construction details</li></ul>
            <p>Military clothing tells a story beyond the battlefield. Our mission is to preserve and document these garments before their history is lost to time.</p>
          </div>
        </article>
        <article class="configuration-card configuration-field">
          <div class="configuration-art"><img src="images/about-field.png" alt="A person in camouflage holding an airsoft gun" width="1119" height="1406" loading="lazy" decoding="async"></div>
          <div class="configuration-copy">
            <h3>Field Configuration</h3>
            <p class="configuration-label">Understanding the design</p>
            <ul><li>Military clothing evolution</li><li>Materials and construction</li><li>Form, function, and practicality</li></ul>
            <p>Every garment was designed with a purpose. We explore how military clothing evolved across nations, generations, and environments, and what made these designs so effective.</p>
          </div>
        </article>
        <article class="configuration-card configuration-trench">
          <div class="configuration-art"><img src="images/about-trench.png" alt="A man in a winter coat and knitted head covering" width="1115" height="1410" loading="lazy" decoding="async"></div>
          <div class="configuration-copy">
            <h3>Trench Ready</h3>
            <p class="configuration-label">Built to endure</p>
            <ul><li>Historic wool uniforms</li><li>Cold-weather garments</li><li>Time-tested materials and craftsmanship</li></ul>
            <p>From the trenches of the First World War to the decades that followed, wool earned its place through necessity. We celebrate the enduring practicality and craftsmanship of these remarkable garments.</p>
          </div>
        </article>
      </div>
    </section>
    <section class="about-greatcoat" aria-labelledby="greatcoat-title">
      <div class="greatcoat-layout">
      <div class="greatcoat-image">
        <img src="images/about-british-greatcoat.jpg" alt="A man in a khaki greatcoat beside a desert memorial and aircraft wreckage" width="1774" height="887" loading="lazy" decoding="async">
      </div>
      <h2 id="greatcoat-title">
        <span class="greatcoat-title-label">British Khaki Wool Greatcoat</span>
        <img class="greatcoat-title-british" src="images/about-british-title.svg" alt="" width="346" height="93">
        <img class="greatcoat-title-khaki" src="images/about-khaki-wool-title.svg" alt="" width="268" height="66">
        <img class="greatcoat-title-greatcoat" src="images/about-greatcoat-title.svg" alt="" width="560" height="96">
      </h2>
      <ul class="greatcoat-features">
        <li>Heavy khaki-brown wool.</li>
        <li>Double-breasted front.</li>
        <li>Broad, notched lapels.</li>
        <li>Shoulder straps.</li>
        <li>Long, below-knee cut.</li>
        <li>Turn-back cuffs.</li>
      </ul>
      <span class="greatcoat-outline" aria-hidden="true"></span>
      </div>
    </section>
    <section class="about-m36" aria-labelledby="m36-title">
      <div class="m36-copy">
        <h2 id="m36-title">Heer<br>Greatcoat <span class="greatcoat-title-label">M36</span></h2>
        <ul class="m36-features">
          <li>Bottle-green collar</li>
          <li>Heavy field-grey wool</li>
          <li>Deep turn-back cuffs</li>
          <li>Double-breasted closure</li>
          <li>Full-length construction</li>
          <li>Dense field grey</li>
        </ul>
      </div>
      <div class="m36-art">
        <img class="m36-wordmark" src="images/about-m36-title.svg" alt="" width="842" height="484" loading="lazy" decoding="async">
        <img class="m36-soldier" src="images/about-m36-soldier.png" alt="A seated man in winter military clothing holding binoculars" width="768" height="822" loading="lazy" decoding="async">
        <img class="m36-coat" src="images/about-m36-coat.png" alt="A green double-breasted military greatcoat" width="768" height="1535" loading="lazy" decoding="async">
      </div>
    </section>
    <section class="about-usn" aria-labelledby="usn-title">
      <img class="usn-blueprint" src="images/about-usn-blueprint.png" alt="Technical drawings of a U.S. Navy pea coat, with front, back, side, and construction details" width="1222" height="815" loading="lazy" decoding="async">
      <h2 class="usn-title" id="usn-title">
        <img src="images/about-usn-title.png" alt="USN Heavyweight" width="1053" height="386" loading="lazy" decoding="async">
      </h2>
      <img class="usn-kersey" src="images/about-usn-kersey.png" alt="Kersey" width="465" height="209" loading="lazy" decoding="async">
      <img class="usn-button" src="images/about-usn-moving-button.svg" alt="Matte navy anchor button" width="673" height="214" loading="lazy" decoding="async">
    </section>
    <section class="about-wool-melton" aria-labelledby="wool-melton-title">
      <h2 id="wool-melton-title" class="greatcoat-title-label">Wool Melton</h2>
      <div class="wool-melton-mobile-title" aria-hidden="true">
        <img src="images/about-wool-melton-title.svg" alt="" width="1360" height="234">
      </div>
      <img class="wool-melton-mobile" src="images/about-wool-melton-mobile.png" alt="A brown greatcoat over a snowy scene of soldiers. Battle Ready. Engineered for the Elements. Dense by Design. Durable by Nature. A Fabric Built for Service." width="768" height="1434" loading="lazy" decoding="async">
      <div class="wool-melton-mobile-scene" aria-hidden="true">
        <div class="wool-melton-mobile-coat-panel"></div>
        <img src="images/about-wool-melton-coat.png" alt="" width="768" height="1152" loading="lazy" decoding="async">
      </div>
      <div class="wool-melton-scene">
        <div class="wool-melton-photo">
          <img src="images/about-wool-melton-background.png" alt="Soldiers gathered in a snowy landscape" width="899" height="768" loading="lazy" decoding="async">
        </div>
        <div class="wool-melton-banner">
          <div class="wool-melton-banner-copy">
            <p class="wool-melton-slogan">Battle Ready</p>
            <p class="wool-melton-description">Engineered for the Elements.<br>Dense by Design. Durable by Nature.<br>A Fabric Built for Service.</p>
            <p class="wool-melton-slogan wool-melton-legacy">Centuries of Proven Performance.</p>
          </div>
        </div>
        <img class="wool-melton-coat" src="images/about-wool-melton-coat.png" alt="An olive-brown double-breasted military greatcoat" width="768" height="1152" loading="lazy" decoding="async">
      </div>
      <div class="wool-melton-title-panel">
        <img src="images/about-wool-melton-title.svg" alt="" width="1360" height="234" loading="lazy" decoding="async">
      </div>
    </section>
    <section class="panel"><div><h2>About the collection</h2>
      <p>Military Wool focuses on clothing from the World War II, Korean War, and Vietnam eras. It began with a practical question: how do you identify an old military coat—and know whether it will fit?</p>
      <p>The collection brings together photographs, markings, construction details, and measurements to make that research easier. It is a growing selection of surviving examples, rather than a complete uniform encyclopedia.</p></div>
    </section>
    <section class="panel"><h2>How to use the guide</h2>
      <p>Browse by country or choose All countries to explore the whole collection. The timeline places entries in their approximate periods. Open a coat to examine its photographs, identification notes, and sources.</p>
      <p>Select two coats to compare them side by side, or bookmark examples to revisit. The ID guide explains useful details such as labels, stamps, and period sizing. Follow More photos &amp; references to inspect examples on other websites.</p>
      <p>The fit notes use <b>Reference profile No. 01</b>, an anonymous case study. Its measurements illustrate how garments compare; they do not prescribe a size for every visitor. Compare an actual garment with a similar piece that fits you.</p>
      <div class="actions"><button onclick="setCountry('all')">Browse the collection</button><button onclick="go(1)">Open the ID guide</button><button onclick="go(2)">Fit reference</button></div>
    </section>
    <section class="panel"><h2>Read the evidence</h2>
      <p>Dates, model names, and attributions can be uncertain. Source links are included so readers can examine the evidence themselves. A period grouping does not establish combat use, and a convincing label alone does not authenticate a garment.</p>
      <p>Price ranges are research estimates, not current offers or appraisals. External listings may change or disappear. Photograph credits identify the sources; ownership remains with the respective rights holders.</p>
      <button class="bare" onclick="go(5)">Sources &amp; price notes →</button>
    </section>
    <p class="sub">Bookmarks, comparison choices, entered measurements, and seller-message drafts stay in this browser. There is no account to create, and these settings do not sync between devices.</p>
  </article>`;
}

const routes = ['catalog', 'guide', 'fit', 'saved', 'compare', 'sources', 'timeline', 'about', 'sales'];

function go(n, reset = false, updateHistory = true, moveFocus = true) {
  if (!Number.isInteger(n) || !routes[n]) n = 0;
  dlg.close();
  delete main.dataset.garmentId;
  if (n === 8 && page !== 8 && updateHistory) country = 'all';
  if (reset || (n !== page && [0, 3].includes(n))) F = {};
  page = n;
  main.classList.toggle('about-main', page === 7);
  document.body.classList.toggle('about-mode', page === 7);
  const path = pageHref(country, routes[n]);
  const destination = location.protocol === 'file:' ? '#' + country + '/' + routes[n] : path;
  if (updateHistory && location.pathname + location.hash !== path) history.pushState(null, '', destination);
  head();
  [catalog, guide, fit, catalog, compare, sources, renderTimeline, about, salesArchive][page]();
  document.title = page === 7 ? 'About · Military Wool' : names[page] + ' · ' + ([2, 3, 4].includes(page) ? 'All countries' : countries[country].name) + ' · Military Wool';
  setPageMetadata(path, document.title, page === 7 ? 'Preserving the story of military wool clothing.' : names[page] + ' · ' + countries[country].name + '. ' + countries[country].note);
  if (moveFocus) main.focus({
    preventScroll: true
  });
  window.scrollTo(0, 0);
}

function restoreRoute(moveFocus = true) {
  // Hash routes remain supported for existing bookmarks.
  const filename = location.pathname.split('/').pop().replace(/\.html$/, '');
  const garment = !location.hash && /^garment-(\d+)$/.exec(filename);
  let parts = location.hash ? location.hash.slice(1).split('/') : filename.split('-');
  if (garment && Object.hasOwn(coats, garment[1])) parts = [coats[garment[1]].country, 'catalog'];
  const next = parts.length === 2 && Object.hasOwn(countries, parts[0]) ? parts[0] : 'us';
  if (next !== country) F = {};
  country = next;
  const section = parts.length === 2 ? parts[1] : parts[0];
  const n = routes.indexOf(section === 'test' ? 'about' : section);
  go(n < 0 ? 0 : n, false, false, moveFocus);
  if (garment && Object.hasOwn(coats, garment[1])) {
    const c = coats[garment[1]];
    openCoat(c.i);
    dlg.close();
    main.dataset.garmentId = c.i;
    main.innerHTML = $('#inside').innerHTML;
    $('#inside').innerHTML = '';
    $('.hero').hidden = true;
    setPageMetadata(garmentHref(c.i), c.t + ' · Military Wool', c.id);
  } else if (!location.hash && (!filename || filename === 'index')) {
    setPageMetadata(new URL('.', siteBase).pathname, document.title, countries.us.note);
  }
}
window.addEventListener('hashchange', () => restoreRoute());
window.addEventListener('popstate', () => restoreRoute());
restoreRoute(false);
