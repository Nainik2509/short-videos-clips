#!/usr/bin/env node
// Prepare the YouTube upload text for a finished story: title, description, hashtags, playlist, pinned comment, checklist.
//
//   npm run youtube -- <story-slug>      writes stories/<slug>/youtube.md
//
// Nothing is uploaded. You (or the Claude extension, with your OK) paste it into YouTube Studio.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, die} from '../shared/lib.mjs';

const slug = process.argv[2];
if (!slug) die('usage: npm run youtube -- <story-slug>');
const dir = path.join(ROOT, 'stories', slug);
const storyPath = path.join(dir, 'story.json');
if (!fs.existsSync(storyPath)) die(`stories/${slug}/story.json not found.`);
const story = JSON.parse(fs.readFileSync(storyPath, 'utf8'));

const hindi = story.language === 'hindi';
const partWord = hindi ? 'भाग' : 'Part';
// The title is the searched question, uncut: YouTube allows 100 characters.
const title = story.hook;
if (title.length > 100) die(`hook is ${title.length} characters; a YouTube title allows 100. Shorten "hook" in story.json.`);
const english = story.language === 'english';
const series = story.series ? `${story.series}${story.part ? ` · ${partWord} ${story.part}` : ''}` : '';
const langTag = {hindi: '#हिंदी', hinglish: '#Hinglish', other: ''}[story.language] ?? '';
const seriesTag = story.series ? `#${story.series.replace(/[^\p{L}\p{M}\p{N}]+/gu, '')}` : '';
const hashtags = [seriesTag, ...(english ? [] : [langTag, '#Kahani']), '#Shorts'].filter(Boolean).join(' ');
const videoLanguage = {hindi: 'Hindi', hinglish: 'Hindi', english: 'English', other: '(your language)'}[story.language];
// Every public text is English + the story's language, so the channel reads well worldwide.
const bilingual = !english;

const text = `# YouTube upload pack: ${story.title}

> Generated from story.json. Edit freely. Check facts and sources before you publish.

## Title (${title.length} characters)
${title}

## Description
${bilingual ? '<The question in English> | ' : ''}${story.hook}

${bilingual ? '<English: 2 lines of the story>\n\n' : ''}<Line 1 of the story>
<Line 2 of the story>

${series ? `${series}\n` : ''}${bilingual ? '\nTranscript (English):\n<English transcript, one line per spoken line>\n\n' : ''}${hindi ? 'ट्रांसक्रिप्ट:\n<transcript>\n\n' : ''}${hindi ? 'स्रोत' : 'Sources'}: <for facts: 2 reliable sources>
${hindi ? 'संगीत' : 'Music'}: <track name, artist, where it is licensed from>

${hashtags}

## Settings
- Playlist: ${story.series ?? '<choose a series playlist>'}
- Video language: ${videoLanguage}
- Visibility: Private first, then Scheduled (same time every day)
- Audience: decide honestly: made for kids or not (a cartoon is not automatically made for kids)
- Content-label questions (altered or synthetic content, made for kids): answer accurately for this video
- Tags (optional, low impact): <the searched question and 2 or 3 close wordings of it>

## Pinned comment
<Optional. Only a real question this story raises, written and posted by the owner. No fixed teaser or "Comment 1 or 2".>

## Before you publish
- [ ] Watched on a phone, with sound and without
- [ ] Frame 0 shows the surprise itself, readable with sound off
- [ ] One searched question (YouTube suggestions, Studio Research tab) is in the title, first description line, first 3 s of narration and subtitles
- [ ] Story built from MASTER-PROMPT.md; exactly one CTA, matched to the reel goal
- [ ] OWNER LINE is in the film
- [ ] The owner watched the whole film
- [ ] Ending and structure differ from the last two films
- [ ] Names and places spelled right in the captions
- [ ] Facts match the sources listed in script.md (facts channel) or a well-known retelling (kahani)
- [ ] Deities (if any) shown calm and respectful
- [ ] Music is licensed; credit is in the description
- [ ] Added to a playlist; scheduled for 18:00 or 20:00 IST
`;
const out = path.join(dir, 'youtube.md');
fs.writeFileSync(out, text);
console.log(`wrote ${path.relative(ROOT, out)}`);
