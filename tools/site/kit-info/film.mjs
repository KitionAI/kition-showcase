// film: what the kit is, for the Info tab of its showcase page (/showcase/film/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'film',
  verb: 'Cut.',
  commands: 622,
  pitch:
    'A video editor with a multi-track timeline, the trimming tools editors expect, 84 video transitions, 93 video effects and a full audio mixer. Drop in an MP4, MOV or WebM clip to start a project, cut it yourself or ask your AI, and export an H.264 MP4. Your AI works through the same commands as the editor, and can put its changes in a draft for you to review first.',
  forWho: 'Creators and editors who cut social videos, promos and short films, and want an AI that can do the edits too.',
  features: [
    {
      title: 'Timeline and tracks',
      lead: 'Build a sequence on video and audio tracks, the way a non-linear editor works.',
      items: [
        'Video tracks V1, V2… and audio tracks A1, A2…, with track targeting, mute, solo and lock',
        'Place, move, nudge and razor clips; Add Edit cuts linked clips at one time',
        'Nest clips and sequences, group and link clips, and close gaps',
        'Snap clips to markers and to detected music beats',
        'Sequence markers with names, comments, colours and durations, plus In and Out points',
        'Multi-camera clips with angle switching and cuts',
      ],
    },
    {
      title: 'Trimming and speed',
      lead: 'Tighten an edit frame by frame with 17 tools in the Tools panel.',
      items: [
        'Selection, Ripple, Rolling, Slip and Slide edits',
        'Rate Stretch, Speed/Duration and frame holds',
        'Frame sampling or frame blending for smoother speed changes',
        'Trim mode for working edit points',
        'Scene edit detection to cut a long clip at its shot changes',
      ],
    },
    {
      title: 'Transitions and effects',
      lead: 'Dissolves, wipes and effects, organised in folders like an editor’s Effects panel.',
      items: [
        '84 video transitions in 10 folders, plus 21 legacy transitions',
        '3 audio crossfades: constant power, constant gain and exponential fade',
        '93 video effects in 16 folders, including blur, distort, keying, lights, stylize and transform',
        'Keyframe any effect parameter, with interpolation; add masks to effects',
        'Lumetri colour with presets and colour match, and video scopes',
        'Adjustment layers apply effects to all the tracks below',
      ],
    },
    {
      title: 'Titles and captions',
      lead: 'Add text, shapes and captions on top of the picture.',
      items: [
        'Horizontal and vertical text, rectangles, ellipses, polygons and pen shapes',
        'Align, distribute and arrange layers in a title',
        'Chinese, Japanese and Korean text, with extra fonts added when the bundled faces lack a character',
        'Motion graphics templates with editable fields',
        'Caption tracks with a track style (font size, colour, box, outline, position), burned into the export',
        'Word-by-word karaoke captions that light up the word being sung',
      ],
    },
    {
      title: 'Audio',
      lead: 'Mix dialogue, music and sound effects inside the same project.',
      items: [
        'Clip gain, clip volume keyframes, track volume and pan',
        'Track and clip mixers with inserts, sends, submixes and recorded automation',
        '55 audio effects, from EQ and compression to noise reduction and reverb',
        'Essential Sound types and automatic ducking',
        'Beat detection on a music clip, with beat times and tempo',
        'Lay a music bed under the whole film with fades and ducking in one step',
      ],
    },
    {
      title: 'Import and export',
      lead: 'Bring in common media and render a finished file.',
      items: [
        'Open an MP4, MOV or WebM clip to start a new project around it',
        'Import video, audio and still images into a project (PNG, JPEG, WebP, WAV, MP3, AAC, FLAC and more)',
        'Built-in decoders for H.264, HEVC, VP9, AV1, ProRes, DNxHR and MPEG-2 video',
        'Generate colour mattes, black video, bars and tone, and counting leaders',
        'Export the sequence (or its In to Out range) as an H.264 MP4 next to the project',
      ],
    },
  ],
  formats: [
    { ext: 'kfilm', open: true, save: true, note: 'The native project: sequences, tracks, clips, effects, keyframes, titles, captions and mix are saved; the playhead position is not.' },
    { ext: 'mp4', open: true, save: true, note: 'Opening an MP4 starts a new .kfilm project from the clip; Export writes the sequence as H.264 video with AAC audio.' },
    { ext: 'mov', open: true, save: false, note: 'Opening a MOV starts a new .kfilm project from the clip.' },
    { ext: 'webm', open: true, save: false, note: 'Opening a WebM starts a new .kfilm project from the clip.' },
  ],
  prompts: [
    {
      ask: 'Make a 2-second dark blue title card and put it at the start of the timeline.',
      does: 'Creates a colour matte with `item.newColorMatte`, places it on V1 at 0 s with `timeline.place`, then runs the check to confirm the sequence has no problems.',
    },
    {
      ask: 'Find the black gaps on the first video track and close them.',
      does: 'Runs `film_check`, which reports each gap with its time, and applies the suggested `sequence.closeGap` fix for each one.',
    },
    {
      ask: 'Cut the clips on the beat of the music and add a whip transition with a whoosh on each cut.',
      does: 'Reads the beats with `audio.detectBeats`, cuts and places clips on them with `timeline.place`, then runs `transition.beatCut` to centre a transition and its whoosh on every beat cut.',
    },
    {
      ask: 'Put the music under the whole video, quieter, and dip it when people talk.',
      does: 'Runs `audio.bed` to lay the music from the first frame to the end with fades, with ducking against dialogue.',
    },
    {
      ask: 'Add karaoke-style captions for these lyrics with a yellow highlight.',
      does: 'Adds a caption over the timed words with `caption.add` and sets the highlight colour and scale with `caption.setStyle`.',
    },
  ],
  agentChecks: [
    'A check that reports clips pointing at missing project items or offline media, clips that read past the end of their footage, empty sequences, black gaps on the first video track and disabled clips',
    'Each gap and disabled clip comes with a ready fix (`sequence.closeGap`, `clip.enable`) the agent can run as given',
    'Drafts: the agent can make its changes in a draft across several messages while the project file stays as it was',
    'Inspect: the agent reads the project items, the tracks and clips of the active sequence, and a preview of the program monitor',
  ],
  switchingFrom: [
    {
      from: 'Premiere Pro',
      line: 'Menus, tools, edit types and Effects panel folders are laid out the way Premiere Pro editors know them.',
    },
    {
      from: 'CapCut',
      line: 'Beat cuts, karaoke captions, sound effects and a ducked music bed are each one request to your AI.',
    },
  ],
  limits: [
    'Export from the editor writes H.264 MP4 only, and it renders in a WebAssembly worker on one thread, so long films take a while.',
    'It does not open Premiere Pro, CapCut or other editors’ project files yet. Interchange with EDL, AAF, OTIO and Final Cut XML is in the engine but not yet shown working end to end.',
    'Speech-to-text transcription is not included in the Kition build.',
    'Some transitions are simple stand-ins: Morph Cut is a cross dissolve, and the Smart Tools and Text transitions do not analyse content.',
    'A reopened project starts with the playhead at 0.',
  ],
  faq: [
    {
      q: 'Is Kition film free?',
      a: 'Yes. It is free in the Kition desktop app.',
    },
    {
      q: 'What video files can I edit?',
      a: 'Open an MP4, MOV or WebM file to start a project, or import video, audio and stills into an existing one. The built-in decoders read H.264, HEVC, VP9, AV1, ProRes, DNxHR and MPEG-2 video.',
    },
    {
      q: 'How do I export my video?',
      a: 'Use Export Media. Kition film renders the sequence, or its In to Out range, as an H.264 MP4 with AAC audio and saves it next to the project. Burned-in captions are included.',
    },
    {
      q: 'Can an AI edit my video?',
      a: 'Yes. Your AI reads the timeline, runs the same commands the editor uses (place, trim, cut, transitions, titles, audio), checks the project for problems, and can work in a draft you review before the file changes.',
    },
    {
      q: 'Can I open my Premiere Pro or CapCut projects?',
      a: 'Not yet. Kition film opens its own .kfilm projects and starts new projects from MP4, MOV and WebM clips.',
    },
    {
      q: 'Does it support Chinese, Japanese and Korean titles?',
      a: 'Yes. Titles and burned-in captions take CJK text, and Chinese captions wrap correctly. If the bundled fonts lack a character, a font file can be added for it.',
    },
  ],
  sources: [
    'kition-film kit.json (formats, creates, exports mp4 via file.exportMedia, imports mp4/mov/webm project-from-clip, menus, headless program kition-film)',
    'kition-film README.md and docs/gaps.md (677 commands, P0 features, playhead not saved, interchange partial)',
    'kition-film docs/target-app-parity.md (feature status, Premiere Pro 2026 target)',
    'kition-film crates/engine/project/src/vtransition.rs test premiere_26_transition_tree (84 video transitions in 10 folders + 21 legacy)',
    'kition-film crates/engine/project/src/effect.rs effect_defs() counted by a scratch program: 93 video effects in 16 Video Effects folders, 55 audio effects, 3 audio crossfades',
    'kition-film crates/render/render/src/transitions/mod.rs (Morph Cut is a cross dissolve; Smart Tools / Text are procedural stand-ins)',
    'kition-film crates/render/render/src/effects.rs every_effect_runs_and_stays_finite; audio_fx.rs every_audio_effect_has_dsp',
    'kition-film web/src/movie.ts and web/src/menus/kitMenus.ts (editor export is H.264 MP4 beside the project, stepped in a single-threaded WebAssembly worker)',
    'kition-film crates/formats/export/src/lib.rs (Format::H264 = MP4 H.264 + AAC; quality → constant quality)',
    'kition-film crates/media/media/src/lib.rs STILL/AUDIO/VIDEO_EXTENSIONS; crates/media/codecs/src/video.rs (H.264, HEVC, VP9, AV1, ProRes, APV, DNxHR, MPEG-2 decoders)',
    'kition-film web/src/tools/catalog.ts (17 tools: Selection, Track Select, Ripple, Rolling, Rate Stretch, Remix, Razor, Slip, Slide, Pen, Rectangle, Ellipse, Hand, Zoom, Type, Vertical Type)',
    'kition-film bindings/wasm/src/descriptions.rs (command names: timeline.place, timeline.placeMany, sequence.closeGap, item.newColorMatte, audio.detectBeats, transition.beatCut, audio.bed, caption.add, caption.setStyle, clip.sceneEditDetection, essentialSound.generateDucking, mixer.*, masks.*, lumetri.*, multicam.*)',
    'kition-film agent/checks.json and agent/guide.md (check codes and fixes, promo workflow commands)',
    'kition-film cases/film.agent.draft/red-matte/case.yaml (draft leaves the file unchanged)',
    'kition-film docs/captions.md (caption track style, burn-in); CHANGELOG.md Unreleased (karaoke captions, Chinese wrapping in burn-in, audio.bed, beat detection)',
    'kition-film crates/engine/engine/Cargo.toml (whisper feature off by default and in wasm builds)',
    'kition-film crates/formats/ (no CapCut project reader in the tree)',
  ],
}
