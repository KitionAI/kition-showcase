// design: what the kit is, for the Info tab of its showcase page (/showcase/design/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'design',
  verb: 'Design.',
  commands: 47,
  pitch:
    'Make posters, covers, social posts, banners and cards. Every word, shape and picture stays a layer you can change, and one finished page becomes every other size you need: change the date once and it changes on all of them. Your AI works on the same file: it lays out a whole design in one go, looks at a picture of it and fixes what the check reports.',
  forWho: 'Anyone who needs a poster, a cover or a post: marketers, shops, clubs, teachers and creators.',
  features: [
    {
      title: 'One design, every size',
      lead: 'Finish one page, then make the others from it.',
      items: [
        'Pages of any size, with presets for posts, stories, covers, link pictures, print and screens',
        'Another size: choose as many as you need, and each is made from the first page',
        'Words and colors follow the first page until you change them on another',
        'A size with less room can leave layers out',
        'Every page in one file, in the order you want',
      ],
    },
    {
      title: 'Text, shapes and pictures',
      lead: 'Everything on the page is a layer, and words stay words.',
      items: [
        'Write on the page where the text lies; make part of a text look different',
        'Chinese, Latin and right-to-left scripts break into lines by their own rules',
        'Shapes with solid or gradient fills, strokes and shadows',
        'Pictures that cover their box without being stretched, with a focus point, and cut to an outline',
        'QR codes, checked for size and contrast',
        'Group, align, distribute, lock, hide and rename layers',
      ],
    },
    {
      title: 'Layouts that hold',
      lead: 'Frames that make room when the words get longer.',
      items: [
        'Frames that put what is in them in a row or a column',
        'Gap, padding and alignment set once for the frame',
        'Layers that hug their content or fill the room that is left',
        'A frame has its own fill, stroke and corners, so a card is one layer',
      ],
    },
    {
      title: 'Your brand, once',
      lead: 'Name your colors and text styles, and change them everywhere at once.',
      items: [
        'Brand colors for fills, strokes and text',
        'Text styles with font, size, spacing and color',
        'Change a color or a style and all that uses it follows',
        'Replace a word on every page in one step',
      ],
    },
    {
      title: 'In and out',
      lead: 'Bring in what you have, and write what the place needs.',
      items: [
        'Open an .svg and save it as the same .svg: only what you changed is written anew',
        'Import SVG as layers you can change, up to 5,000 of them; PDF, AI, PNG, JPG, WebP and GIF come in as pictures',
        'Export PNG, JPEG, SVG or PDF, one page or all of them',
        'The editor, the agent’s preview and the exported file are drawn by one engine with the same fonts',
      ],
    },
  ],
  formats: [
    { ext: 'kdesign', open: true, save: true, note: 'The native format: pages, layers, brand colors and text styles. The workspace keeps the pictures; File › Send a Copy… puts them with the design in one file for someone else.' },
    { ext: 'svg', open: true, save: true, note: 'Opens as one page and saves over itself, with only the elements you changed written anew. A design with more pages is a .kdesign file. Also exported, and imported into a design as layers.' },
    { ext: 'png', open: false, save: true, imports: true, note: 'Exports a page as a picture. Can be placed in a design.' },
    { ext: 'jpg', open: false, save: true, imports: true, note: 'Exports a page as a picture. Can be placed in a design.' },
    { ext: 'pdf', open: false, save: true, imports: true, note: 'Exports pages at their own size. A page of an imported PDF is one picture.' },
    { ext: 'ai', open: false, save: false, imports: true, note: 'Imported as a picture, when it was saved with its PDF.' },
    ...['webp', 'gif'].map((ext) => ({ ext, open: false, save: false, imports: true, note: 'Can be placed in a design as a picture.' })),
  ],
  prompts: [
    {
      ask: 'Make a poster for our autumn market: 10 October, 10:00 to 18:00, Pier 3, free entry.',
      does: 'Names the brand colors with `swatch.add`, sets the heading with `text.add` and puts the date and place in a frame that lays them out with `frame.add`, all in one step you can undo.',
    },
    {
      ask: 'I also need it as a square post and as a story.',
      does: 'Makes both from the finished page with `page.adapt`, then looks at a picture of each and moves what the new shape needs.',
    },
    {
      ask: 'The market moved to 17 October. Change it everywhere.',
      does: 'Replaces the date on every page at once with `edit.replace`. The rest of the design stays as it is.',
    },
    {
      ask: 'Use our green, #1F5C45, instead of this one.',
      does: 'Changes the brand color with `swatch.set`; every shape and text that uses it follows.',
    },
    {
      ask: 'Put a QR code to the sign-up page in the corner and check that it can be scanned.',
      does: 'Adds the code with `code.add`, then runs the check, which reports a code that is too small, too pale or covered.',
    },
  ],
  agentChecks: [
    'The check finds words that are cut off, covered or too small for a phone, low contrast, soft pictures, missing fonts and pictures, and placeholder words nobody replaced.',
    'It finds a QR code a camera could not read.',
    'It gives design advice as well: weak headings, uneven spacing, near-alignments, too many fonts or colors, colors that are not the brand’s.',
    'Many findings come with the step that mends them. The agent also looks at a picture of the page, and can work in a draft that only you merge.',
  ],
  switchingFrom: [],
  limits: [
    'PSD and PowerPoint files do not come in as layers: save them as PDF or PNG, which come in as pictures.',
    'No bleed, crop marks or CMYK: a PDF has the page’s own size.',
    'A design is still: there is no animation or video.',
    'No comments and no live co-editing yet.',
    'The fonts that come with it have no Chinese serif, and emoji are not drawn in color.',
    'Another size places and scales what is there. A very different shape needs a look, and it does not shorten your words.',
  ],
  faq: [
    {
      q: 'What is the difference between Design, Photo and Mockup?',
      a: 'Design is for finished pictures with words in them: posters, covers and posts. Photo retouches and composes images in layers. Mockup is for websites and apps, with components and clickable prototypes.',
    },
    {
      q: 'Can I change the text after the AI made the design?',
      a: 'Yes. Words stay words and shapes stay shapes, so you change them by hand or ask your AI again. Nothing is baked into a picture.',
    },
    {
      q: 'Can it open my SVG files?',
      a: 'Yes. An .svg opens as one page and saves as the same .svg; only the elements you changed are written anew. When it is imported into a design, what has a mask, a filter or a pattern becomes a picture of itself, some words become shapes, and a picture the .svg only links to is left out. A drawing of more than 5,000 layers comes in as one picture.',
    },
    {
      q: 'Which sizes can I make?',
      a: 'Any. There are presets such as 1080 × 1440 for a portrait post, 1240 × 1754 for a poster, 1080 × 1080 for a square post, 1080 × 1920 for a story and 1200 × 630 for the picture of a link.',
    },
    {
      q: 'How much does it cost?',
      a: 'Design is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-design kit.json (formats, exports), README.md (what it does, formats, maturity), agent/guide.md (tools, sizes, layers, other sizes, brand), agent/checks.json (what the check finds), docs/gaps.md (limits)',
  ],
}
