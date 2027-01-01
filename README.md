# Animated Story Studio: make vertical animated Shorts and Reels with code

Animated Story Studio is an open-source studio for 1080×1920, 30 fps story videos (YouTube Shorts, Instagram Reels),
built with [Remotion](https://www.remotion.dev/) and TypeScript. You write a script and add a voice-over; characters,
scenery and captions are drawn in code (SVG, or 3D with three.js), so every part of a series looks the same.
It works in English, Hindi, Hinglish and other Indian languages. By **Nainik Mehta**.

## What can it make?

| Reel type | How it works |
|---|---|
| Animated story (folk tale, mythology, moral story, facts, explainer) | `story.json` scenes that follow your voice-over word by word |
| 3D stick-figure story | Same story files with `"renderer": "toon3d"`: painted 3D sets, ink outlines, moving camera |
| Your own footage | Dead air cut; hook, captions and music added |

Every reel gets captions inside a safe zone, audio at about -14 LUFS, an H.264 MP4, a contact sheet and a cover image.
Styles: flat, paper cut-out, Madhubani, glow line and Stick Tales.

## What do I need?

| Tool | Version | Used for |
|---|---|---|
| Node.js | 20+ | Remotion |
| ffmpeg | recent | cutting, audio mixing, exports |
| Python | 3.10+ | word timings (faster-whisper) |
| yt-dlp | recent | optional: pulling reference videos |

Remotion downloads its own headless browser if it needs one.

```bash
npm install
python3.12 -m venv ~/.venvs/whisper
~/.venvs/whisper/bin/pip install -r tools/requirements.txt
npm run studio   # preview every example story
```

## How do I make a reel?

```bash
npm run new-story -- my-story --title "My story" --hook "Why does the moon follow our car?" \
    --language english --style paperCutout
# Write stories/my-story/script.md and voice.txt, then record voice/my-story.mp3.
npm run timings -- voice/my-story.mp3 --script stories/my-story/voice.txt --language en --out stories/my-story/timings.json
# Fill in stories/my-story/story.json.
npm run storyboard -- my-story                          # one still per scene: check before rendering
npm run finish -- my-story --music music/track.mp3      # final.mp4, qc.jpg, cover.jpg
```

The repository ships finished story folders in [stories/](stories/); start with `sailing-stones`. Voice-overs and music
are not included.

## Can I edit my own video clip?

Yes. Put it in `raw-footage/` and run:

```bash
npm run edit -- raw-footage/clip.mp4 --hook "Your first line" --music music/track.mp3
```

Re-run with flags to change the hook size, captions or music volume. See [docs/EDIT-YOUR-FOOTAGE.md](docs/EDIT-YOUR-FOOTAGE.md).

## Do I need Claude or an AI video generator?

No. Every picture is drawn by code in this repository, and every step above is a plain `npm` command.
[CLAUDE.md](CLAUDE.md) holds the studio rules, so [Claude Code](https://claude.com/claude-code) can run the same steps with you.

## Commands

| Command | What it does |
|---|---|
| `npm run new-story -- <slug> ...` | Create a story folder from the template and register it |
| `npm run timings -- <voice> --script <voice.txt> --out <timings.json>` | Time every word of your script against the voice-over |
| `npm run storyboard -- <slug>` | One still per scene, tiled into a sheet |
| `npm run finish -- <slug> [--music file]` | Render, mix, export |
| `npm run youtube -- <slug>` | YouTube title, description, hashtags and checklist |
| `npm run edit -- raw-footage/<clip> ...` | Edit your own footage |
| `npm run refs -- <link>` | Download and analyse reference videos |
| `npm run still3d -- <slug> <frames>` | Debug stills of a 3D story |
| `npm run brand` | Render the channel logo, banner and logo sting |
| `npm run studio` | Live preview |
| `npm run check` | Type check and tool syntax check |

## Project layout

```
stories/<slug>/   story.json, script.md, voice.txt, timings.json, captions, upload text
src/              story (engine), rig, scenery, styles, toon3d + videos (3D), edit, brand, lib
tools/            story/ (timings, storyboard, finish)  footage/ (edit, refs)  publish/ (youtube, brand)
docs/  channel/   guides and research; YouTube channel series, topics and settings
voice/ music/     your audio (git-ignored)
```

## Guides

- [Animated story reels, step by step](docs/KAHANI-GUIDE.md)
- [Edit your own footage](docs/EDIT-YOUR-FOOTAGE.md)
- [YouTube Shorts channel playbook](docs/CHANNEL-PLAYBOOK.md), used for
  [Doodle Story Tales](https://www.youtube.com/@DoodleStoryTalesOfficial)

## Can I use it commercially?

The studio's code is [MIT licensed](LICENSE). Remotion has its own licence: free for individuals and small teams,
paid for larger companies ([remotion.dev/license](https://www.remotion.dev/license)). See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
