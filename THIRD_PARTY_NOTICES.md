# Third-party notices

The studio's own code is (c) 2026 Nainik Mehta (see `LICENSE`). One part is adapted from third-party code, noted below.

It depends on open-source packages that keep their own licences and are installed by `npm install` / `pip install`:

| Package | Used for | Licence |
|---|---|---|
| Remotion (`remotion`, `@remotion/*`) | building video from React code | Remotion licence: free for individuals and teams of up to 3; larger companies need a company licence (remotion.dev/license) |
| React, React DOM | UI components | MIT |
| TypeScript | type checking | Apache-2.0 |
| three, `@react-three/*` | 3D stories | MIT |
| postprocessing | 3D effects | Zlib |
| faster-whisper, PyAV | word timings (in `~/.venvs/whisper`) | MIT / BSD |

Runtime tools (not bundled): ffmpeg, yt-dlp, Google Chrome / Chromium.

## Adapted code: `src/toon3d`

The 3D look (ink outlines, lens blur, colour grade, two-tone light, character drawing) is adapted from the
`cartoon-3d-short` Claude skill, MIT licensed:

```
MIT License

Copyright (c) 2026 Mr omi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
