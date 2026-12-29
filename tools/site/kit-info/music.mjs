// music: what the kit is, for the Info tab of its showcase page (/showcase/music/info). The
// shape and the rules are in index.mjs.

export default {
  id: 'music',
  verb: 'Compose.',
  commands: 49,
  pitch:
    'Write songs and backing tracks as notes you can still change: sections, tracks, patterns and clips, played by instruments that come with the kit. Tell a song how long the video is and it repeats or drops whole phrases to get there. Your AI writes in the same file: chords, a bass line, a beat, and where each plays.',
  forWho: 'People who need music for a video, a game or a podcast, and anyone who sketches songs.',
  features: [
    {
      title: 'As long as the picture',
      lead: 'Ask for 30 seconds and the song still ends on its ending.',
      items: [
        'Sections that may repeat, and sections that stay as they are, such as an intro and an ending',
        'Fit to length repeats or drops whole phrases, then changes the tempo a little',
        'When a length cannot be reached, it says which ones can',
        'Sections and tempo are written into the WAV, so a film can cut to its beats',
      ],
    },
    {
      title: 'Notes and patterns',
      lead: 'Write a phrase once and play it wherever you want.',
      items: [
        'Patterns hold the notes; clips play them on a track, looped as long as they run',
        'Change a pattern and every clip follows, or give one clip a pattern of its own',
        'A piano roll for notes and a step grid for drums',
        'Quantize, humanize, velocity, swing and key',
        'Tempo changes and ramps, exact triplets and quintuplets',
      ],
    },
    {
      title: 'Instruments that come with it',
      lead: 'Nothing else to install, and the same sound on every machine.',
      items: [
        'Recorded: piano, strings, flute, two-string fiddle, zither, classical guitar, electric bass and drum kit',
        'Synthesized: drums, bass, electric piano and a synthesizer',
        'Presets for each of them',
        'A sampler that plays your own recording at the pitch of the notes',
      ],
    },
    {
      title: 'Mix',
      lead: 'Balance the tracks, and read how it sounds as numbers.',
      items: [
        'Volume, pan, mute and solo for each track',
        'Effects on tracks, submixes, and reverbs several tracks share',
        'Values that change over the song: volume, pan, instrument and effect settings',
        'Loudness, peaks and balance, measured for the song, a track or a section',
      ],
    },
    {
      title: 'Recordings, WAV and MIDI',
      lead: 'Bring in what you have and take the song anywhere.',
      items: [
        'Drop an audio file on the arrangement; it plays at its own speed',
        'Import a .mid file with its tempos and markers, and export one other music software opens',
        'Export the song as one WAV, or a file for each track or submix',
      ],
    },
  ],
  formats: [
    { ext: 'kmusic', open: true, save: true, note: 'The native format: tempo, sections, tracks, patterns and clips. The workspace keeps the recordings; File › Send a Copy… puts them with the song in one file for someone else.' },
    { ext: 'wav', open: false, save: true, imports: true, note: 'Exports the song as it sounds, or a file for each track or submix. WAV files can be placed on a track.' },
    { ext: 'mid', open: false, save: true, imports: true, note: 'Exports the notes, with each track’s volume and pan; effects and automation are not in it. MIDI files are imported with tempos, time signatures, key and markers.' },
  ],
  prompts: [
    {
      ask: 'Write a calm 30-second track with piano, soft strings and a light beat.',
      does: 'Adds the tracks with `track.add`, writes the chords, the line and the beat as patterns with `pattern.add`, places them with `clip.add`, names the sections with `section.add` and sets the length with `song.fit`.',
    },
    {
      ask: 'The video is 42 seconds now. Make the music fit.',
      does: 'Runs `song.fit` with 42 seconds. It repeats or drops phrases of the sections that may repeat and keeps the ending; if it cannot get there, it says which lengths it can.',
    },
    {
      ask: 'The chorus is too busy. Take the lead out and make the drums softer there.',
      does: 'Finds the chorus with `music_inspect`, deletes the lead’s clips there with `edit.delete` and lowers the drums over those bars with `automation.set`.',
    },
    {
      ask: 'Is it too loud for a video?',
      does: 'Measures loudness, peaks and balance with `song.measure` and changes the levels with `track.set` when they are off.',
    },
    {
      ask: 'Give me the tracks as separate files.',
      does: 'Exports the song with `music_export` as WAV files, one for each track or submix that plays into the master: tracks in one submix come as one file.',
    },
  ],
  agentChecks: [
    'The check finds clips without a pattern, missing recordings, silent tracks and songs, clipping, and songs that are far too loud or too quiet.',
    'It finds notes an instrument cannot play, notes out of the key, overlapping notes and notes after the end of their pattern.',
    'The agent looks at a picture of the arrangement or of a pattern, and reads loudness and balance as numbers. Whether it sounds good is yours to hear.',
    'The agent can work in a draft; your song stays as it was until you merge it.',
  ],
  switchingFrom: [],
  limits: [
    'It does not record from a microphone, and there is no MIDI keyboard input.',
    'There is no singing voice: a song that is sung needs a recording of the singer.',
    'Recordings play as they are: they are not stretched to a tempo or transposed. A song holds an hour of them at most.',
    'Several time signatures in one song are set by your AI, not by hand.',
    'No comments and no live co-editing yet.',
  ],
  faq: [
    {
      q: 'Is the music generated as audio?',
      a: 'No. Your AI writes notes, and the kit’s instruments play them. So you can change one chord, take the drums out of the verse or make the song eight bars longer.',
    },
    {
      q: 'Who owns the songs?',
      a: 'You do. The songs you make with Kition music are yours.',
    },
    {
      q: 'How does it work with Film?',
      a: 'Music writes, Film mixes. Fit the song to the length of the cut, export the WAV and put it under your film.',
    },
    {
      q: 'Can I open it in other music software?',
      a: 'Export a .mid file for the notes, or WAV files for each track. The .kmusic file itself opens in Kition.',
    },
    {
      q: 'How much does it cost?',
      a: 'Music is free in the Kition desktop app.',
    },
  ],
  sources: [
    'kition-music kit.json (formats, exports), README.md (what it does, formats, maturity), agent/guide.md (tools, commands, instruments), agent/checks.json (what the check finds), docs/gaps.md (limits)',
  ],
}
