// html: what the kit is, for the Info tab of its showcase page (/showcase/html/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'html',
  verb: 'Publish.',
  commands: 5,
  pitch:
    'Edit a web page as HTML source and see it rendered beside you as you type. The preview comes from a renderer built into the kit, not a browser, so it runs offline and never reaches the network. Your AI can read the page, rewrite it, check it for linked files the preview cannot load and for script errors, and look at the result.',
  forWho:
    'People who keep single-page HTML files, such as flyers, reports, one-page sites and generated pages, and want an AI to edit them safely.',
  features: [
    {
      title: 'Source and live preview',
      lead: 'Write HTML on the left and see the rendered page on the right.',
      items: [
        'A plain source editor next to a rendered preview of the same page',
        'The preview updates as you type; Cmd/Ctrl+S saves',
        'Undo and redo for every change, from you or your AI',
        'New pages start as "Untitled HTML.html" at 640 × 480',
        'If the file changes on disk, you choose: keep your edits or load the saved version',
      ],
    },
    {
      title: 'HTML and CSS rendering',
      lead: 'A Rust engine lays out and paints the page without a browser, a GPU or system fonts.',
      items: [
        'Flexbox, grid (including subgrid and template areas), floats and multi-column layout',
        'Gradients, shadows, borders, blend modes, clip paths, transforms and SVG',
        'Custom properties, cascade layers, :has(), container queries, media queries and dark mode',
        'Tables, lists, counters, right-to-left text and vertical writing',
        'A bundled Inter font, so plain text renders the same everywhere',
      ],
    },
    {
      title: 'Scripts that run in the preview',
      lead: 'JavaScript on the page runs inside the kit, so buttons, timers and canvas drawings show up.',
      items: [
        'Scripts written in the page, including ES modules and import maps',
        'DOM and CSS changes, events, timers and requestAnimationFrame',
        'Canvas 2D drawing: paths, gradients, transforms, clipping, text and images',
        'Click the preview to trigger the page\'s handlers; time moves forward in 100 ms steps',
        'Scripts cannot read your files or reach the network, and runaway loops are stopped',
      ],
    },
    {
      title: 'Problems you can see',
      lead: 'A diagnostics line under the preview lists what the page needs and the kit could not do.',
      items: [
        'Files the page links to, which the preview does not load',
        'Script errors, with the message and line',
        'CSS filter and backdrop-filter effects the renderer does not draw',
      ],
    },
    {
      title: 'Your file stays your file',
      lead: 'The saved page is exactly the source text, nothing added.',
      items: [
        'Saves back byte for byte, including a byte order mark, CRLF line endings and non-ASCII text',
        'Clicks and timers in the preview never change the saved file',
        'Undo is kept per person and per agent, so your AI can take back only its own steps',
      ],
    },
    {
      title: 'Render from the command line',
      lead: 'The kition-html program turns a page into a PNG or a terminal preview.',
      items: [
        'kition-html render writes a PNG of the page at the size and scale you choose',
        'kition-html preview draws the page in your terminal in true color or ASCII',
        'A dark mode switch and a folder of fonts and images you supply',
        'Reads the page from a file or standard input, up to 16 MiB',
      ],
    },
  ],
  formats: [
    {
      ext: 'html',
      open: true,
      save: true,
      note: 'Saved as the exact source text',
    },
    {
      ext: 'htm',
      open: true,
      save: true,
      note: 'Same as .html',
    },
  ],
  prompts: [
    {
      ask: 'Make the headline on index.html dark blue.',
      does: 'Reads the source with `html_inspect`, sends the edited page with `file.setSource`, then runs `html_check` and looks at the preview.',
    },
    {
      ask: 'Add a "Tickets" link under the date on the concert page.',
      does: 'Inserts the link into the source and replaces the page with `file.setSource` as one undo step, leaving the rest untouched.',
    },
    {
      ask: 'poster.html shows a broken image. Fix it.',
      does: '`html_check` reports `html.resource-unavailable` for the linked picture, which the preview does not load; the agent puts it in the page as a data: URL or inline SVG, or drops it, and checks again until the list is empty.',
    },
    {
      ask: 'Click the "Show prices" button and tell me what appears.',
      does: 'Runs `preview.click` at the button\'s position and reads the rendered preview; the saved file does not change.',
    },
    {
      ask: 'Undo what you just changed.',
      does: 'Runs `edit.undo`, which takes back the agent\'s last source change and keeps your own edits.',
    },
  ],
  agentChecks: [
    'html_check reports four problems: linked files the preview cannot load, script errors, CSS filters that are not drawn, and backdrop filters that are not drawn',
    'html_inspect with a preview returns the rendered page as an image, so the agent can look before it reports back',
    'preview.click and preview.advance let the agent test buttons and timers without touching the saved file',
  ],
  switchingFrom: [],
  limits: [
    'The preview is its own engine, not a browser: some layout and style details are drawn differently, so treat it as a close draft',
    'The editor is a plain text editor: no syntax highlighting, no visual drag-and-drop editing',
    'The preview loads no file but the page: images, stylesheets and scripts it links to are not loaded, even from your workspace. Write CSS and scripts in the page, and pictures as data: URLs or inline SVG',
    'Some form controls are incomplete: select drop-downs and list boxes are not drawn, and number, date and colour inputs are partial; typing into the rendered page is not wired up yet',
    'Not every browser API exists: no network requests, Shadow DOM, document.write or full framework support; canvas shadows, patterns and filters are missing',
  ],
  faq: [
    {
      q: 'Does the HTML kit use a browser to show the page?',
      a: 'No. It renders the page with its own engine, built in Rust on open-source projects such as Blitz, Stylo and Vello. It needs no browser, GPU or network.',
    },
    {
      q: 'Will it change my HTML when I save?',
      a: 'No. The saved file is the source text you see, byte for byte. Clicking the preview or letting its timers run does not change the file.',
    },
    {
      q: 'Does JavaScript run?',
      a: 'Yes, inside the kit. Scripts, modules, events, timers and canvas drawing run in the preview. They cannot read your files or reach the internet, and each session has limits that stop runaway loops. Some browser APIs are missing.',
    },
    {
      q: 'How close is the preview to a browser?',
      a: 'Close for most pages, not exact. The kit\'s own layout, style and script cases check what the preview draws, and some details still differ from a browser. Treat the preview as a close draft, not a browser.',
    },
    {
      q: 'How does my AI edit a page?',
      a: 'It reads the whole source, changes it, and writes it back with file.setSource as one undo step. Then it runs the check and looks at the preview. There are no per-element commands; the source is the document.',
    },
    {
      q: 'What does it cost?',
      a: 'The HTML kit is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-html agent/guide.md, docs/writing-format.md (the preview loads no linked workspace file; CSS and scripts in the page, pictures as data: URLs or inline SVG)',
    'kition-html README.md',
    'kition-html docs/findings.md',
    'kition-html kit.json',
    'kition-html web/src/App.tsx',
    'kition-html agent/guide.md',
    'kition-html agent/checks.json',
    'kition-html docs/writing-format.md',
    'kition-html features.yaml',
    'kition-html docs/gaps.md',
    'kition-html docs/target-app-parity.md',
    'kition-html conformance/cases/',
    'kition-html cases/html.collab.replica/round-trip/',
    'kition-html crates/kition-html-kit/src/lib.rs',
    'kition-html apps/kition-html/src/main.rs',
    'kition-html ATTRIBUTION.md',
  ],
}
