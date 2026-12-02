// Proofline venture pitch deck (JADS Data Entrepreneurship in Action, due 8 Dec 2026)
// Build: node build_deck.js  ->  Proofline venture deck v1.pptx
// Plan: Rickipedia/03 - School/Courses/Data Entrepreneurship in Action/Venture/Venture pitch deck - content audit and layout.md
const pptxgen = require("pptxgenjs");
const path = require("path");
const { applyTheme } = require("./apply_theme.js");

const OUT = process.argv[2] || "Proofline venture deck v1.pptx";

// Proofline look (Update 3 deck v8)
const HEX = {
  ink: "100904", bark: "382416", cream: "FFF8EE", panel: "FFEDD7",
  ember: "DC5000", muted: "6C5F51", line: "40372E", white: "FFFFFF", soft: "F3D9BD",
};
const THEME = {
  name: "Proofline",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.ink, lt1: HEX.white, dk2: HEX.bark, lt2: HEX.cream,
    accent1: HEX.ember, accent2: HEX.bark, accent3: HEX.muted, accent4: HEX.panel,
    accent5: HEX.line, accent6: HEX.soft, hlink: HEX.ember, folHlink: HEX.muted,
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.author = "Proofline team";
pres.company = "Proofline";
pres.title = "Proofline venture pitch deck";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const INK = C.text1, BARK = C.text2, WHITE = C.background1, CREAM = C.background2;
const EMBER = C.accent1, MUTED = C.accent3, PANEL = C.accent4, LINE = C.accent5, SOFT = C.accent6;

const W = 13.333, H = 7.5, MX = 0.6, CW = W - 2 * MX;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "PL_CONTENT",
  background: { color: HEX.cream },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.42, w: CW, h: 1.0,
      fontSize: 30, bold: true, color: INK, valign: "top", align: "left", margin: 0 }, text: "Title" } },
    { text: { text: "Proofline", options: { x: MX, y: H - 0.48, w: 3, h: 0.3, fontSize: 11,
      bold: true, color: MUTED, margin: 0 } } },
  ],
  slideNumber: { x: W - MX - 0.6, y: H - 0.48, w: 0.6, h: 0.3, fontSize: 11, color: MUTED, align: "right" },
});
pres.defineSlideMaster({
  title: "PL_DARK",
  background: { color: HEX.bark },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.42, w: CW, h: 1.0,
      fontSize: 30, bold: true, color: CREAM, valign: "top", align: "left", margin: 0 }, text: "Title" } },
  ],
  slideNumber: { x: W - MX - 0.6, y: H - 0.48, w: 0.6, h: 0.3, fontSize: 11, color: SOFT, align: "right" },
});
pres.defineSlideMaster({ title: "PL_COVER", background: { color: HEX.bark }, objects: [] });

// ---------- helpers ----------
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 16, color: INK, valign: "top" }, o));
const box = (s, x, y, w, h, fill, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE,
  Object.assign({ x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08 }, o));

// Status tags: TO FILL (team input), TO VERIFY, HYPOTHESIS, ILLUSTRATIVE
function tag(s, x, y, text, kind = "fill", w) {
  const solid = kind === "fill";
  const width = w || (0.14 + text.length * 0.085);
  s.addText(text, {
    isTextBox: true, x, y, w: width, h: 0.3, fontSize: 10.5, bold: true, margin: [0, 6, 0, 6],
    align: "center", valign: "middle", charSpacing: 0.5,
    color: solid ? WHITE : EMBER,
    fill: { color: solid ? EMBER : CREAM },
    line: { color: EMBER, width: 1 },
    shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06,
  });
}
const source = (s, text, dark = false) => T(s, text, { x: MX, y: H - 1.05, w: CW - 1.9, h: 0.5, fontSize: 10.5,
  color: dark ? SOFT : MUTED, valign: "bottom" });
const content = (title, section) => {
  const s = pres.addSlide({ masterName: "PL_CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  return s;
};
const Y0 = 1.6; // content top

// ================= Opening =================
pres.addSection({ title: "Opening" });
{
  const s = pres.addSlide({ masterName: "PL_COVER", sectionTitle: "Opening" });
  T(s, "PROOFLINE", { x: MX + 0.1, y: 1.0, w: 6, h: 0.4, fontSize: 14, bold: true, color: EMBER, charSpacing: 4 });
  T(s, "See your whole route\nto a CE mark", { x: MX + 0.1, y: 1.6, w: 9.0, h: 2.2, fontSize: 50, bold: true, color: CREAM, valign: "top" });
  T(s, "Certification readiness for software and AI medical devices", { x: MX + 0.1, y: 3.95, w: 8.2, h: 0.5, fontSize: 20, color: SOFT });
  T(s, "Gilbert  ·  Rick de Rijk  ·  Thom Verzantvoort  ·  Tycho", { x: MX + 0.1, y: 5.55, w: 8.4, h: 0.4, fontSize: 16, bold: true, color: CREAM });
  T(s, "Team 32  ·  JADS Data Entrepreneurship in Action  ·  December 2026", { x: MX + 0.1, y: 6.0, w: 8.4, h: 0.4, fontSize: 13, color: SOFT });
  // motif: the five-step route as a vertical rail of nodes
  const steps = ["Qualify", "Quality system", "Technical file", "Submit and answer", "Stay certified"];
  const rx = 10.0;
  s.addShape(pres.shapes.LINE, { x: rx + 0.17, y: 1.25, w: 0, h: 4.6, line: { color: SOFT, width: 1.5 } });
  steps.forEach((t, i) => {
    const y = 1.1 + i * 1.15, hot = i === 2 || i === 3;
    s.addShape(pres.shapes.OVAL, { x: rx, y, w: 0.34, h: 0.34, fill: { color: hot ? EMBER : HEX.bark }, line: { color: hot ? EMBER : SOFT, width: 1.5 } });
    T(s, t, { x: rx + 0.55, y: y - 0.02, w: 2.3, h: 0.4, fontSize: 14, color: hot ? CREAM : SOFT, bold: hot, valign: "middle" });
  });
  tag(s, MX + 0.1, 4.6, "TO FILL: logo, team photo if wanted", "fill");
  s.addNotes("Draft talking points (script follows later).\n" +
    "Introduce Proofline in one line: a platform that shows a medtech team its whole route to a CE mark: what is required, what is done, which evidence is missing, and what the notified body will likely ask.\n" +
    "Speaker: TO FILL.\nSource: Thom's shared story (Q&A cheat sheet, 1 Dec 2026).\nOpen: Gilbert's and Tycho's surnames, logo.");
}

// ================= Problem =================
pres.addSection({ title: "Problem" });
{
  const s = content("Certification, not the product, is where medical software gets stuck", "Problem");
  // left: the story
  box(s, MX, Y0, 4.6, 4.55, PANEL);
  T(s, "THE MOMENT IT STALLS", { x: MX + 0.35, y: Y0 + 0.35, w: 4, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "A team has a working AI device. Then the file goes to the notified body, and the questions come back one round at a time.",
    { x: MX + 0.35, y: Y0 + 0.8, w: 3.9, h: 2.0, fontSize: 19, bold: true, color: INK });
  T(s, "Manufacturers do not know what evidence is expected, so each round adds months.",
    { x: MX + 0.35, y: Y0 + 2.85, w: 3.9, h: 0.9, fontSize: 15, color: MUTED });
  tag(s, MX + 0.35, Y0 + 3.9, "TO FILL: real example (Gilbert or Peter)", "fill");
  // right: three numbers
  const stats = [
    ["13 to 24", "months", "to certify, as reported by 89% of notified bodies"],
    ["58%", "", "of that time sits with the manufacturer"],
    ["39%", "", "of refusals name an incomplete application as a reason"],
  ];
  stats.forEach(([n, u, l], i) => {
    const y = Y0 + i * 1.55;
    s.addText([{ text: n, options: { fontSize: 46, bold: true, color: i === 0 ? EMBER : INK } },
      { text: u ? "  " + u : "", options: { fontSize: 20, bold: true, color: INK } }],
      { isTextBox: true, x: 5.75, y, w: 3.6, h: 1.0, margin: 0, valign: "middle" });
    T(s, l, { x: 9.35, y: y + 0.12, w: 3.35, h: 0.8, fontSize: 16, color: INK, valign: "middle" });
    if (i < 2) s.addShape(pres.shapes.LINE, { x: 5.75, y: y + 1.27, w: 6.95, h: 0, line: { color: SOFT, width: 1 } });
  });
  source(s, "Source: EU notified body surveys (14th and 20th edition), as quoted in Gilbert's investor pitch research. 39% is a share of refusals (n = 650, several reasons possible), not of all applications.");
  tag(s, W - MX - 1.55, H - 0.92, "TO VERIFY at source", "verify", 1.55);
  s.addNotes("Draft talking points.\n" +
    "Every medtech team builds for the patient; certification is where the innovation gets stuck. Lead with one concrete example, then the numbers.\n" +
    "Say it exactly: 13 to 24 months to certification (60% of notified bodies say 13 to 18, 29% say 19 to 24). 58% of process time sits with the manufacturer (average estimate of 44 notified bodies). In 39% of refusals an incomplete application was one of the reasons. Do NOT say 'two years on average' and do NOT promise a speed-up.\n" +
    "Open: open the survey itself and confirm the three figures; a real example from Gilbert or the Peter Reijntjes interview.");
}
{
  const s = content("We start narrow: software and AI devices before their first submission", "Problem");
  // nested shells
  const rings = [
    ["European medtech companies", "36,000+, about 90% SMEs", PANEL, INK],
    ["Dutch device manufacturers", "291 registered", SOFT, INK],
    ["Software and AI devices", "class IIa and IIb", HEX.bark, CREAM],
  ];
  let x = MX, y = Y0, w = 6.3, h = 4.75;
  rings.forEach(([a, b, fill, col]) => {
    box(s, x, y, w, h, fill === HEX.bark ? BARK : fill);
    s.addText([{ text: a, options: { bold: true } }, { text: "   " + b, options: {} }],
      { isTextBox: true, x: x + 0.25, y: y + 0.12, w: w - 0.5, h: 0.4, fontSize: 14, color: col, margin: 0, valign: "middle" });
    x += 0.35; y += 0.62; w -= 0.7; h -= 0.9;
  });
  box(s, x, y, w, h, EMBER);
  T(s, "Our first customer", { x: x + 0.25, y: y + 0.2, w: w - 0.5, h: 0.35, fontSize: 13, bold: true, color: WHITE });
  T(s, "Dutch startups and scale-ups, 6 to 18 months before their first MDR submission",
    { x: x + 0.25, y: y + 0.6, w: w - 0.5, h: 1.1, fontSize: 17, bold: true, color: WHITE });
  // right column
  const rx = 7.4, rw = W - MX - rx;
  T(s, "WHO BUYS", { x: rx, y: Y0, w: rw, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "The founder, CTO or regulatory lead of a pre-certification manufacturer.", { x: rx, y: Y0 + 0.38, w: rw, h: 0.75, fontSize: 16 });
  T(s, "WHY SOFTWARE FIRST", { x: rx, y: Y0 + 1.4, w: rw, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, [
    { text: "Almost all medical software is class IIa or higher (MDR Rule 11), so it needs a notified body.", options: { bullet: true, breakLine: true } },
    { text: "Its evidence is already digital: Git, MLflow, test runs.", options: { bullet: true, breakLine: true } },
    { text: "It matches what our data science team can read.", options: { bullet: true } },
  ], { x: rx, y: Y0 + 1.78, w: rw, h: 2.2, fontSize: 16, paraSpaceAfter: 8 });
  tag(s, rx, Y0 + 4.2, "TO FILL: bottom-up list of target companies", "fill");
  source(s, "Sources: MedTech Europe, Facts and Figures 2026; Dialogic (2025), Dutch MedTech inventory. Both counts are broad: no source isolates class IIa/IIb software makers.");
  s.addNotes("Draft talking points.\n" +
    "Who feels it most: a narrow first segment. Software and AI devices in class IIa/IIb, Dutch teams 6 to 18 months before their first submission, at route steps 3 and 4.\n" +
    "Be honest that 291 and 36,000 are broad denominators; the real segment is smaller and still has to be counted bottom-up.\n" +
    "Sources: Thom's One-Pager (Update 4); break-even research (MedTech Europe, Dialogic).");
}

// ================= Solution and product =================
pres.addSection({ title: "Solution and product" });
{
  const s = content("Proofline shows a team its whole route to a CE mark", "Solution and product");
  const steps = ["Qualify and classify", "Build the quality system", "Complete the technical file", "Submit and answer", "Stay certified"];
  const sw = 2.5, gap = -0.12;
  steps.forEach((t, i) => {
    const hot = i === 2 || i === 3, x = MX + i * (sw + gap);
    s.addShape(i === 0 ? pres.shapes.PENTAGON : pres.shapes.CHEVRON, { x, y: Y0 + 0.1, w: sw, h: 1.45,
      fill: { color: hot ? EMBER : PANEL }, line: { color: hot ? EMBER : PANEL } });
    T(s, [{ text: String(i + 1), options: { fontSize: 20, bold: true, breakLine: true } }, { text: t, options: { fontSize: 15, bold: true } }],
      { x: x + (i === 0 ? 0.25 : 0.78), y: Y0 + 0.1, w: sw - (i === 0 ? 0.75 : 1.2), h: 1.45, color: hot ? WHITE : INK, valign: "middle" });
  });
  // bracket label
  T(s, "WHERE WE START", { x: MX + 2 * (sw + gap) + 0.35, y: Y0 + 1.7, w: 4.5, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  // four questions
  const qs = [["What is required", "for this device and class"], ["What is done", "and where the evidence lives"], ["What is missing", "before the file goes in"], ["What they will ask", "the likely notified body questions"]];
  const cw = (CW - 3 * 0.3) / 4;
  qs.forEach(([a, b], i) => {
    const x = MX + i * (cw + 0.3);
    box(s, x, Y0 + 2.35, cw, 1.55, WHITE, { line: { color: SOFT, width: 1 } });
    T(s, a, { x: x + 0.25, y: Y0 + 2.6, w: cw - 0.5, h: 0.45, fontSize: 18, bold: true, color: i === 3 ? EMBER : INK });
    T(s, b, { x: x + 0.25, y: Y0 + 3.1, w: cw - 0.5, h: 0.6, fontSize: 14, color: MUTED });
  });
  T(s, "Goal: a complete application the first time, instead of finding out one question round at a time.",
    { x: MX, y: Y0 + 4.3, w: CW, h: 0.45, fontSize: 18, bold: true, color: INK });
  s.addNotes("Draft talking points.\n" +
    "The five-step route to a CE mark; Proofline starts where files get stuck: completing the technical file and answering the notified body (steps 3 and 4).\n" +
    "Say 'likely questions', not 'predicted': auditors do not all work from one standard list (16 Nov meeting).\n" +
    "Sources: Update 4 deck slide 2; Thom's One-Pager; Thom's shared story.");
}
{
  const s = content("Version 1: a readiness check on the technical file", "Solution and product");
  // mock-up panel
  const px = MX, pw = 6.6;
  box(s, px, Y0, pw, 4.75, WHITE, { line: { color: SOFT, width: 1 } });
  T(s, "Readiness report  ·  SepsisAI v2", { x: px + 0.3, y: Y0 + 0.25, w: 4.6, h: 0.4, fontSize: 16, bold: true });
  T(s, "Fictional device, class IIa", { x: px + 0.3, y: Y0 + 0.62, w: 4.6, h: 0.3, fontSize: 12, color: MUTED });
  tag(s, px + pw - 1.55, Y0 + 0.3, "ILLUSTRATIVE", "verify", 1.3);
  const bars = [["Annex II technical documentation", 80], ["IEC 62304 software lifecycle", 65], ["AI questionnaire (Team-NB)", 40]];
  bars.forEach(([l, v], i) => {
    const y = Y0 + 1.15 + i * 0.78;
    T(s, l, { x: px + 0.3, y, w: 4.5, h: 0.3, fontSize: 13 });
    T(s, v + "%", { x: px + pw - 1.0, y, w: 0.7, h: 0.3, fontSize: 13, bold: true, align: "right" });
    s.addShape(pres.shapes.RECTANGLE, { x: px + 0.3, y: y + 0.36, w: pw - 0.6, h: 0.14, fill: { color: PANEL }, line: { color: PANEL } });
    s.addShape(pres.shapes.RECTANGLE, { x: px + 0.3, y: y + 0.36, w: (pw - 0.6) * v / 100, h: 0.14, fill: { color: v < 50 ? EMBER : BARK }, line: { color: v < 50 ? EMBER : BARK } });
  });
  box(s, px + 0.3, Y0 + 3.55, pw - 0.6, 0.95, PANEL);
  T(s, [{ text: "Likely question  ", options: { bold: true, color: EMBER } },
    { text: "How was the model validated on data it never saw? Evidence: link to the MLflow run is missing.", options: {} }],
    { x: px + 0.5, y: Y0 + 3.62, w: pw - 1.0, h: 0.8, fontSize: 13, valign: "middle" });
  // how it works
  const rx = 7.75, rw = W - MX - rx;
  T(s, "HOW IT WORKS", { x: rx, y: Y0, w: rw, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  const how = ["The team uploads its file and links its evidence (Git, MLflow, test runs).",
    "Each requirement is checked against what notified bodies publish.",
    "Every finding has a source and is checked by a person.",
    "Out comes a score per section, the gaps and the likely questions."];
  how.forEach((t, i) => {
    const y = Y0 + 0.5 + i * 0.86;
    s.addShape(pres.shapes.OVAL, { x: rx, y, w: 0.42, h: 0.42, fill: { color: BARK }, line: { color: BARK } });
    T(s, String(i + 1), { x: rx, y, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: CREAM, align: "center", valign: "middle" });
    T(s, t, { x: rx + 0.62, y: y - 0.04, w: rw - 0.62, h: 0.78, fontSize: 15 });
  });
  T(s, "The manufacturer stays responsible for the file. Proofline supports the decision; it does not make it.",
    { x: rx, y: Y0 + 4.05, w: rw, h: 0.7, fontSize: 14, bold: true, color: BARK });
  s.addNotes("Draft talking points.\n" +
    "Walk through the mock-up: a sample file goes in, a readiness report comes out. It is a mock-up of a fictional device; say so.\n" +
    "Biggest technical risk: saying a file is complete when it is not. Answer: every finding sourced, checked by a person, manufacturer stays responsible.\n" +
    "Sources: Update 4 deck mock-up (Annex II 80%, IEC 62304 65%, AI questionnaire 40%); Thom's One-Pager demo; cheat sheet 'biggest technical risk'.\nOpen: the example question is illustrative; Thom may swap in a better one.");
}
{
  const s = content("Our edge: what auditors look for, captured as data", "Solution and product");
  const cards = [
    ["Knowledge base v0", "Built from what notified bodies publish themselves, such as guidance and the AI questionnaire. Works before any expert joins."],
    ["Built with experts", "Consultants and former auditors add what they see in practice. We find their pain first and build the benefit in before we ask."],
    ["Grows with every check", "Each assessment links real questions to the requirement they concern, so the next check is sharper."],
  ];
  const cw = (CW - 2 * 0.3) / 3;
  cards.forEach(([a, b], i) => {
    const x = MX + i * (cw + 0.3);
    box(s, x, Y0, cw, 2.75, PANEL);
    T(s, "0" + (i + 1), { x: x + 0.3, y: Y0 + 0.25, w: 1, h: 0.5, fontSize: 26, bold: true, color: EMBER });
    T(s, a, { x: x + 0.3, y: Y0 + 0.85, w: cw - 0.6, h: 0.45, fontSize: 19, bold: true });
    T(s, b, { x: x + 0.3, y: Y0 + 1.35, w: cw - 0.6, h: 1.3, fontSize: 14.5, color: INK });
  });
  box(s, MX, Y0 + 3.1, CW, 1.6, BARK);
  T(s, "HOW WE PROVE IT IS REAL", { x: MX + 0.4, y: Y0 + 3.3, w: 6, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "Run a past, anonymised application blind, and compare our likely questions with the questions the notified body really asked.",
    { x: MX + 0.4, y: Y0 + 3.68, w: 8.4, h: 0.9, fontSize: 18, bold: true, color: CREAM });
  T(s, "Not built yet. Until this test passes, the edge is a claim.", { x: 9.6, y: Y0 + 3.68, w: 2.8, h: 0.9, fontSize: 14, color: SOFT });
  s.addNotes("Draft talking points.\n" +
    "LUMO's 'underlying magic': law-only tools are generic; we capture how experts and auditors actually judge evidence. Frame it as partnership with experts, not a 'second brain' (16 Nov meeting).\n" +
    "Say plainly it is not built yet, and name the proof: the blind test on a past file.\n" +
    "Sources: Update 4 slide 5; 16 Nov meeting; cheat sheet 'why would experts share'.\nIf the read runs over 10 minutes, merge this slide into the previous one.");
}

// ================= Business model =================
pres.addSection({ title: "Business model" });
{
  const s = content("The check opens the door; the subscription is the business", "Business model");
  const steps = [
    ["Readiness check", "€2,500", "per device", "Test range €1,500 to €4,000"],
    ["Paid pilot", "€3,000", "one check plus 6 months of version 1", "List value €4,900"],
    ["Subscription", "€400", "per month, per company, one device", "€4,800 a year, test range €300 to €500"],
  ];
  const gap = 0.55, cw = (CW - 2 * gap) / 3;
  steps.forEach(([a, p, u, r], i) => {
    const x = MX + i * (cw + gap), last = i === 2;
    box(s, x, Y0, cw, 2.75, last ? BARK : WHITE, last ? {} : { line: { color: SOFT, width: 1 } });
    const col = last ? CREAM : INK;
    T(s, a.toUpperCase(), { x: x + 0.3, y: Y0 + 0.25, w: cw - 0.6, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
    T(s, p, { x: x + 0.3, y: Y0 + 0.6, w: cw - 0.6, h: 0.85, fontSize: 44, bold: true, color: col });
    T(s, u, { x: x + 0.3, y: Y0 + 1.5, w: cw - 0.6, h: 0.6, fontSize: 14, color: col });
    T(s, r, { x: x + 0.3, y: Y0 + 2.15, w: cw - 0.6, h: 0.4, fontSize: 12, color: last ? SOFT : MUTED });
    if (i < 2) s.addShape(pres.shapes.RIGHT_ARROW, { x: x + cw + 0.1, y: Y0 + 1.2, w: 0.35, h: 0.35, fill: { color: EMBER }, line: { color: EMBER } });
  });
  T(s, "WHO PAYS", { x: MX, y: Y0 + 3.15, w: 5, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "The founder, quality or regulatory lead, from the budget now spent on consultants and quality software.",
    { x: MX, y: Y0 + 3.5, w: 5.6, h: 0.9, fontSize: 15 });
  T(s, "PUBLIC PRICE ANCHORS", { x: 6.75, y: Y0 + 3.15, w: 5, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, [
    { text: "Gap analysis from €1,500 (TrustedTraceMed)", options: { bullet: true, breakLine: true } },
    { text: "Clinical evaluation review from €4,000 (Qserve)", options: { bullet: true, breakLine: true } },
    { text: "Quality and technical file software €499 a month (OpenRegulatory)", options: { bullet: true } },
  ], { x: 6.75, y: Y0 + 3.5, w: 5.95, h: 1.0, fontSize: 14, paraSpaceAfter: 3 });
  source(s, "All prices exclude VAT. They are hypotheses set against comparable products: no customer has been asked yet. Testing them is the first job of the interviews and the pilot.");
  tag(s, W - MX - 1.45, H - 0.92, "HYPOTHESIS", "verify", 1.45);
  s.addNotes("Draft talking points.\n" +
    "Two steps: a fixed-price check shows which evidence is missing, a yearly fee keeps it current. The pilot is paid on purpose: a free pilot tells us nothing about price.\n" +
    "Pilot €3,000 = check €2,500 plus 6 months at €400 = €4,900 list, so about 39% off (not the same 39% as the refusal figure).\n" +
    "Who pays is an inference from comparable services, not a validated buying pattern.\n" +
    "Sources: break-even model handoff (25 Nov, research/codex-2); Rick's Pitch Q&A answers (1 Dec). Owner: Rick.");
}
{
  const s = content("One subscriber covers our costs; a paid team needs about 37", "Business model");
  s.addChart(pres.charts.BAR, [{ name: "Subscribers needed", labels: ["A paid team", "Our bootstrap plan"], values: [37, 1] }], {
    x: MX, y: Y0, w: 6.2, h: 4.2, barDir: "bar",
    chartColors: [HEX.ember, HEX.bark], invertedColors: [HEX.bark, HEX.ember],
    showTitle: true, title: "Subscribers needed to cover a year of costs", titleFontSize: 14, titleColor: HEX.ink, titleFontFace: "+mn-lt",
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 16, dataLabelFontBold: true, dataLabelColor: HEX.ink, dataLabelFontFace: "+mn-lt",
    catAxisLabelColor: HEX.ink, catAxisLabelFontSize: 14, catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valGridLine: { style: "none" }, catGridLine: { style: "none" },
    showLegend: false, barGapWidthPct: 60, valAxisMaxVal: 42, valAxisMinVal: 0,
  });
  T(s, "Bootstrap: about €2,000 to €2,700 running costs a year, founders unpaid. Paid team: about €154,000 a year. One subscriber leaves about €4,200 a year after costs.",
    { x: MX, y: Y0 + 4.25, w: 6.2, h: 0.65, fontSize: 12, color: MUTED });
  const rx = 7.3, rw = W - MX - rx;
  box(s, rx, Y0, rw, 2.25, BARK);
  T(s, "THE LEVER THAT MATTERS MOST", { x: rx + 0.35, y: Y0 + 0.25, w: rw - 0.7, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "The subscription price. A 20% change moves the paid-team need between 34 and 58 subscribers, the largest swing of any input. So price is what we test first.",
    { x: rx + 0.35, y: Y0 + 0.65, w: rw - 0.7, h: 1.5, fontSize: 16, bold: true, color: CREAM });
  T(s, "REVENUE OVER THREE YEARS, BY SCENARIO", { x: rx, y: Y0 + 2.55, w: rw, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  const sc = [["Slower", "€8k"], ["Expected", "€52.5k"], ["Faster", "€123.5k"]];
  const sw = (rw - 0.4) / 3;
  sc.forEach(([a, b], i) => {
    const x = rx + i * (sw + 0.2);
    box(s, x, Y0 + 2.95, sw, 1.2, i === 1 ? PANEL : WHITE, i === 1 ? {} : { line: { color: SOFT, width: 1 } });
    T(s, b, { x: x + 0.2, y: Y0 + 3.05, w: sw - 0.4, h: 0.6, fontSize: 24, bold: true, color: i === 1 ? EMBER : INK });
    T(s, a, { x: x + 0.2, y: Y0 + 3.65, w: sw - 0.4, h: 0.35, fontSize: 13, color: MUTED });
  });
  T(s, "This is not a forecast: volumes are our assumptions. It shows what must be true.", { x: rx, y: Y0 + 4.3, w: rw, h: 0.55, fontSize: 13, color: MUTED });
  source(s, "Source: Proofline break-even model (25 Nov 2026), inputs illustrative; paid team = 2 developers, regulatory hours, licences, legal.");
  s.addNotes("Draft talking points.\n" +
    "The manual asks for evidence-based thinking, not financial projections, so this slide shows what must be true, not a forecast.\n" +
    "Bootstrap: running costs about €2,000 to €2,700 a year, one subscriber contributes about €4,200, so one covers them; 3 to 4 paid pilots repay the €6,100 to €7,850 the founders put in. Paid team about €154k a year needs about 37 subscribers at steady state, which is why we do not go full time before the evidence is in.\n" +
    "Sensitivity: annual fee ±20% moves Definition B (month 36) from 34 to 58 starting subscribers.\n" +
    "Sources: break-even model (research/codex-2/breakeven-model.xlsx and handoff); Q&A cheat sheet base facts. Owner: Rick.");
}

// ================= Market =================
pres.addSection({ title: "Market" });
{
  const s = content("Tools store the file; nobody tells you what is enough", "Market");
  // positioning map
  const mx = MX + 0.45, my = Y0, mw = 6.9, mh = 4.4;
  box(s, mx, my, mw, mh, WHITE, { line: { color: SOFT, width: 1 }, rectRadius: 0.04 });
  s.addShape(pres.shapes.LINE, { x: mx + mw / 2, y: my + 0.15, w: 0, h: mh - 0.3, line: { color: SOFT, width: 1, dashType: "dash" } });
  s.addShape(pres.shapes.LINE, { x: mx + 0.15, y: my + mh / 2, w: mw - 0.3, h: 0, line: { color: SOFT, width: 1, dashType: "dash" } });
  T(s, "Templates and storage", { x: mx, y: my + mh + 0.08, w: 2.5, h: 0.3, fontSize: 12, color: MUTED });
  T(s, "Judgement on evidence", { x: mx + mw - 2.5, y: my + mh + 0.08, w: 2.5, h: 0.3, fontSize: 12, color: MUTED, align: "right" });
  T(s, "Software", { x: MX - 0.05, y: my + 0.1, w: 0.4, h: 1.4, fontSize: 12, color: MUTED, vert: "vert270", align: "center" });
  T(s, "By hand", { x: MX - 0.05, y: my + mh - 1.5, w: 0.4, h: 1.4, fontSize: 12, color: MUTED, vert: "vert270", align: "center" });
  const dot = (x, y, label, sub, hot) => {
    const d = hot ? 0.42 : 0.28;
    s.addShape(pres.shapes.OVAL, { x: mx + x - d / 2, y: my + y - d / 2, w: d, h: d, fill: { color: hot ? EMBER : BARK }, line: { color: hot ? EMBER : BARK } });
    s.addText([{ text: label, options: { bold: true, breakLine: true, fontSize: hot ? 15 : 13, color: hot ? EMBER : INK } }, { text: sub, options: { fontSize: 11, color: MUTED } }],
      { isTextBox: true, x: mx + x + 0.25, y: my + y - 0.3, w: 2.3, h: 0.62, margin: 0, valign: "middle" });
  };
  dot(0.55, 0.75, "eQMS tools", "Formwork, Greenlight Guru, Qualio");
  dot(1.0, 1.75, "Lifecycle platforms", "Flinn, Ketryx");
  dot(2.6, 1.25, "LLM drafters", "Klaris, Ardeevo");
  dot(4.5, 0.65, "Proofline", "judgement as software", true);
  dot(4.25, 2.8, "AI-native notified body", "Scarlet");
  dot(4.0, 3.75, "Consultants", "experts like Peter");
  // gap lines
  const rx = 8.25, rw = W - MX - rx;
  T(s, "WHAT STAYS OPEN", { x: rx, y: Y0, w: rw, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  const gaps = [["eQMS tools", "templates, not what counts as enough"], ["LLM drafters", "write text, not what auditors ask back"],
    ["Lifecycle platforms", "fit and price for small EU teams"], ["Scarlet", "assesses files, does not prepare them"], ["Consultants", "expensive, by hand, knowledge in heads"]];
  gaps.forEach(([a, b], i) => {
    T(s, [{ text: a, options: { bold: true, breakLine: true } }, { text: b, options: { color: MUTED } }],
      { x: rx, y: Y0 + 0.42 + i * 0.8, w: rw, h: 0.72, fontSize: 14 });
  });
  tag(s, rx, Y0 + 4.5, "TO VERIFY: Ketryx fit", "verify", 1.9);
  source(s, "Sources: Thom's One-Pager (Update 4); vendor pricing pages (Formwork €499/month, Greenlight Guru from $12,000/year, Qualio from $25,000/year). Positions are our reading.");
  s.addNotes("Draft talking points.\n" +
    "What would customers use instead? Tools that store and draft, a notified body that assesses, consultants who judge by hand. Nobody turns the judgement into software for small teams before submission.\n" +
    "Positions on the map are the team's reading, not measured.\n" +
    "Open: Ketryx fit for small EU startups (Ketryx has a restricted free plan). Owner: Gilbert.");
}
{
  const s = content("Consultants are our channel, not our competitor", "Market");
  box(s, MX, Y0, CW, 1.15, BARK);
  T(s, "Consultants keep the work of fixing the gaps our check finds, so a referral brings them work.",
    { x: MX + 0.4, y: Y0, w: CW - 0.8, h: 1.15, fontSize: 20, bold: true, color: CREAM, valign: "middle" });
  const cards = [
    ["Consultants and former auditors", "Refer teams to a check. A revenue share is only an idea to test with them first."],
    ["The ecosystem", "Brainport Eindhoven, LEVEL UP, JADS Playground, and Gilbert's Philips network."],
    ["Direct outreach", "40 interviews in six months, about 1.5 a week. The price card is shown from interview 10."],
  ];
  const cw = (CW - 2 * 0.3) / 3;
  cards.forEach(([a, b], i) => {
    const x = MX + i * (cw + 0.3);
    box(s, x, Y0 + 1.45, cw, 1.85, PANEL);
    T(s, a, { x: x + 0.3, y: Y0 + 1.65, w: cw - 0.6, h: 0.45, fontSize: 17, bold: true });
    T(s, b, { x: x + 0.3, y: Y0 + 2.15, w: cw - 0.6, h: 1.05, fontSize: 14.5 });
  });
  // funnel numbers
  const nums = [["8", "contacts"], ["6", "organisations"], ["2", "expert interviews"], ["0", "sales so far"]];
  const nw = CW / 4;
  nums.forEach(([n, l], i) => {
    const x = MX + i * nw;
    T(s, n, { x, y: Y0 + 3.55, w: 0.9, h: 0.75, fontSize: 40, bold: true, color: i === 3 ? EMBER : INK, valign: "middle" });
    T(s, l, { x: x + 0.85, y: Y0 + 3.55, w: nw - 1.0, h: 0.75, fontSize: 15, color: MUTED, valign: "middle" });
  });
  tag(s, MX, Y0 + 4.5, "TO FILL: Tycho confirms channel and plan", "fill");
  s.addNotes("Draft talking points.\n" +
    "Where do early adopters already hang out: with their consultants, in the Brainport ecosystem and at events like LEVEL UP. We start in the Netherlands, where our contacts are; the MDR is EU-wide, so the product can travel later.\n" +
    "Keep to 'we plan to', never 'we have': no sale has been attempted.\n" +
    "Sources: cheat sheet part 4 (Go-to-Market, built from Thom's roadmap, the investor-ask document and validation facts); Validation outreach note. Owner: Tycho (CONFIRM).");
}

// ================= Evidence =================
pres.addSection({ title: "Evidence" });
{
  const s = content("The problem is real; willingness to pay is unproven", "Evidence");
  const rows = [
    ["STRONG", "Certification delay is real and measured", "Notified body surveys", BARK, CREAM],
    ["STRONG", "AI requirements apply now", "Team-NB and IG-NB AI questionnaire, Nov 2024", BARK, CREAM],
    ["MEDIUM", "Experts are paid to guide teams by hand; who would pay for a tool is not established", "2 expert interviews", SOFT, INK],
    ["WEAK", "AI teams feel this pain", "Conversations at LEVEL UP only", PANEL, INK],
    ["NOT TESTED", "Willingness to pay", "Nobody has been asked yet", CREAM, EMBER],
  ];
  const lw = 8.0;
  rows.forEach(([g, a, b, fill, col], i) => {
    const y = Y0 + i * 0.93;
    s.addText(g, { isTextBox: true, x: MX, y: y + 0.12, w: 1.55, h: 0.5, fontSize: 12, bold: true, align: "center", valign: "middle",
      color: col, fill: { color: fill }, line: { color: g === "NOT TESTED" ? EMBER : fill, width: 1 }, shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.06, margin: 0 });
    T(s, [{ text: a, options: { bold: true, breakLine: true } }, { text: b, options: { color: MUTED, fontSize: 13 } }],
      { x: MX + 1.85, y: y + 0.02, w: lw - 1.85, h: 0.8, fontSize: 15.5, valign: "middle" });
  });
  const rx = MX + lw + 0.4, rw = W - MX - rx;
  box(s, rx, Y0, rw, 4.55, WHITE, { line: { color: EMBER, width: 1.25, dashType: "dash" } });
  T(s, "WHAT INVESTORS TOLD US", { x: rx + 0.3, y: Y0 + 0.3, w: rw - 0.6, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, "Pitch competition, 2 December 2026", { x: rx + 0.3, y: Y0 + 0.65, w: rw - 0.6, h: 0.35, fontSize: 13, color: MUTED });
  tag(s, rx + 0.3, Y0 + 1.25, "TO FILL: investor feedback", "fill");
  T(s, "One or two lines on what the panel challenged, and what we changed because of it.", { x: rx + 0.3, y: Y0 + 1.8, w: rw - 0.6, h: 1.2, fontSize: 14, color: MUTED });
  s.addNotes("Draft talking points.\n" +
    "Grade every claim by its evidence: this is the evidence-based thinking the rubric asks for. Problem: strong. Fragmentation and paid expert work: medium (2 expert interviews). AI teams feeling the pain: weak. Willingness to pay: not tested.\n" +
    "The Peter Reijntjes interview focused mostly on hospitals: it supports fragmentation and paid advisory work, not the manufacturer product as such.\n" +
    "Sources: Validation outreach and interview evidence (vault); Update 4 slide 3; Thom's One-Pager.\nOpen: fill the investor feedback from 2 Dec. Owner: Gilbert.");
}
{
  const s = content("Three assumptions decide whether we continue", "Evidence");
  const cards = [
    ["Budget holders will pay for a check", "Show a price card in the interviews, from interview 10 on", "At least 2 written pilot intentions at €2,500 or more", "Move to €1,500 to €2,000, or change customer"],
    ["Our likely questions are accurate", "Run a past, anonymised application blind with an auditor partner", "The auditor confirms most of our questions are relevant", "Fix the knowledge base before any customer sees it"],
    ["Experts will share what they know", "Find their pain first, then ask one expert whether they would contribute", "Yes, or yes under conditions", "Run on what notified bodies publish, and keep asking"],
  ];
  const cw = (CW - 2 * 0.3) / 3;
  cards.forEach(([a, t, p, f], i) => {
    const x = MX + i * (cw + 0.3), y = Y0;
    box(s, x, y, cw, 4.55, i === 0 ? BARK : PANEL);
    const dark = i === 0, col = dark ? CREAM : INK, mut = dark ? SOFT : MUTED;
    T(s, "0" + (i + 1), { x: x + 0.3, y: y + 0.22, w: 1, h: 0.45, fontSize: 24, bold: true, color: EMBER });
    T(s, a, { x: x + 0.3, y: y + 0.72, w: cw - 0.6, h: 0.85, fontSize: 18, bold: true, color: col });
    const block = (lbl, txt, yy) => {
      T(s, lbl, { x: x + 0.3, y: yy, w: cw - 0.6, h: 0.28, fontSize: 11, bold: true, color: EMBER, charSpacing: 2 });
      T(s, txt, { x: x + 0.3, y: yy + 0.3, w: cw - 0.6, h: 0.72, fontSize: 14, color: col });
    };
    block("TEST", t, y + 1.65);
    block("PASS IF", p, y + 2.6);
    block("IF IT FAILS", f, y + 3.55);
  });
  source(s, "Method: hypothesis, test, pass rule, decision, as in the scientific approach to entrepreneurship (Camuffo et al., 2020). The first card is the one everything rests on.");
  s.addNotes("Draft talking points.\n" +
    "Each assumption has a test, a pass rule and a decision if it fails, written down before we test. That is how we settle disagreements in the team too: write the test and the pass rule first, then let the evidence decide.\n" +
    "Sources: Rick's Pitch Q&A (price test, pass = 2 qualified budget holders at €2,500 or more); Thom's One-Pager assumptions table; cheat sheet 'what would make you change direction'.");
}

// ================= Team and AI =================
pres.addSection({ title: "Team and AI use" });
{
  const s = content("Four owners, each topic with a backup", "Team and AI use");
  const team = [
    ["Gilbert", "Regulation, validation and competition", "More than 20 years in regulated medical environments at Philips."],
    ["Rick de Rijk", "Business model, pricing and break-even", "Technical background; thesis on a memory layer for AI, close to our knowledge base."],
    ["Thom Verzantvoort", "Funding and technology", "Builds the platform and owns the roadmap."],
    ["Tycho", "Customer value and go-to-market", "Leads customer conversations and the channel."],
  ];
  const cw = (CW - 3 * 0.3) / 4;
  team.forEach(([n, r, b], i) => {
    const x = MX + i * (cw + 0.3);
    box(s, x, Y0, cw, 3.35, WHITE, { line: { color: SOFT, width: 1 } });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: Y0 + 0.3, w: 0.9, h: 0.9, fill: { color: PANEL }, line: { color: SOFT, width: 1 } });
    T(s, n.split(" ").filter(p => /^[A-Z]/.test(p)).map(p => p[0]).join("").slice(0, 2), { x: x + 0.3, y: Y0 + 0.3, w: 0.9, h: 0.9, fontSize: 20, bold: true, color: BARK, align: "center", valign: "middle" });
    T(s, n, { x: x + 0.3, y: Y0 + 1.35, w: cw - 0.6, h: 0.4, fontSize: 18, bold: true });
    T(s, r, { x: x + 0.3, y: Y0 + 1.78, w: cw - 0.6, h: 0.6, fontSize: 13, bold: true, color: EMBER });
    T(s, b, { x: x + 0.3, y: Y0 + 2.38, w: cw - 0.6, h: 0.9, fontSize: 13 });
  });
  const half = (CW - 0.3) / 2;
  box(s, MX, Y0 + 3.65, half, 1.1, PANEL);
  T(s, [{ text: "Commitment  ", options: { bold: true, color: EMBER } }, { text: "8 hours per founder per week, 832 hours in six months, and the plan runs past graduation.", options: {} }],
    { x: MX + 0.3, y: Y0 + 3.65, w: half - 0.6, h: 1.1, fontSize: 14.5, valign: "middle" });
  box(s, MX + half + 0.3, Y0 + 3.65, half, 1.1, PANEL);
  T(s, [{ text: "Still missing  ", options: { bold: true, color: EMBER } }, { text: "independent regulatory expertise. We are building a network of consultants and former auditors as advisors.", options: {} }],
    { x: MX + half + 0.6, y: Y0 + 3.65, w: half - 0.6, h: 1.1, fontSize: 14.5, valign: "middle" });
  tag(s, W - MX - 3.6, 0.95, "TO FILL: photos, each member checks own line", "fill", 3.6);
  s.addNotes("Draft talking points.\n" +
    "At pre-seed, investors invest in the team (LUMO). Clear ownership: Tycho customers and go-to-market, Rick business model and pricing, Thom funding and technology, Gilbert regulation, validation and competition. Each topic has a backup.\n" +
    "Biggest missing skill: independent regulatory expertise; advisors later, possibly in equity after incorporation, not cash.\n" +
    "Sources: cheat sheet part 5 (Team and Commitment). Open: surnames for Gilbert and Tycho; each member confirms their own line.");
}
{
  const s = content("AI helped us think and check; people made every decision", "Team and AI use");
  const uses = [
    ["Ideas", "Challenging our first ideas and stress-testing our assumptions."],
    ["Research", "Finding and reading sources on the market, competitors, prices and rules."],
    ["Fact-checking", "Tracing every figure back to its primary source before it went on a slide."],
    ["Building", "Drafting text and the break-even model, and building these slides, all reviewed by the team."],
  ];
  const lw = 7.2;
  uses.forEach(([a, b], i) => {
    const y = Y0 + i * 1.02;
    s.addShape(pres.shapes.OVAL, { x: MX, y: y + 0.08, w: 0.62, h: 0.62, fill: { color: i === 2 ? EMBER : BARK }, line: { color: i === 2 ? EMBER : BARK } });
    T(s, String(i + 1), { x: MX, y: y + 0.08, w: 0.62, h: 0.62, fontSize: 18, bold: true, color: CREAM, align: "center", valign: "middle" });
    T(s, [{ text: a, options: { bold: true, breakLine: true, fontSize: 17 } }, { text: b, options: { fontSize: 14.5 } }],
      { x: MX + 0.9, y, w: lw - 0.9, h: 0.85, valign: "middle" });
  });
  T(s, [{ text: "Tools  ", options: { bold: true, color: EMBER } }, { text: "Claude and ChatGPT", options: {} }],
    { x: MX, y: Y0 + 4.2, w: 4.2, h: 0.4, fontSize: 15, valign: "middle" });
  tag(s, MX + 4.0, Y0 + 4.25, "TO FILL: each member's tools", "fill");
  const rx = MX + lw + 0.4, rw = W - MX - rx;
  box(s, rx, Y0, rw, 4.6, BARK);
  T(s, "WHERE THE CHECKING MATTERED", { x: rx + 0.35, y: Y0 + 0.3, w: rw - 0.7, h: 0.3, fontSize: 12, bold: true, color: EMBER, charSpacing: 2 });
  T(s, [
    { text: "An AI draft said 39% of applications are incomplete. The survey says 39% of refusals name it as a reason.", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "A gap analysis was quoted at about €3,000. The vendor's own page says from €1,500, so we lowered our check price.", options: {} },
  ], { x: rx + 0.35, y: Y0 + 0.75, w: rw - 0.7, h: 2.9, fontSize: 16, bold: true, color: CREAM });
  T(s, "We kept every correction and the source behind it.", { x: rx + 0.35, y: Y0 + 3.75, w: rw - 0.7, h: 0.6, fontSize: 13, color: SOFT });
  s.addNotes("Draft talking points.\n" +
    "Required by the course manual (section 5): whether AI was used, which tools, and how.\n" +
    "Both examples are real: the 39% wording was corrected on 1 Dec (cheat sheet); the gap-analysis anchor was corrected on 25 Nov (break-even handoff), which lowered the check from €3,500 to €2,500.\n" +
    "Open: every member lists the tools they used and for what; adjust the four uses if needed.");
}

// ================= Plan =================
pres.addSection({ title: "Plan" });
{
  const s = pres.addSlide({ masterName: "PL_DARK", sectionTitle: "Plan" });
  s.addText("Next: a launching customer, then proof, then money", { placeholder: "title" });
  const phases = [
    ["1", "Launching customer", "Dec 2026 to May 2027", ["Find a launching customer", "Knowledge base v0, public", "Blind test on a past file", "Register at KvK"], "Own time and €1,000 · Philips Innovation Award · MIT Zuid (opens about Apr 2027)"],
    ["2", "Build with the customer", "Jun to Nov 2027", ["Version 1 with that customer", "Paid pilot at €3,000", "Log real notified body questions"], "Pilot revenue · MIT Zuid up to €20k · Starterslift loan up to €50k"],
    ["3", "Prove and raise", "From Dec 2027", ["2 to 3 paying customers", "Then raise €100k to €250k", "Go full time"], "Angel round, e.g. LeapFunder, Round One"],
  ];
  const cw = 3.6, gap = 0.62, top = Y0 + 0.05;
  phases.forEach(([n, a, d, items, f], i) => {
    const x = MX + i * (cw + gap);
    box(s, x, top, cw, 3.55, i === 0 ? EMBER : LINE);
    const col = CREAM;
    T(s, "PHASE " + n + "  ·  " + d.toUpperCase(), { x: x + 0.3, y: top + 0.22, w: cw - 0.6, h: 0.3, fontSize: 11, bold: true, color: i === 0 ? WHITE : SOFT, charSpacing: 1 });
    T(s, a, { x: x + 0.3, y: top + 0.55, w: cw - 0.6, h: 0.5, fontSize: 20, bold: true, color: col });
    T(s, items.map((t, k) => ({ text: t, options: { bullet: true, breakLine: k < items.length - 1 } })),
      { x: x + 0.3, y: top + 1.15, w: cw - 0.6, h: 1.4, fontSize: 14, color: col, paraSpaceAfter: 4 });
    T(s, f, { x: x + 0.3, y: top + 2.6, w: cw - 0.6, h: 0.8, fontSize: 12, color: i === 0 ? WHITE : SOFT });
    if (i < 2) {
      const gx = x + cw + 0.04;
      s.addShape(pres.shapes.RIGHT_ARROW, { x: gx + 0.08, y: top + 1.5, w: 0.4, h: 0.4, fill: { color: SOFT }, line: { color: SOFT } });
    }
  });
  T(s, [{ text: "Gate 1  ", options: { bold: true, color: EMBER } }, { text: "a launching customer signs a pilot", options: { color: CREAM } }],
    { x: MX, y: top + 3.8, w: 5.6, h: 0.4, fontSize: 15 });
  T(s, [{ text: "Gate 2  ", options: { bold: true, color: EMBER } }, { text: "the pilot converts to a subscription", options: { color: CREAM } }],
    { x: MX + cw + gap, y: top + 3.8, w: 5.6, h: 0.4, fontSize: 15 });
  T(s, "We raise money only after the evidence is in.", { x: MX, y: top + 4.35, w: CW, h: 0.5, fontSize: 20, bold: true, color: CREAM });
  source(s, "Source: Thom's roadmap (Q&A cheat sheet, 1 Dec 2026). Amounts and dates are plans, not commitments. Grants and loans depend on eligibility and open rounds.", true);
  s.addNotes("Draft talking points.\n" +
    "Close on the plan, not on admin. Each phase ends in a gate before money follows. Phase 1 costs time, not money: about €1,000 plus 8 hours per founder per week. We raise €100k to €250k only after 2 to 3 paying customers, to go full time.\n" +
    "This is staged funding as de-risking, not a funding ask (the manual says this deck is not an investor deck).\n" +
    "Do not say 'we apply for grants now': the 2026 MIT Zuid round is closed; the next opens around April 2027. Bigger loans like the VFF need a signed investor letter of intent.\n" +
    "Sources: Thom's roadmap; Proofline funding strategy; investor-ask research. Owner: Thom.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", path.resolve(OUT));
})();
