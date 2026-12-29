// What each kit is, for the Info tab of its showcase page (<base>/<kit>/info); the Cases tab
// (<base>/<kit>) lists its samples. One file per kit, keyed by kit id.
//
// Every statement must be true today and traceable: `sources` lists the files (repo and path)
// that back it, and is not rendered. A kit's shape:
//
//   id          the kit id
//   verb        the kit's verb on kition.ai ("Engineer."), shown as "Engineer with AI."
//   commands    described commands its schema offers (counted on COMMANDS_AS_OF)
//   pitch       2–3 sentences under the title
//   forWho      who it is for, one line
//   features    3–6 groups { title, lead, items: [3–6 short capabilities] }
//   formats     [{ ext, open, save, imports?, note? }]; `imports`: brought into a document
//   prompts     3–5 { ask, does } requests to an AI and what the kit's tools do (`code` allowed)
//   agentChecks what an agent can verify, 2–4 items (`code` allowed)
//   switchingFrom 0–3 { from, line }
//   limits      honest current limits, 2–5 items
//   faq         [{ q, a }]
//   sources     evidence, not rendered

import board from "./board.mjs";
import cad from "./cad.mjs";
import mockup from "./mockup.mjs";
import design from "./design.mjs";
import doc from "./doc.mjs";
import film from "./film.mjs";
import html from "./html.mjs";
import layout from "./layout.mjs";
import motion from "./motion.mjs";
import music from "./music.mjs";
import note from "./note.mjs";
import pdf from "./pdf.mjs";
import photo from "./photo.mjs";
import scene from "./scene.mjs";
import sheet from "./sheet.mjs";
import slide from "./slide.mjs";
import table from "./table.mjs";
import vector from "./vector.mjs";

// The day the `commands` counts were taken: the described commands of each kit's schema on that
// day. Recount them all together and move this date with them.
export const COMMANDS_AS_OF = "2026-10-30";

export const KIT_INFO = { board, cad, design, doc, film, html, layout, mockup, motion, music, note, pdf, photo, scene, sheet, slide, table, vector };
