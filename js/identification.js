// Research notes and close-ups for the U.S. ID guide; no catalog IDs are added.
const markingReferences = {
  marine: 'https://www.quanonline.com/military/military_reference/american/wwii_uniforms/usmcuni1.php',
  underarm: 'https://www.ttmilitaria.com/product/ua893/',
  marineSizing: 'https://www.reddit.com/r/reenactors/comments/m9w6kj/',
  armySizing: 'https://www.90thidpg.us/Equipment/Articles/WWIIUniforms/index.html',
  trousers: 'https://usww2uniforms.com/8-83.html',
  marineTrousers: 'https://www.px-monkey.com/en/ww-ii/green-dress-usmc-ww-ii/'
};

function markingFigure(path, alt, caption, source, credit) {
  return `<figure class="marking-figure"><a href="${path}" target="_blank" rel="noreferrer" aria-label="Enlarge: ${alt} (opens in a new tab)"><img src="${path}" alt="${alt}" loading="lazy" decoding="async"></a><figcaption>${caption}<br>${link(source, credit)} · Select image to enlarge</figcaption></figure>`;
}

function markingsGuide() {
  return `<section class="markings-guide" aria-labelledby="markings-title">
<div class="bar"><div><small>U.S. field notes / WWII</small><h2 id="markings-title">Inside the uniform</h2></div><button onclick="go(2)">Fit reference</button></div>
<p>Read the size, maker and date as separate clues. A stamp identifies a marking on one surviving garment; it does not prove who wore it, where it served, or how it fits today.</p>
<div class="two">
<div class="panel"><h3>Marine Corps · underarm stamps</h3>
${markingFigure('images/guide-usmc-5m.jpg','Blue 5M size and contractor stamp on a Marine tunic lining','A photographed 5M tunic stamp: the size is above the faded contractor and date lines.','https://www.quanonline.com/military/military_reference/american/wwii_uniforms/usmcuni1.php','MilitaryItems.com / Quanonline')}
<p>Start inside the wearer’s left underarm, then check the opposite side and the sleeve lining. Surviving wool tunics and overcoats have marks in this area; do not treat the left side as an absolute rule.</p>
<p>On this example, <b>5M</b> is legible above a contractor line, the number <b>46231</b>, and <b>1944</b>. The source identifies the maker as College Hall. Faded letters should stay uncertain—record what is visible instead of filling in a date or contract from memory.</p>
<p class="sub">Compare the ${link(markingReferences.marine,'5M tunic reference')} and a ${link(markingReferences.underarm,'1941–42 overcoat with an armpit stamp')}. Marks vary with garment, contractor and period. <a href="images/guide-usmc-tunic.jpg" target="_blank" rel="noreferrer">View the complete 5M tunic photograph</a>.</p></div>
<div class="panel"><h3>Army · sewn contract labels</h3>
${markingFigure(photos['23_1'][0],'Army roll-collar overcoat label with size 36R, contract and specification details','Existing catalog close-up: a 36R roll-collar overcoat label. The photograph is small; enlarge it without assuming every faded character is readable.',photos['23_1'][1],'Rare Gear USA / original catalog source')}
<p>Separate the garment description, maker, contract date, specification date, stock number and size. <b>P.Q.D. No. 164</b> identifies a specification; it is not a chest measurement. A specification’s date and a contract’s date can differ.</p>
<p><b>36R</b> is the size on this example. For a coat marked <b>40S</b> or <b>40R</b>, 40 refers to nominal body chest size in inches, while the letter describes length. It does not mean the coat measures 40 inches around the outside.</p>
<p class="sub">${link(markingReferences.armySizing,'Army uniform sizing primer')} · <button class="bare" onclick="openCoat(0);photo(1)">Inspect the Army coat</button></p></div>
</div>
<details class="panel marking-details" open><summary>6L, 5M, 40S and 40R · what the codes tell you</summary>
<div class="scroll"><table><caption>Reading period codes without inventing a modern conversion</caption><thead><tr><th scope="col">Mark</th><th scope="col">How to read it</th><th scope="col">Modern comparison</th></tr></thead><tbody>
<tr><th scope="row">USMC 6L</th><td>Numeric size grade 6, long-length category.</td><td>Neither “6 litres” nor a modern size Large. Establish the garment type and measure the actual example.</td></tr>
<tr><th scope="row">USMC 5M</th><td>Numeric size grade 5, medium-length category in the period numbered system.</td><td>The M is not a promise of modern Medium chest size. A fitted tunic and an overcoat are different cuts.</td></tr>
<tr><th scope="row">Army 40S</th><td>Nominal 40-inch body chest, short length.</td><td>A modern 40 Short is a starting comparison, not a guaranteed fit.</td></tr>
<tr><th scope="row">Army 40R</th><td>Nominal 40-inch body chest, regular length.</td><td>Compare shoulder, chest, sleeve and back measurements with the 40S; do not assume every dimension is identical except the hem.</td></tr>
</tbody></table></div>
<p class="sub">The Marine S / M / L interpretation is supported here by a ${link(markingReferences.marineSizing,'collector discussion of the numbered system')}, not a verified wartime fitting table. No universal numeric-to-inch conversion is asserted. The ${link(markingReferences.armySizing,'Army primer')} explains chest-based coat sizing. Modern retail S / M / L varies by brand.</p>
<h4>Why the same person might wear different codes</h4>
<p>Reference profile No. 01 records a <b>6L overcoat</b> at 20″ shoulders, 21″ flat chest and 24″ outer sleeve. Its <b>5M service jacket</b> measures 18″ shoulders, 18″ flat chest and 24″ outer sleeve, and was recorded as tight. That does not establish that 6L and 5M are equivalent. It shows why the actual cut, layering allowance and surviving dimensions matter more than the code alone.</p>
<p>Button the garment, measure without stretching, and compare it with a similar coat that fits. Double the flat chest only to estimate the garment’s circumference—not the wearer’s chest size. Check sleeve endpoints, shrinkage, alterations and lining thickness.</p></details>
<details class="panel marking-details" open><summary>Green wool trousers · waistband, pockets and fit</summary>
<p>Marine forest-green service trousers and Army olive-drab wool trousers deserve separate identification. “Dress greens” is a loose seller description, not a sufficient pattern or date. This section covers WWII examples; later green uniforms need their own evidence.</p>
<div class="two">
${markingFigure('images/guide-usmc-trouser-fly.jpg','Button fly and upper front of green wool Marine trousers','Marine service-trouser example from a dealer-attributed WWII uniform grouping. Colour and a button fly alone do not authenticate it.',markingReferences.marineTrousers,'PX Monkey')}
${markingFigure('images/guide-usmc-waistband.jpg','Interior waistband and pocket lining with name stencil and additional handwritten marks','The name stencil is distinct from other handwriting. Do not read every number as an original size, contract or manufacture date.',markingReferences.marineTrousers,'PX Monkey')}
</div>
<p><b>Marine examples:</b> examine the inner waistband and pocket bags for size, maker and ownership marks. The illustrated group has different names on its tunic and trousers, so a set sold together is not proof that the pieces originally belonged together. ${link(markingReferences.marineTrousers,'View the complete source grouping')}.</p>
<p><b>Army wool service trousers:</b> the 8-83B reference lists size marks inside the right waistband, on small waistband tags, or above the right rear pocket; size also appears on contract labels from 1941. It places the contractor label on the outward face of the right front pocket bag. Turn the pocketing out gently to inspect it. ${link(markingReferences.trousers,'See the specification and labeling reference')}.</p>
<h4>Measure the trousers, not the modern jeans label</h4>
<p>A waist × inseam marking is different from a coat’s chest-and-length code. Button the waistband and align it flat, measure across and double it; also request the inseam, front rise, seat, thigh and available hem allowance. A higher rise sits at a different body position from modern low-rise jeans. Altered waists and shortened hems can make the surviving dimensions differ from the stamp.</p>
<p class="sub">For example, an 18½″ flat waistband is about 37″ around the garment. It is not automatically equivalent to jeans sold as a size 37. Reference profile No. 01’s trouser notes are a case study, not a size chart.</p></details>
<details class="panel marking-details"><summary>Where else to look · a seller-photo checklist</summary>
<div class="scroll"><table><thead><tr><th scope="col">Garment</th><th scope="col">Ask to see</th><th scope="col">Read separately</th></tr></thead><tbody>
<tr><th scope="row">Marine wool tunic / overcoat</th><td>Both underarm interiors, upper sleeve lining, and any visible neck or pocket marks.</td><td>Size grade, contractor/depot, date, owner stencil.</td></tr>
<tr><th scope="row">Army wool coat</th><td>Neck size mark, lining and inside pockets; ask the seller to show where a loose label was found.</td><td>Size, contract date, specification date, stock number.</td></tr>
<tr><th scope="row">Army wool trousers</th><td>Right waistband, rear-pocket area and both faces of right front pocketing.</td><td>Waist/inseam, contractor, alterations.</td></tr>
<tr><th scope="row">Marine green trousers</th><td>Full inside waistband and pocket bags, plus the fly and seams.</td><td>Factory marks versus names, laundry or later dealer writing.</td></tr>
<tr><th scope="row">Navy peacoat</th><td>Neck label and interior pockets/lining; compare with the existing Navy tag plate below.</td><td>Maker or Naval Clothing Factory wording, size and any dated contract.</td></tr>
</tbody></table></div>
<p>Locations are an inspection checklist, not a claim that every garment carries a label in each place. Ask for one overall interior photograph plus square-on close-ups in diffuse light. Do not wet, scrub or chalk a faint stamp. A missing label leaves uncertainty; a convincing label alone does not authenticate the garment.</p>
</details>
</section>`;
}
