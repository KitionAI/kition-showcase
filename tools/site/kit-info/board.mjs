// board: what the kit is, for the Info tab of its showcase page (/showcase/board/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'board',
  verb: 'Sketch.',
  commands: 47,
  pitch:
    'An infinite whiteboard for flow charts, mind maps, sticky notes and sketches. Put shapes, text, connectors, freehand ink, pictures and frames on as many pages as you need, and drop in cards that point at your notes, tables, other boards or web pages. Your AI works on the same board through the same commands you use, then checks its own work.',
  forWho: 'People who think in boxes and arrows: planning a project, mapping an idea, running a retro or sketching a process.',
  features: [
    {
      title: 'Shapes, notes and text',
      lead: 'Put the basic building blocks on the canvas and style them.',
      items: [
        '18 shapes, from rectangle, ellipse and diamond to cloud, star, check box and four arrows',
        'Sticky notes and free text, with bold, italic and links on any part of the text',
        'Line and fill colour from a 9-colour palette or any hex colour; solid, semi, pattern or no fill',
        'Solid, dashed or dotted lines in four weights, opacity, and sans, serif or mono type',
        'Move, resize, rotate, duplicate, group, lock and reorder, with snapping to nearby edges, centres and equal gaps',
      ],
    },
    {
      title: 'Connectors and flow charts',
      lead: 'Join elements with arrows that stay attached when you move things.',
      items: [
        'Connectors bind to an element and follow it when it moves',
        'Straight, elbow or curved routes, with your own bend points',
        'Labels on a connector, placed anywhere along its route',
        'Arrowheads at either end: none, arrow or dot',
        'Align, distribute and stack a selection to tidy a chart in one step',
      ],
    },
    {
      title: 'Mind maps',
      lead: 'Grow a map from one idea and let the board lay it out.',
      items: [
        'Tab adds a branch, Enter adds a sibling',
        'Grow right, left, both ways or down',
        'Collapse a branch to hide what is below it, and expand it again',
        'Re-lay out the whole map in one command, keeping the root in place',
      ],
    },
    {
      title: 'Frames, pages and templates',
      lead: 'Keep a large board in order.',
      items: [
        'Frames with a title hold elements; drop a shape in and it joins the frame',
        'Fit a frame to its content, and export one frame on its own',
        'Several pages per board: add, rename, duplicate, reorder and delete',
        'Six starting templates: mind map, flowchart, roadmap, kanban, retrospective and storyboard',
        'Zoom from 5% to 400%, with a minimap to jump around',
      ],
    },
    {
      title: 'Drawing, pictures and cards',
      lead: 'Mix sketches, images and links to your other files.',
      items: [
        'Pen, highlighter and eraser for freehand ink',
        'Pictures in PNG, JPEG, GIF, WebP or SVG, stored inside the board, with alternative text',
        'Cards that point at a workspace file (a note, a table, another board or any file) or a web address',
        'When a file or folder moves, one command re-points every card that linked to it',
      ],
    },
    {
      title: 'Export',
      lead: 'Share the board outside Kition.',
      items: [
        'PNG at 1x, 2x or 3x, on white or a transparent background',
        'SVG with text drawn as outlines, so it looks the same anywhere',
        'Vector PDF with the text embedded',
        'Export the shown page or just the selected frame, saved next to the board',
      ],
    },
  ],
  formats: [
    {
      ext: 'kboard',
      open: true,
      save: true,
      note: 'The native file. A save appends only what changed and keeps pictures inside the file.',
    },
    { ext: 'png', open: false, save: true, note: 'Export only, from the page or one frame, at 1x to 3x.' },
    { ext: 'svg', open: false, save: true, note: 'Export only; text becomes outlines.' },
    { ext: 'pdf', open: false, save: true, note: 'Export only; one vector page with embedded text.' },
  ],
  prompts: [
    {
      ask: 'Add a "Ship" step after "Build" in the Sprint flow chart.',
      does: 'Creates a flow node with `element.add`, links it with `connector.add`, runs `frame.fit` on the frame, then runs `board_check` to confirm nothing is disconnected.',
    },
    {
      ask: 'Make a mind map for our launch with branches for audience, channels and budget.',
      does: 'Creates a root node, adds each branch with `mindmap.addChild`, and arranges it with `layout.mindmap`.',
    },
    {
      ask: 'Put a retro template on a new page called "Q4 retro".',
      does: 'Adds the page with `page.add`, then places the retrospective structure with `template.insert`.',
    },
    {
      ask: 'Line up these sticky notes in a column and colour them yellow.',
      does: 'Arranges them with `layout.stack` and sets the fill with `element.style`.',
    },
    {
      ask: 'Export the Roadmap frame as a PDF.',
      does: 'Draws that frame with `file.export` in PDF format and saves it beside the board.',
    },
  ],
  agentChecks: [
    '`board_check` reports 12 kinds of problems, such as flow nodes with no connector, connectors attached to missing elements, elements outside their frame, overlapping nodes and labels that do not fit',
    'Most problems come with a suggested fix, such as `connector.add` or `frame.fit`, naming the elements involved',
    '`board_inspect` lists the pages, their element counts and a preview before the agent changes anything',
    'Your undo and the agent\'s undo are separate, so undoing one never takes back the other\'s later steps',
  ],
  switchingFrom: [
    {
      from: 'Excalidraw or Miro',
      line: 'Covers the same everyday diagramming: shapes, sticky notes, connectors, frames, mind maps and templates. It does not import their files yet, so you start new boards here.',
    },
  ],
  limits: [
    'No import from Excalidraw, tldraw, Obsidian Canvas (.canvas), Miro or Mermaid yet. Boards are made in Kition.',
    'Export is one way: PNG, SVG and PDF out, but the board itself is only saved as .kboard.',
    'Live co-editing keeps everyone\'s changes in sync, but other people\'s cursors and selections are not shown yet.',
    'Undo, export, templates and file cards work, but are not yet covered by end-to-end save-and-reopen tests.',
    'Cards show the target\'s name and path, but not a preview of a note\'s or table\'s contents yet.',
  ],
  faq: [
    {
      q: 'Can I open my Excalidraw or Obsidian Canvas files?',
      a: 'Not yet. Board opens and saves its own .kboard files. You can export to PNG, SVG and PDF.',
    },
    {
      q: 'Can I link my notes and tables on the board?',
      a: 'Yes. A card points at any workspace file, including notes, tables and other boards, or at a web address. When you move or rename the file, the card can be re-pointed to the new path.',
    },
    {
      q: 'Does it do mind maps?',
      a: 'Yes. Add branches and siblings with Tab and Enter, choose which way the map grows, collapse branches, and let the board lay the map out.',
    },
    {
      q: 'Can an AI draw on my board?',
      a: 'Yes. Your AI uses the same commands as the editor to add elements, connect them, lay them out and export. It then runs a check that flags disconnected nodes, overlaps and elements outside frames.',
    },
    {
      q: 'Are pictures stored inside the board?',
      a: 'Yes. Pictures (PNG, JPEG, GIF, WebP, SVG, up to 64 MB each) are saved inside the .kboard file, so the board travels as one file.',
    },
    {
      q: 'What does it cost?',
      a: 'Board is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-board README.md',
    'kition-board kit.json',
    'kition-board features.yaml',
    'kition-board docs/gaps.md',
    'kition-board agent/guide.md',
    'kition-board agent/checks.json',
    'kition-board crates/engine/model/src/spec.rs',
    'kition-board crates/engine/model/src/cards.rs',
    'kition-board crates/engine/model/src/lib.rs',
    'kition-board crates/render/scene/src/export.rs',
    'kition-board web/src/tools.ts',
    'kition-board web/src/board/style.ts',
    'kition-board web/src/board/snap.ts',
    'kition-board web/src/panels/StylePanel.tsx',
    'kition-board web/src/panels/ExportDialog.tsx',
    'kition-board web/src/panels/TemplateGallery.tsx',
    'kition-board web/src/panels/MindMapSection.tsx',
    'kition-board web/src/canvas/BoardCanvas.tsx',
  ],
}
