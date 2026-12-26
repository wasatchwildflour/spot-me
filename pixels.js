// Pixel art for the Cycle page. Each picture is rows of letters, one letter per pixel, and each letter is a
// color in PAL ("." is see-through). To change one, edit the letters; every row of a picture is the same width.
const PAL = {
  K: "#3a2b40", W: "#ffffff", R: "#ee5077", r: "#c9335c", P: "#ffb3c6", M: "#a3264f", C: "#ff8fa6",
  Y: "#ffd966", y: "#f0b32e", O: "#f79a4b", o: "#d97a2b", G: "#7ccf7f", g: "#47a35c", T: "#43cfc0", t: "#1ba596",
  V: "#a08af0", v: "#7a61d6", L: "#d6cbff", D: "#6fb7f5", d: "#3f86d0", N: "#6d7484", n: "#cfd4dc",
  B: "#7c4d33", b: "#c78d5c", e: "#f3dcb8", E: "#ffe9a8", H: "#f2c94c", h: "#dcab2e", S: "#f8d3ae", s: "#e6b48e",
};
const ART = {
  /* The four phases, 16 x 16 */
  p: [
    "................",
    ".......KK.......",
    "......KRRK......",
    "......KRRK......",
    ".....KRRRRK.....",
    "....KRPRRRRK....",
    "....KRPRRRRK....",
    "...KRPRRRRRRK...",
    "...KRRRRRRRRK...",
    "..KRRKRRRRKRRK..",
    "..KRRKRRRRKRRK..",
    "..KRCRRKKRRCRK..",
    "..KrRRRRRRRRrK..",
    "...KrRRRRRRrK...",
    "....KKrrrrKK....",
    "......KKKK......",
  ],
  f: [
    "................",
    "..KKK......KKK..",
    ".KGGGK....KGGGK.",
    ".KGGGGK..KGGGgK.",
    "..KGGGGKKGGGgK..",
    "...KKGGGGGgKK...",
    ".....KKGgKK.....",
    "......KGgK......",
    "..KKKKKGgKKKKK..",
    ".KOOOOOOOOOOOOK.",
    ".KoooooooooooOK.",
    "..KOOOOOOOOOOK..",
    "..KOKOOOOOOKOK..",
    "..KCKOOKKOOKCK..",
    "...KOOOOOOOOK...",
    "....KKKKKKKK....",
  ],
  o: [
    "..KKKK....KKKK..",
    ".KTTTTK..KTTTTK.",
    "KTTTTTTKKTTTTTTK",
    "KTTTTKKKKKKTTTTK",
    "KTTTKYYYYYYKTTTK",
    "KTTKYYYYYYYYKTTK",
    ".KKKYYYYYYYYKKK.",
    "..KYYKYYYYKYYK..",
    "..KYYKYYYYKYYK..",
    ".KKKCYYKKYYCKKK.",
    "KTTKYYYYYYYYKTTK",
    "KTTTKYYYYYYKTTTK",
    "KTTTTKKKKKKTTTTK",
    "KtTTTTTKKTTTTTtK",
    ".KttttK..KttttK.",
    "..KKKK....KKKK..",
  ],
  l: [
    "..........KKK...",
    ".....KKKKKvvvK..",
    "...KKvvvvvvvvvK.",
    "..KWWWWWWWWWWKWK",
    ".KWWWWWWWWWWWWKK",
    ".KLLLLLLLLLLLLK.",
    "KLLLLLLLLLLLLLVK",
    "KLLLLLLLLLLLLLVK",
    "KLKLLKLLLLKLLKVK",
    "KLLKKLLLLLLKKLVK",
    "KLCCLLLKKLLLCCVK",
    ".KLLLLLLLLLLLVK.",
    ".KVLLLLLLLLLVVK.",
    "..KVVLLLLLLVVK..",
    "...KKVVVVVVKK...",
    ".....KKKKKK.....",
  ],
  /* Moods, 12 x 12 */
  calm: ["....KKKK....", "..KKTTTTKK..", ".KTTTTTTTTK.", ".KTTTTTTTTK.", "KTTTTTTTTTTK", "KTKKTTTTKKTK", "KTTTTTTTTTTK", "KTCTKTTKTCTK", ".KTTTKKTTTK.", ".KTTTTTTTtK.", "..KKttttKK..", "....KKKK...."],
  happy: ["....KKKK....", "..KKYYYYKK..", ".KYYYYYYYYK.", ".KYYYYYYYYK.", "KYYKYYYYKYYK", "KYYKYYYYKYYK", "KYYYYYYYYYYK", "KCYKKKKKKYCK", ".KYKMMMMKYK.", ".KYYKKKKYyK.", "..KKyyyyKK..", "....KKKK...."],
  energetic: ["y...KKKK...y", "..KKOOOOKK..", ".KOOOOOOOOK.", ".KOYOOOOYOK.", "KOYWYOOYWYOK", "KOOYOOOOYOOK", "KOOOOOOOOOOK", "KOOKKKKKKOOK", ".KOKWWWWKOK.", ".KOOKMMKOoK.", "y.KKooooKK..", "....KKKK...y"],
  swings: ["....KKKK....", "..KKYYDDKK..", ".KYYYYDDDDK.", ".KYYYYDDDDK.", "KYYKYYDDKDDK", "KYYKYYDDKDDK", "KYYYYYDDDDDK", "KYKYYYDKKDDK", ".KYKKYKDDKK.", ".KYYYYDDDdK.", "..KKyyddKK..", "....KKKK...."],
  irritated: ["....KKKK....", "..KKRRRRKK..", ".KRRRRRRRRK.", ".KKRRRRRRKK.", "KRRKRRRRKRRK", "KRRKKRRKKRRK", "KRRRRRRRRRRK", "KRRRKKKKRRRK", ".KRKRRRRKRK.", ".KRRRRRRRrK.", "..KKrrrrKK..", "....KKKK...."],
  sad: ["....KKKK....", "..KKDDDDKK..", ".KDDDDDDDDK.", ".KDDDDDDDDK.", "KDDKDDDDKDDK", "KDDKDDDDKDDK", "KDDWDDDDDDDK", "KDDWDKKDDDDK", ".KDDKDDKDDK.", ".KDDDDDDDdK.", "..KKddddKK..", "....KKKK...."],
  anxious: ["....KKKK..DD", "..KKLLLLKKDD", ".KLLLLLLLLK.", ".KLWWLLWWLK.", "KLLWKLLKWLLK", "KLLWWLLWWLLK", "KLLLLLLLLLLK", "KLKLKLKLKLLK", ".KLKLKLKLKK.", ".KLLLLLLLVK.", "..KKVVVVKK..", "....KKKK...."],
  foggy: ["....KKKK....", "..KKnnnnKK..", ".KnnnnnnnnK.", ".KnnnnnnnnK.", "KnKKKnnKKKnK", "KnnNKnnNKnnK", "KnnnnnnnnnnK", "KnnnKKKKnnnK", ".KK.KnnKKKK.", "KWWKKKKWWWWK", "KWWWWWWWWWWK", ".KKKKKKKKKK."],
  /* Symptoms, 12 x 12 */
  fine: [".....KK.....", "....KYYK....", "....KYYK....", ".KKKKYYKKKK.", "KYYYYYYYYYYK", ".KYYKYYKYYK.", "..KYKYYKYK..", "..KYYYYYYK..", ".KYYYKKYYYK.", ".KYYKKKKYYK.", ".KKK....KKK.", "............"],
  cramps: ["......KKKK..", ".....KRRRK..", "....KRRRK...", "...KRRRK....", "..KRRRKKKK..", "..KRRRRRRK..", "...KKKRRRK..", ".....KRRK...", "....KRRK....", "....KRK.....", "...KKK......", "............"],
  headache: [".R..R..R..R.", "..R.R..R.R..", "....KKKK....", "..KKYYYYKK..", ".KYYYYYYYYK.", "KYKYYYYYYKYK", "KYYKYYYYKYYK", "KYKYYYYYYKYK", "KYYYYYYYYYYK", ".KYYYKKYYYK.", "..KKYYYYKK..", "....KKKK...."],
  bloating: ["...KKKKKK...", "..KDDDDDDK..", ".KDWWDDDDDK.", ".KDWDDDDDDK.", ".KDDDDDDDDK.", ".KDDDDDDDdK.", "..KDDDDDdK..", "...KKDDKK...", ".....KK.....", "....K.......", ".....K......", "......K....."],
  tender: ["..KK....KK..", ".KRRK..KRRK.", "KRPRRKKRRRRK", "KRPRRRRRRRRK", "KRRRRReeRRRK", ".KRRReebeRK.", "..KReebeeK..", "..KebeeRRK..", "...KeeRRK...", "....KRRK....", ".....KK.....", "............"],
  acne: ["....KKKK....", "..KKSSSSKK..", ".KSSSSSSRSK.", ".KSRSSSSSSK.", "KSSKSSSSKSSK", "KSSKSSSSKSSK", "KSRSSSSSSSSK", "KSSSSSSSRRSK", ".KSSKKKKRRK.", ".KSSSSSSSsK.", "..KKssssKK..", "....KKKK...."],
  backache: ["....KKKK....", "...KHHHHK...", "...KHHHHK...", "...KhHHhK...", "..KKKssKKK..", ".KSSSSSSSSK.", "KSSKSSSSKSSK", "KSSKSssSKSSK", "KSSKSRRSKSSK", "KSK.KRRK.KSK", ".K.KddddK.K.", "...KddddK..."],
  tired: ["............", ".......KKKKK", ".......KDDDK", ".......KKDKK", "KKKKKKKKDKK.", "KDDDDDKKDDDK", "KKKKDDKKKKKK", "..KDDKK.....", ".KDDKK......", "KDDKKKKK....", "KDDDDDDK....", "KKKKKKKK...."],
  cravings: ["....KKKKK...", "..KKbbbbbK..", ".KbbbBBbbK..", ".KbBbBBbKK..", "KbbbbbbbbKKK", "KbbbbbBbbbbK", "KbBBbbbbbbbK", "KbBBbbbBBbbK", ".KbbbbbBBbK.", ".KbbBbbbbbK.", "..KKbbbbKK..", "....KKKK...."],
  insomnia: ["....KKKK....", "..KKYYK...y.", ".KYYYK...yyy", ".KYYK.....y.", "KYYYK.......", "KYYYK..y....", "KYYYYK......", "KYYYYYKKKKK.", ".KYYYYYYYYK.", ".KyYYYYYYyK.", "..KKyyyyKK..", "....KKKK...."],
  nausea: ["....KKKK....", "..KKGGGGKK..", ".KGGGGGGGGK.", ".KKGGGGGGKK.", "KGGKGGGGKGGK", "KGKGGGGGGKGK", "KGGGGGGGGGGK", "KGGKKGGKKGGK", ".KGGGKKGGGK.", ".KGGGGGGGgK.", "..KKggggKK..", "....KKKK...."],
  spotting: ["..K.........", ".KRK........", "KPRRK....K..", "KRRRK...KRK.", ".KKK...KPRRK", ".......KRRRK", "........KKK.", "...K........", "..KRK.......", ".KPRRK......", ".KRRRK......", "..KKK......."],
  /* Flow and energy, 12 x 12 */
  flow1: ["............", ".....KK.....", "....KRRK....", "....KRRK....", "...KRRRRK...", "...KRPRRK...", "..KRPRRRRK..", "..KRRRRRRK..", "..KrRRRRrK..", "...KrrrrK...", "....KKKK....", "............"],
  flow2: ["............", "..K.........", ".KRK........", ".KRK....K...", "KPRRK..KRK..", "KPRRK..KRK..", "KRRRK.KPRRK.", "KrRrK.KPRRK.", ".KKK..KRRRK.", "......KrRrK.", ".......KKK..", "............"],
  flow3: ["............", ".....K......", "....KRK.....", "...KPRRK....", "...KRRRK....", "..K.KKK..K..", ".KRK....KRK.", "KPRRK..KPRRK", "KRRRK..KRRRK", "KrRrK..KrRrK", ".KKK....KKK.", "............"],
  energy1: ["............", "............", ".KKKKKKKKK..", "KWWWWWWWWWK.", "KWRRWWWWWWKK", "KWRRWWWWWWKK", "KWRRWWWWWWKK", "KWRRWWWWWWKK", "KWWWWWWWWWK.", ".KKKKKKKKK..", "............", "............"],
  energy2: ["............", "............", ".KKKKKKKKK..", "KWWWWWWWWWK.", "KWyyWyyWWWKK", "KWyyWyyWWWKK", "KWyyWyyWWWKK", "KWyyWyyWWWKK", "KWWWWWWWWWK.", ".KKKKKKKKK..", "............", "............"],
  energy3: ["............", "............", ".KKKKKKKKK..", "KWWWWWWWWWK.", "KgWggWggWgKK", "KgWggWggWgKK", "KgWggWggWgKK", "KgWggWggWgKK", "KWWWWWWWWWK.", ".KKKKKKKKK..", "............", "............"],
  /* Small marks */
  crown: ["Y...YY...Y", "YY.YYYY.YY", "YYYYRRYYYY", "YYYYYYYYYY", "yyyyyyyyyy"],
  bell: ["NN......NN", "NN......NN", "NNnnnnnnNN", "NN......NN", "NN......NN"],
  heart: [".RR.RR.", "RPRRRRR", "RRRRRRR", ".RRRRR.", "..RRR..", "...R..."],
};
const made = {};
// px("happy", 36): the picture as an SVG, `size` pixels wide. One path per color keeps the page light.
export function px(name, size = 32, cls = "") {
  const rows = ART[name]; if (!rows) return "";
  const w = rows[0].length, h = rows.length;
  if (!made[name]) {
    const by = {};
    rows.forEach((row, y) => { for (let x = 0; x < w;) { const c = row[x]; let n = 1; while (x + n < w && row[x + n] === c) n++; if (PAL[c]) by[c] = (by[c] || "") + `M${x} ${y}h${n}v1h-${n}z`; x += n; } });
    made[name] = Object.entries(by).map(([c, d]) => `<path fill="${PAL[c]}" d="${d}"/>`).join("");
  }
  return `<svg class="px${cls ? " " + cls : ""}" width="${size}" height="${Math.round(size * h / w)}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${made[name]}</svg>`;
}
export const pxNames = () => Object.keys(ART);
export const pxBad = () => Object.entries(ART).filter(([, r]) => r.some(x => x.length !== r[0].length || /[^.]/.test(x.replace(/[A-Za-z]/g, c => PAL[c] ? "." : "!")))).map(([n, r]) => n + ": " + r.map((x, i) => x.length !== r[0].length ? `row ${i} is ${x.length}` : "").filter(Boolean).join(", "));
