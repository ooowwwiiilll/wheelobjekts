// ─────────────────────────────────────────────────────────────────────────────
// /works — CONTENT. Self-contained, exactly like /26: shared facts (title,
// region, year, category) are read out of content/items.js so the registry stays
// the one source of truth, and everything /works-only lives in the list below.
//
//   label   the full project name (uppercase is applied in CSS)
//   lead    the part of the label set in the serif — the brand. Everything after
//           it is the qualifier and sets in the sans, which is the pairing in the
//           reference. Omit it and the whole label is serif.
//   hero    the ONE image that fills the 1×1 cursor chip and then grounds the
//           sidebar. Stills only — the chip is a mask, a video in it reads badly.
//   body    extra media stacked down the sidebar's scroll
//
// Order here is the order on the page. `id` keys into content/items.js; an entry
// may carry its own `meta` instead if it exists only on /works.
// ─────────────────────────────────────────────────────────────────────────────

import { itemById, CATEGORY_LABEL } from "../content/items.js";

const source = [
  {
    id: "13",
    label: "KFC Global",
    lead: "KFC",
    color: "#D93A2B",
    subtitle: "NOTHING BEATS THE ORIGINAL",
    discipline: "design system • digital channel rebrand",
    blurb: "a global multi-brand design system overhaul under Yum! Brands.",
    hero: "/skfc_thumb.webp",
    body: [],
  },
  {
    id: "6",
    label: "Okuri",
    color: "#BE2A2A",
    subtitle: "overengineered himekuri calendar",
    discipline: "visual arts • utility",
    blurb:
      "OKURI is a digital tear-off calendar inspired by the traditional japanese himekuri, with an over-engineered contemporary spin. swipe to flip a new sheet each day.",
    hero: "/okuri_hand_web.webp",
    body: [],
    // Full parity with the main site's detail body (content/bodies.jsx id 6): the
    // video, the core-features list, the X shoutout with both links, and the App
    // Store CTA — not just a blurb and a pile of images. `content` takes over from
    // `body` when present; every other project still uses the plain `body` array.
    content: [
      { type: "media", src: "/xokuri_web.mp4" },
      {
        type: "para",
        parts: [
          "celebrate this oriental tradition by bringing it into digital WITHOUT overdoing it, especially with the rise of generated designs and overused skeuomorphism design in recent times. i'm super careful to mimic the real life tendencies and feel of a paper calendar.",
        ],
      },
      { type: "media", src: "/okuri_wall_web.webp" },
      {
        type: "para",
        parts: [
          "a paper calendar is not something that we usually carry around everywhere. we put it in a corner on our space. it holds important information that is glanceable. we can always return to it when needing a comprehensive detail, usually we hang it on a wall. likewise, i wanna hang OKURI to our wall(paper) via iOS widgets. so literally, they're both on the WALL. the goal is to make OKURI subtle yet pleasant and meaningful without getting in the way. let it blend in in the background. and when you return, spark a dash of joy (wow dramatic).",
        ],
      },
      { type: "media", src: "/duokuri1_web.webp" },
      {
        type: "features",
        title: "core features",
        items: [
          "realistic paper calendar flipping experience",
          "moon phases, zodiac signs, and constellations",
          "traditional japanese rokuyo daily fortune",
          "sunrise & sunset times for your location",
          "visual widgets for your home screen",
          "beautiful iOS calendar events integration",
          "skin editions a.k.a. themes, new each month",
        ],
      },
      { type: "media", src: "/okuri_hands_web.webp" },
      { type: "media", src: "/wn3_web.webp" },
      {
        type: "para",
        parts: [
          "under the first month of release, OKURI has been featured by notable advocates like ",
          { text: "@spottedinprod", href: "https://x.com/spottedinprod/status/2044848759629103493?s=46" },
          " and ",
          { text: "Create with Swift", href: "https://x.com/createwithswift/status/2054498700945227836?s=46" },
          " on X!",
        ],
      },
      // The feature nominations — the same shot the main site puts right after that
      // paragraph, and the one this panel used as its hero before.
      { type: "media", src: "/xokuri_web.webp" },
      {
        type: "cta",
        label: "download on the App Store",
        href: "https://apps.apple.com/id/app/okuri/id6759762270",
      },
    ],
  },
  {
    id: "10",
    label: "Blooms The Chemist",
    color: "#1B3A8C",
    lead: "Blooms",
    subtitle: "",
    discipline: "web development",
    blurb:
      "an australian retail pharmacy group and certified B Corp, offering health & wellness prescriptions, pharmacist consultations and medication ordering.",
    hero: "/szbloom_web.webp",
    body: [],
  },
  {
    id: "9",
    hidden: true,
    label: "Samosynth",
    color: "#3A2B2B",
    subtitle: "",
    discipline: "music development app",
    blurb:
      "a mini MPC / sampler celebrating bataknese culture, mixing hip-hop drum samples with processed taganing, kulcapi and gordang one-shots.",
    hero: "/ssamo_web.webp",
    body: ["/ssamo_dsimulator_web.webp", "/ssamo_dgrid_web.webp"],
  },
  {
    id: "12",
    label: "Telkomsel Enterprise",
    lead: "Telkomsel",
    color: "#6E3FA3",
    subtitle: "Ted",
    discipline: "product design",
    blurb:
      "the B2B unit of Telkomsel providing digital solutions and connectivity for corporations — network services, collaboration tools, IoT and CX insights.",
    hero: "/szted_web.webp",
    body: [],
  },
  {
    id: "3",
    label: "GoPay",
    color: "#00AA13",
    subtitle: "",
    discipline: "product design",
    blurb:
      "a recent GoPay digital wallet service integration for Telkomsel users via the MyTelkomsel app, offering convenience and efficiency in transacting Telkomsel services.",
    hero: "/sgop_web.webp",
    body: [],
  },
  {
    id: "8",
    label: "Thanh Uy Art & Coffee",
    color: "#E8742A",
    lead: "Thanh Uy",
    subtitle: "art gallery & coffee",
    discipline: "visual arts",
    blurb:
      "an edgy printmaking gallery, studio and coffee shop in ha noi, commemorating vietnam's propaganda and renewal period through traditional & contemporary paintings.",
    hero: "/sthuy_web.webp",
    body: [],
  },
  {
    id: "5",
    hidden: true,
    label: "MyTelkomsel Basic",
    color: "#3D5A27",
    lead: "MyTelkomsel",
    subtitle: "",
    discipline: "product design",
    blurb:
      "a lightweight Telkomsel app for users with limited memory or unstable connections — balance monitoring, package shop and payments.",
    hero: "/smtb_web.webp",
    body: [],
  },
  {
    id: "4",
    hidden: true,
    label: "KIX",
    subtitle: "interactive hoop shoes finder",
    discipline: "interactive 3D app",
    blurb: "a Swift Playground built for WWDC, featured on WWDC Scholars.",
    hero: "/skix_web.webp",
    body: [],
  },
  {
    id: "2",
    hidden: true,
    label: "Vietinbank",
    color: "#1B6BA5",
    subtitle: "eFAST",
    discipline: "product design",
    blurb: "corporate digital banking for one of vietnam's big four.",
    hero: "/sfast_web.webp",
    body: [],
  },
  {
    id: "7",
    label: "OWILLHEM",
    pinBottom: true,
    color: "#8C8C8C",
    subtitle: "",
    discipline: "",
    blurb: "",
    hero: "/wob_metal_web.webp",
    body: [],
    // Copied verbatim from the main site's about body (content/bodies.jsx id 7).
    // Wording and casing deliberately untouched — do not sentence-case this one.
    content: [
      { type: "para", parts: ["currently at aleph-labs ++ AKQA."] },
      {
        type: "para",
        parts: [
          "an asian unorthodox-generalist wannabe. obsessed in cross-functioning avant-garde-post-modern-fine-arts with tech innovations.",
        ],
      },
      {
        type: "para",
        parts: ["paid professional at 16, worked full-time at 18, dropped out of college at 21,5."],
      },
      {
        type: "features",
        plain: true,
        title: "interest ++ idols",
        items: [
          "michael stevens vsauce",
          "adam neely",
          "martin margiela",
          "teenage engineering",
          "casiopea",
          "carl pei",
          "tim rodenbröker",
          "chan karunamuni",
          "virgil abloh",
          "towa tei",
          "ikko tanaka",
          "james turrell",
          "mark rothko",
          "edouard manet",
          "brutalism",
          "seth mcfarlane",
          "leo chang",
          "four tet",
          "jumping buddha",
          "the suits",
          "john coltrane",
          "doug lemoine",
          "mike schneider",
          "FKJ",
          "r/deGoogle",
          "black mirror",
          "chick corea",
        ],
      },
      {
        type: "links",
        items: [
          { text: "corporate", href: "https://linkedin.com/in/owil/" },
          { text: "hmu", href: "mailto:owillhem@icloud.com" },
          { text: "internet1", href: "https://www.instagram.com/owillhem/" },
          { text: "internet2", href: "https://x.com/seek____null" },
        ],
      },
    ],
  },
];
// Fold the shared registry in once, at module load, so nothing looks it up per render.
export const projects = source
  .filter((p) => !p.hidden)
  .map((p) => {
    const meta = p.meta ?? itemById(p.id) ?? {};
    const lead = p.lead ?? p.label;
    return {
      ...p,
      meta,
      lead,
      // No detail content yet (no `content`, empty `body`) -> the panel adds "TBU"
      // under the description. Disappears on its own once media or content is added.
      tbu: !p.content && !(p.body && p.body.length),
      // the qualifier: whatever the serif half leaves behind
      tail: p.lead ? p.label.slice(p.lead.length).trim() : "",
      // the sidebar's fact rows, empties dropped so a sparse project shows no holes
      facts: [
        ["region", meta.region],
        ["year", meta.year],
        ["discipline", p.discipline],
        ["type", CATEGORY_LABEL[meta.category]],
      ].filter(([, v]) => v),
    };
  });

export const isVideo = (src) => /\.mp4$/i.test(src ?? "");
