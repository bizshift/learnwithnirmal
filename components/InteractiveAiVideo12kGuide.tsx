'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Copy,
  Check,
  ExternalLink,
  Share2,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Film,
  Mic,
  FolderTree,
  Sparkles,
  FileCode,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  Image as ImageIcon,
  Sliders,
  Layers,
  DollarSign,
} from 'lucide-react';

interface CarouselSlide {
  id: number;
  title: string;
  subtitle: string;
  mp4: string;
  png: string;
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    title: '01 · Hook',
    subtitle: 'I made ₹12,000 editing ONE 5-minute client video',
    mp4: '/assets/ai-video-12k/Slide01-Hook.mp4',
    png: '/assets/ai-video-12k/Slide01-Hook.png',
  },
  {
    id: 2,
    title: '02 · The Job',
    subtitle: '1 client · 5 minutes · free vs paid stack breakdown',
    mp4: '/assets/ai-video-12k/Slide02-TheJob.mp4',
    png: '/assets/ai-video-12k/Slide02-TheJob.png',
  },
  {
    id: 3,
    title: '03 · Script & Shots',
    subtitle: 'ChatGPT writes spoken script, JSON shot list & style bible',
    mp4: '/assets/ai-video-12k/Slide03-Script.mp4',
    png: '/assets/ai-video-12k/Slide03-Script.png',
  },
  {
    id: 4,
    title: '04 · Voiceover',
    subtitle: 'ElevenLabs Starter (commercial licence) or local Kokoro-82M',
    mp4: '/assets/ai-video-12k/Slide04-Voice.mp4',
    png: '/assets/ai-video-12k/Slide04-Voice.png',
  },
  {
    id: 5,
    title: '05 · Local AI Clips',
    subtitle: 'Keyframes first, Wan 2.2 / LTX-2 inside ComfyUI on local GPU',
    mp4: '/assets/ai-video-12k/Slide05-LocalAI.mp4',
    png: '/assets/ai-video-12k/Slide05-LocalAI.png',
  },
  {
    id: 6,
    title: '06 · Edit & Captions',
    subtitle: 'DaVinci Resolve timeline + WhisperX SRT + -14 LUFS sound mix',
    mp4: '/assets/ai-video-12k/Slide06-Edit.mp4',
    png: '/assets/ai-video-12k/Slide06-Edit.png',
  },
  {
    id: 7,
    title: '07 · Deliver & Pay',
    subtitle: '720p watermarked preview -> 1 revision round -> final + invoice',
    mp4: '/assets/ai-video-12k/Slide07-Deliver.mp4',
    png: '/assets/ai-video-12k/Slide07-Deliver.png',
  },
  {
    id: 8,
    title: '08 · Money Math',
    subtitle: '₹12,000 client fee vs ChatGPT + ElevenLabs Starter costs',
    mp4: '/assets/ai-video-12k/Slide08-MoneyMath.mp4',
    png: '/assets/ai-video-12k/Slide08-MoneyMath.png',
  },
  {
    id: 9,
    title: '09 · Full Workflow',
    subtitle: 'Save this blueprint & apply it on your next client shoot',
    mp4: '/assets/ai-video-12k/Slide09-CTA.mp4',
    png: '/assets/ai-video-12k/Slide09-CTA.png',
  },
];

const LICENCE_TABLE = [
  {
    asset: 'Voiceover',
    tool: 'ElevenLabs Free',
    commercial: 'NO',
    note: 'Free plan has NO commercial licence & requires attribution. Use a Paid Starter plan for client work or local Kokoro-82M.',
    ok: false,
  },
  {
    asset: 'Video Clips',
    tool: 'Wan 2.2 (Alibaba)',
    commercial: 'YES (Apache 2.0)',
    note: 'Apache 2.0 per summaries; verify LICENSE in the official Wan-Video repo before delivery.',
    ok: true,
  },
  {
    asset: 'Video + Audio',
    tool: 'LTX-2 (Lightricks)',
    commercial: 'CONDITIONAL',
    note: 'Community licence with revenue threshold reported. Read the Hugging Face model card first.',
    ok: true,
  },
  {
    asset: 'Local Voice',
    tool: 'Kokoro-82M',
    commercial: 'YES (Apache 2.0)',
    note: 'Weights are Apache 2.0 (espeak-ng phonemizer GPLv3 only matters if redistributing software).',
    ok: true,
  },
  {
    asset: 'Script',
    tool: 'ChatGPT (Paid)',
    commercial: 'YES',
    note: 'You own the output under OpenAI terms. Fact-check every claim before publishing.',
    ok: true,
  },
  {
    asset: 'Music & SFX',
    tool: 'Any Audio Library',
    commercial: 'CHECK LICENCE',
    note: 'Only use tracks licensed for commercial client projects. Never "found on YouTube".',
    ok: false,
  },
  {
    asset: 'Animation Code',
    tool: 'Remotion',
    commercial: 'YES (<=3 ppl)',
    note: 'Free for individuals and teams up to 3 people. Companies with 4+ staff require a Company Licence.',
    ok: true,
  },
];

const OFFICIAL_REPOS = [
  { purpose: 'Node-based AI workflows', name: 'Comfy-Org/ComfyUI', url: 'https://github.com/Comfy-Org/ComfyUI', note: 'Moved from comfyanonymous/ComfyUI' },
  { purpose: 'Desktop installer', name: 'Comfy-Org/desktop', url: 'https://github.com/Comfy-Org/desktop', note: 'Includes ComfyUI-Manager' },
  { purpose: 'Custom nodes manager', name: 'Comfy-Org/ComfyUI-Manager', url: 'https://github.com/Comfy-Org/ComfyUI-Manager', note: 'One-click node installs' },
  { purpose: 'Video load/save nodes', name: 'ComfyUI-VideoHelperSuite', url: 'https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite', note: 'Load Video, Video Combine' },
  { purpose: 'Frame interpolation', name: 'ComfyUI-Frame-Interpolation', url: 'https://github.com/Fannovel16/ComfyUI-Frame-Interpolation', note: 'RIFE VFI smooth motion' },
  { purpose: 'Video upscaling', name: 'ComfyUI-SeedVR2_VideoUpscaler', url: 'https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler', note: 'BlockSwap for low VRAM' },
  { purpose: 'Video model', name: 'Wan-Video/Wan2.2', url: 'https://github.com/Wan-Video/Wan2.2', note: 'Weights on HF under Wan-AI' },
  { purpose: 'Video + audio model', name: 'Lightricks/LTX-2', url: 'https://github.com/Lightricks/LTX-2', note: 'Check model card licence' },
  { purpose: 'Low-VRAM video UI', name: 'deepbeepmeep/Wan2GP', url: 'https://github.com/deepbeepmeep/Wan2GP', note: '6-12 GB VRAM friendly' },
  { purpose: 'Word-level captions', name: 'm-bain/whisperX', url: 'https://github.com/m-bain/whisperX', note: 'Accurate SRT timestamps' },
  { purpose: 'Local Apache 2.0 TTS', name: 'hexgrad/Kokoro-82M', url: 'https://huggingface.co/hexgrad/Kokoro-82M', note: 'CPU/GPU local voiceover' },
  { purpose: 'Code-driven animation', name: 'remotion-dev/remotion', url: 'https://github.com/remotion-dev/remotion', note: 'Used for the 9-slide carousel' },
];

const QA_ITEMS = [
  'Every fact, name, number, and pronunciation matches the client brief.',
  'No AI artefacts: hands, faces, warped products, melting backgrounds, or garbled text.',
  'No unlicensed music, voice, or footage. Voiceover generated on a commercial-licensed plan.',
  'Audio tested on phone speakers: music ducked -18 to -24 dB, no join clicks, loudness checked.',
  'Captions verified: spelling, timing, line length (<=42 chars 16:9 / <=32 chars 9:16), clear of UI.',
  'Colour consistent across shots; skin tones matched naturally.',
  'Logo, brand colours, end card, and CTA visible long enough to read (3 words/sec + 1s).',
  'Watched once on a laptop, once on a phone, and once with sound muted.',
  'Exported in all agreed formats with clean file names (e.g., acme_explainer_16x9_v2.mp4).',
];

const SCRIPT_PROMPT = `You are a senior video scriptwriter for explainer and product videos.

CLIENT BRIEF:
<paste the brief>

Write a voiceover script for a 5:00 video (700–780 words).
Structure:
- 0:00–0:08 HOOK: a specific problem or surprising claim. No "In this video".
- Problem -> why it matters -> solution -> how it works (3 beats) -> proof -> call to action.
- Every 25–35 seconds, add a pattern interrupt: a question, a number, or a contrast.
Style: spoken English, short sentences (max 18 words), no jargon unless the audience uses it.
Mark pauses with "..." and emphasis with *asterisks*.
Do not invent statistics. Where a number is needed, write [NUMBER NEEDED].
Return only the script, split into numbered paragraphs.`;

const SHOTLIST_PROMPT = `Turn this script into a shot list for an AI-generated video.
Rules:
- One shot per 3–5 seconds of narration (so roughly 60–80 shots for 5 minutes).
- Each shot: id (sc01...), vo_text (the exact words it covers), shot_type
  (wide/medium/close-up/macro/overhead/screen-graphic), subject, action,
  camera_motion (static / slow push-in / pan left / orbit / handheld),
  lighting, mood, and "generator": "ai-video" | "motion-graphics" | "stock".
- Use "motion-graphics" for anything with text, numbers, UI or logos
  (AI video models render text badly).
- Keep one consistent visual style (described in a "style_bible" object at the top).
Return valid JSON only: {"style_bible": {...}, "shots": [...]}.

SCRIPT:
<paste script>`;

const VIDEO_PROMPT_BUILDER = `For each shot in this JSON, write a video-generation prompt (60–90 words) using
this order: [shot type + lens], [subject], [action, one clear motion],
[environment], [lighting], [camera motion], [style bible look].
One action per shot. No text or logos. Present tense.
Also write a 12–20 word image prompt for the first frame (keyframe).
Return JSON: [{"id": "sc01", "keyframe_prompt": "...", "video_prompt": "..."}]`;

const STYLE_BIBLE_TEMPLATE = `STYLE BIBLE
Look: cinematic product commercial, soft natural light, shallow depth of field
Palette: warm neutrals + brand teal (#0F766E) accents
Lens: 35mm for wides, 85mm for close-ups
Grain: subtle film grain; no heavy bloom
People: South Asian adults in their 20s–30s, casual office wear
Never: text, logos, watermarks, distorted hands, fast chaotic motion`;

const FOLDER_STRUCTURE = `client-acme-explainer/
├── 00_brief/            brief.md, references, brand assets, contract.pdf
├── 01_script/           script_v3.md, shotlist.json, style-bible.md
├── 02_voice/
│   ├── parts/           vo_p01_t2.wav ... (raw generations, "t2" = take 2)
│   └── vo_master.wav    joined + loudness-normalised (-16 LUFS)
├── 03_keyframes/        sc04_key_s123456.png
├── 04_clips/
│   ├── raw/             sc04_t1_s123456.mp4
│   ├── selects/         sc04.mp4 (the chosen take)
│   └── upscaled/        sc04_1080.mp4
├── 05_audio/            music/, sfx/
├── 06_captions/         vo_master.srt
├── 07_edit/             Resolve project backups, motion-graphics renders
├── 08_exports/          v1_preview_watermarked.mp4, v2_final_16x9.mp4, v2_final_9x16.mp4
├── comfy-workflows/     wan22_i2v_v2.json
├── prompts/             script.md, shotlist.md, video-prompts.md
└── scripts/             ffmpeg and whisperx helpers`;

const GITIGNORE_SNIPPET = `# media and models: back these up, never commit
*.mp4
*.mov
*.wav
*.mp3
*.png
*.jpg
*.safetensors
*.ckpt
*.gguf
02_voice/parts/
04_clips/
08_exports/
!00_brief/refs/*.jpg
.venv/
node_modules/
out/`;

const KOKORO_SCRIPT = `from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro import KPipeline

pipe = KPipeline(lang_code="a")
paras = Path("01_script/script_v3.md").read_text(encoding="utf-8").split("\\n\\n")
out = Path("02_voice/parts"); out.mkdir(parents=True, exist_ok=True)
for i, text in enumerate(p for p in paras if p.strip()):
    chunks = [audio for _, _, audio in pipe(text, voice="af_heart")]
    sf.write(out / f"vo_p{i+1:02}_kokoro.wav", np.concatenate(chunks), 24000)`;

const CONFORM_SCRIPT = `# Conform every selected clip to 1920x1080, 25 fps, H.264, no audio
New-Item -ItemType Directory -Force 04_clips/conformed | Out-Null
Get-ChildItem 04_clips/selects -Filter *.mp4 | ForEach-Object {
  ffmpeg -y -i $_.FullName -vf "fps=25,scale=1920:1080:flags=lanczos,format=yuv420p" \`
    -c:v libx264 -crf 16 -preset slow -an "04_clips/conformed/$($_.Name)"
}`;

export default function InteractiveAiVideo12kGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideMediaMode, setSlideMediaMode] = useState<'video' | 'image'>('video');
  const [selectedVram, setSelectedVram] = useState<'8gb' | '12gb' | '24gb'>('12gb');
  const [activePromptTab, setActivePromptTab] = useState<'script' | 'shotlist' | 'video' | 'bible'>('script');
  const [checkedQa, setCheckedQa] = useState<Record<number, boolean>>({});

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const toggleQa = (idx: number) => {
    setCheckedQa((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const currentSlide = CAROUSEL_SLIDES[slideIdx];
  const qaDoneCount = Object.values(checkedQa).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ffcf32] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
      {/* Top sticky navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-sm dark:border-neutral-800 dark:bg-[#111111]/95">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-800 hover:text-neutral-950 dark:text-neutral-200 dark:hover:text-white"
          >
            <span>←</span>
            <span>BACK TO BIO</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/guides"
              className="border border-neutral-300 bg-white px-2.5 py-1 text-xs font-mono text-neutral-700 shadow-[1px_1px_0px_0px_#000] hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:shadow-[1px_1px_0px_0px_#fff]"
            >
              ALL GUIDES
            </Link>
            <button
              onClick={copyShareLink}
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-[#ffcf32] px-3 py-1 text-xs font-mono font-bold text-neutral-950 shadow-[2px_2px_0px_0px_#000] hover:bg-[#ffd84d]"
            >
              {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
              <span>{copiedShare ? 'COPIED!' : 'SHARE'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10">
        {/* Hero Overview Banner */}
        <div className="border border-neutral-900 bg-white p-6 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-bold uppercase text-neutral-950">
              PRO AI VIDEO WORKFLOW
            </span>
            <span aria-hidden="true">·</span>
            <span>₹12,000 CLIENT PLAYBOOK</span>
            <span aria-hidden="true">·</span>
            <span>CHECKED 2 DEC 2026</span>
          </div>

          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            5-Minute Client Video with Local AI &amp; One Paid Tool
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
            The complete production blueprint behind the carousel{' '}
            <strong>&ldquo;I made ₹12,000 editing ONE video&rdquo;</strong>. Script with ChatGPT, lock a commercially
            licensed voiceover (ElevenLabs Starter or local Kokoro-82M), render clips on your own GPU with{' '}
            <strong>ComfyUI + Wan 2.2 / LTX-2</strong>, and finish cleanly in DaVinci Resolve + WhisperX.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">CLIENT VALUE</div>
              <div className="text-xs font-bold text-[#10B981]">₹12,000 / 5 min</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">SCRIPT TARGET</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white">700–800 Words</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">GPU ENGINE</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white">Wan 2.2 / LTX-2</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">FINAL LOUDNESS</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white">-14 LUFS Master</div>
            </div>
          </div>
        </div>

        {/* Interactive 9-Slide Carousel Viewer */}
        <section className="mt-8 border border-neutral-900 bg-neutral-950 p-4 text-white shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-3">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#ffcf32]">
                <Film className="h-4 w-4" />
                <span>Companion Carousel · Rendered in Remotion</span>
              </div>
              <p className="mt-0.5 text-xs text-neutral-400">
                Slide {currentSlide.id} of 9 — {currentSlide.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11px]">
              <button
                onClick={() => setSlideMediaMode('video')}
                className={`inline-flex items-center gap-1 border px-2 py-1 ${
                  slideMediaMode === 'video'
                    ? 'border-[#ffcf32] bg-[#ffcf32] font-bold text-black'
                    : 'border-neutral-700 bg-neutral-900 text-neutral-300'
                }`}
              >
                <Play className="h-3 w-3" />
                <span>LOOP MP4</span>
              </button>
              <button
                onClick={() => setSlideMediaMode('image')}
                className={`inline-flex items-center gap-1 border px-2 py-1 ${
                  slideMediaMode === 'image'
                    ? 'border-[#ffcf32] bg-[#ffcf32] font-bold text-black'
                    : 'border-neutral-700 bg-neutral-900 text-neutral-300'
                }`}
              >
                <ImageIcon className="h-3 w-3" />
                <span>STILL PNG</span>
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
            {/* 4:5 Slide Preview */}
            <div className="md:col-span-6 flex justify-center">
              <div className="relative aspect-[4/5] w-full max-w-[340px] overflow-hidden border border-neutral-700 bg-black shadow-[3px_3px_0px_0px_#ffcf32]">
                {slideMediaMode === 'video' ? (
                  <video
                    key={currentSlide.mp4}
                    src={currentSlide.mp4}
                    poster={currentSlide.png}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <Image
                    src={currentSlide.png}
                    alt={currentSlide.title}
                    fill
                    sizes="340px"
                    className="object-contain"
                  />
                )}
              </div>
            </div>

            {/* Slide Selector Grid */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-neutral-300">
                  All 9 Carousel Slides (1080×1350)
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSlideIdx((prev) => (prev === 0 ? CAROUSEL_SLIDES.length - 1 : prev - 1))}
                    aria-label="Previous slide"
                    className="border border-neutral-700 bg-neutral-900 p-1.5 hover:border-[#ffcf32]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setSlideIdx((prev) => (prev === CAROUSEL_SLIDES.length - 1 ? 0 : prev + 1))}
                    aria-label="Next slide"
                    className="border border-neutral-700 bg-neutral-900 p-1.5 hover:border-[#ffcf32]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {CAROUSEL_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setSlideIdx(idx)}
                    className={`flex items-center justify-between border px-3 py-2 text-left font-mono text-xs transition-colors ${
                      idx === slideIdx
                        ? 'border-[#ffcf32] bg-[#ffcf32] font-bold text-neutral-950'
                        : 'border-neutral-800 bg-neutral-900/70 text-neutral-300 hover:border-neutral-600'
                    }`}
                  >
                    <span className="truncate">{s.title}</span>
                    <span className={`ml-2 text-[10px] truncate max-w-[180px] ${idx === slideIdx ? 'text-neutral-800' : 'text-neutral-500'}`}>
                      {s.subtitle}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 0. COMMERCIAL LICENCE WARNING */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
              00 · Read This First: Commercial Licences
            </h2>
          </div>

          <div className="mt-3 border border-amber-400 bg-amber-50 p-3 font-mono text-xs text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Critical client rule:</strong> ElevenLabs&apos; free plan has <strong>no commercial licence</strong> and
            requires attribution. Always generate paid client voiceovers while subscribed to a paid tier (e.g. Starter),
            or run local Apache 2.0 <strong>Kokoro-82M</strong>.
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900">
                  <th className="p-2 font-bold">Asset</th>
                  <th className="p-2 font-bold">Tool</th>
                  <th className="p-2 font-bold">Commercial?</th>
                  <th className="p-2 font-bold">What To Do</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {LICENCE_TABLE.map((row) => (
                  <tr key={row.asset + row.tool}>
                    <td className="p-2 font-semibold">{row.asset}</td>
                    <td className="p-2">{row.tool}</td>
                    <td className="p-2">
                      <span
                        className={`inline-block px-1.5 py-0.5 text-[10px] font-bold ${
                          row.ok
                            ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-300'
                        }`}
                      >
                        {row.commercial}
                      </span>
                    </td>
                    <td className="p-2 font-sans text-neutral-600 dark:text-neutral-400">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 1. PIPELINE OVERVIEW & HARDWARE TIERS */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#ffcf32]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                01 · Pipeline Order &amp; Hardware Tiers
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500">15–28 hrs total</span>
          </div>

          <div className="mt-3 overflow-x-auto border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-[#ffcf32]">
            BRIEF ─► SCRIPT + SHOT LIST ─► VOICEOVER ─► WHISPERX TIMING ─► KEYFRAMES ─► AI CLIPS ─► EDIT ─► SOUND ─► CAPTIONS ─► GRADE ─► QA ─► DELIVER
          </div>

          <p className="mt-3 border-l-4 border-[#ffcf32] bg-neutral-50 p-3 text-xs font-medium text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
            <strong>Golden rule: lock the voiceover before you generate any video.</strong> The voice timing decides how
            long every shot is. If you generate clips first, you waste GPU hours on shots of the wrong length.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { id: '8gb', label: '8 GB VRAM (RTX 4060 Laptop)' },
              { id: '12gb', label: '12–16 GB VRAM (Sweet Spot)' },
              { id: '24gb', label: '24 GB+ VRAM (Studio)' },
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => setSelectedVram(tier.id as '8gb' | '12gb' | '24gb')}
                className={`border px-3 py-1.5 font-mono text-xs font-bold ${
                  selectedVram === tier.id
                    ? 'border-neutral-900 bg-[#ffcf32] text-neutral-950 shadow-[2px_2px_0px_0px_#000]'
                    : 'border-neutral-300 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>

          <div className="mt-3 border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs leading-relaxed dark:border-neutral-800 dark:bg-neutral-900/70">
            {selectedVram === '8gb' && (
              <div>
                <strong className="text-neutral-950 dark:text-white">
                  Wan 2.2 TI2V-5B with offloading or Wan2GP low-VRAM profile
                </strong>
                <p className="mt-1 font-sans text-neutral-600 dark:text-neutral-400">
                  Slower renders. Keep clips short (3–5s), generate at 540p/720p, and upscale later with SeedVR2 BlockSwap.
                  <strong> 32 GB system RAM + fast NVMe SSD</strong> strongly recommended.
                </p>
              </div>
            )}
            {selectedVram === '12gb' && (
              <div>
                <strong className="text-neutral-950 dark:text-white">
                  Wan 2.2 5B comfortably, quantised (GGUF / FP8) 14B models, distilled LTX-2
                </strong>
                <p className="mt-1 font-sans text-neutral-600 dark:text-neutral-400">
                  The sweet spot for freelance client work. Queue all 60–80 shots overnight in ComfyUI and review your takes
                  in the morning.
                </p>
              </div>
            )}
            {selectedVram === '24gb' && (
              <div>
                <strong className="text-neutral-950 dark:text-white">
                  Full Wan 2.2 14B models, full LTX-2 audio+video pipelines, SeedVR2 7B upscaling
                </strong>
                <p className="mt-1 font-sans text-neutral-600 dark:text-neutral-400">
                  Fast iteration and higher motion fidelity. Keep cooling stable during overnight batch renders.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 2. PROJECT SETUP & GIT */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <FolderTree className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
              02 · Folder Setup, Naming &amp; .gitignore
            </h2>
          </div>

          <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
            Keep scene IDs (<code className="font-mono">sc04</code>), takes (<code className="font-mono">t1</code>), and
            seeds (<code className="font-mono">s123456</code>) in filenames so every frame is reproducible. Never commit
            renders or <code className="font-mono">.safetensors</code> models to Git.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200">
              <div className="mb-2 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
                <span>PROJECT TREE</span>
                <button
                  onClick={() => copyText('tree', FOLDER_STRUCTURE)}
                  className="flex items-center gap-1 text-[#ffcf32] hover:underline"
                >
                  {copiedKey === 'tree' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'tree' ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
              <pre className="overflow-x-auto leading-relaxed">{FOLDER_STRUCTURE}</pre>
            </div>

            <div className="border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200">
              <div className="mb-2 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
                <span>.GITIGNORE</span>
                <button
                  onClick={() => copyText('gitignore', GITIGNORE_SNIPPET)}
                  className="flex items-center gap-1 text-[#ffcf32] hover:underline"
                >
                  {copiedKey === 'gitignore' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'gitignore' ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
              <pre className="overflow-x-auto leading-relaxed">{GITIGNORE_SNIPPET}</pre>
            </div>
          </div>
        </section>

        {/* STEP-BY-STEP PRODUCTION PLAYBOOK */}
        <div className="mt-10 space-y-6">
          <div className="border-b border-neutral-900 pb-2 dark:border-neutral-700">
            <h2 className="font-mono text-lg font-black uppercase tracking-tight text-neutral-950 dark:text-white">
              Step-by-Step Production Workflow
            </h2>
            <p className="font-mono text-xs text-neutral-500">From raw client brief to final paid export</p>
          </div>

          {/* STEP 1: CHATGPT SCRIPT & SHOT LIST */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                01
              </span>
              <span>BRIEF, SCRIPT &amp; SHOT LIST (CHATGPT)</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              700–800 Words · Structured JSON Shot List · Style Bible
            </h3>
            <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
              Ask the client for audience, placement (16:9 / 9:16), must-say legal facts, brand assets, 3 references they
              like + 1 they hate, and revision limits. Narration runs at <strong>140–160 words/min</strong> (~750 words
              for a 5-minute video).
            </p>

            {/* Copyable Prompts Tabs */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {[
                { id: 'script', label: '1. Script Prompt' },
                { id: 'shotlist', label: '2. Shot List JSON Prompt' },
                { id: 'video', label: '3. Video Prompt Builder' },
                { id: 'bible', label: '4. Style Bible Template' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePromptTab(tab.id as 'script' | 'shotlist' | 'video' | 'bible')}
                  className={`border px-2.5 py-1 font-mono text-xs font-bold ${
                    activePromptTab === tab.id
                      ? 'border-neutral-900 bg-[#ffcf32] text-black'
                      : 'border-neutral-300 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-2 border border-neutral-900 bg-neutral-950 p-3 font-mono text-xs text-neutral-100">
              <div className="mb-2 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
                <span className="uppercase">{activePromptTab} PROMPT</span>
                <button
                  onClick={() =>
                    copyText(
                      `prompt-${activePromptTab}`,
                      activePromptTab === 'script'
                        ? SCRIPT_PROMPT
                        : activePromptTab === 'shotlist'
                          ? SHOTLIST_PROMPT
                          : activePromptTab === 'video'
                            ? VIDEO_PROMPT_BUILDER
                            : STYLE_BIBLE_TEMPLATE
                    )
                  }
                  className="flex items-center gap-1 bg-[#ffcf32] px-2 py-0.5 font-bold text-black hover:bg-[#ffd84d]"
                >
                  {copiedKey === `prompt-${activePromptTab}` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === `prompt-${activePromptTab}` ? 'COPIED!' : 'COPY'}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap leading-relaxed text-[11px]">
                {activePromptTab === 'script'
                  ? SCRIPT_PROMPT
                  : activePromptTab === 'shotlist'
                    ? SHOTLIST_PROMPT
                    : activePromptTab === 'video'
                      ? VIDEO_PROMPT_BUILDER
                      : STYLE_BIBLE_TEMPLATE}
              </pre>
            </div>
          </div>

          {/* STEP 2: VOICEOVER & WHISPERX TIMING */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                02
              </span>
              <span>VOICEOVER &amp; TIMING (ELEVENLABS STARTER / KOKORO-82M)</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              Chunk Generation, -16 LUFS Master &amp; WhisperX Alignment
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="font-mono font-bold text-neutral-950 dark:text-white mb-1.5 flex items-center gap-1.5">
                  <Mic className="h-3.5 w-3.5 text-[#ffcf32]" />
                  <span>ElevenLabs Natural Settings</span>
                </div>
                <ul className="space-y-1 text-neutral-600 dark:text-neutral-400">
                  <li>• <strong>Chunks:</strong> 400–900 characters per paragraph</li>
                  <li>• <strong>Stability:</strong> 40–55% (expressive yet consistent)</li>
                  <li>• <strong>Similarity:</strong> 70–80% | <strong>Style:</strong> 0–15%</li>
                  <li>• Spell phonetically (&ldquo;twelve thousand rupees&rdquo;, not ₹12,000)</li>
                </ul>
              </div>

              <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="font-mono font-bold text-neutral-950 dark:text-white mb-1.5">
                  Join, Normalise (-16 LUFS) &amp; WhisperX
                </div>
                <div className="space-y-1.5 font-mono text-[10.5px] text-neutral-800 dark:text-neutral-200">
                  <div className="bg-neutral-200/70 p-1.5 dark:bg-neutral-800">
                    ffmpeg -f concat -safe 0 -i 02_voice/parts.txt -c:a pcm_s16le -ar 48000 02_voice/vo_joined.wav
                  </div>
                  <div className="bg-neutral-200/70 p-1.5 dark:bg-neutral-800">
                    ffmpeg -i 02_voice/vo_joined.wav -af &quot;highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11&quot; -ar 48000 02_voice/vo_master.wav
                  </div>
                  <div className="bg-neutral-200/70 p-1.5 dark:bg-neutral-800">
                    whisperx 02_voice/vo_master.wav --model large-v2 --language en --output_format srt --output_dir 06_captions --compute_type int8
                  </div>
                </div>
              </div>
            </div>

            {/* Local Kokoro Python snippet */}
            <div className="mt-3 border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200">
              <div className="mb-1.5 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
                <span>LOCAL COMMERCIAL ALTERNATIVE · KOKORO-82M (APACHE 2.0)</span>
                <button
                  onClick={() => copyText('kokoro', KOKORO_SCRIPT)}
                  className="flex items-center gap-1 text-[#ffcf32] hover:underline"
                >
                  {copiedKey === 'kokoro' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'kokoro' ? 'COPIED' : 'COPY PYTHON'}</span>
                </button>
              </div>
              <pre className="overflow-x-auto leading-relaxed">{KOKORO_SCRIPT}</pre>
            </div>
          </div>

          {/* STEP 3: LOCAL AI VISUALS IN COMFYUI */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                03
              </span>
              <span>AI VISUALS ON YOUR GPU (COMFYUI)</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              Image-First Workflow, 3-Second Clips &amp; Clean-Up Pass
            </h3>

            <div className="mt-3 space-y-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
              <p>
                <strong>Never rely on text-to-video alone.</strong> Generate a clean keyframe first, inspect hands and
                faces, then run <strong>Wan 2.2</strong> or <strong>LTX-2</strong> Image-to-Video for 3–5 seconds per
                take. Use <strong>Remotion / Resolve Fusion</strong> for all text, UI, charts, or logos.
              </p>

              <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="font-mono font-bold text-neutral-950 dark:text-white">
                  Motion Prompt Formula:
                </div>
                <div className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  [shot + lens] + [subject] + [one clear action] + [environment] + [light] + [camera move] + [look]
                </div>
                <p className="mt-2 italic text-neutral-600 dark:text-neutral-400">
                  &ldquo;Medium close-up, 85mm. A young woman at a sunlit desk lifts a matte black coffee mug and smiles at
                  her laptop. Modern home office, plants in soft focus. Warm morning light from a window on the left. Slow
                  push-in. Cinematic commercial look, shallow depth of field, subtle film grain.&rdquo;
                </p>
              </div>

              <div className="border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200">
                <div className="mb-1.5 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
                  <span>POWERSHELL · CONFORM ALL SELECTS TO 1080P 25FPS (scripts/conform-all.ps1)</span>
                  <button
                    onClick={() => copyText('conform', CONFORM_SCRIPT)}
                    className="flex items-center gap-1 text-[#ffcf32] hover:underline"
                  >
                    {copiedKey === 'conform' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedKey === 'conform' ? 'COPIED' : 'COPY PS1'}</span>
                  </button>
                </div>
                <pre className="overflow-x-auto leading-relaxed">{CONFORM_SCRIPT}</pre>
              </div>
            </div>
          </div>

          {/* STEP 4: EDIT, SOUND, COLOUR & CAPTIONS */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                04
              </span>
              <span>EDIT, SOUND, COLOUR &amp; CAPTIONS (DAVINCI RESOLVE FREE)</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              Editing Grammar, Sound Layering &amp; -14 LUFS Export
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="font-mono font-bold text-neutral-950 dark:text-white mb-1">Editing Grammar</div>
                <ul className="space-y-1 text-neutral-600 dark:text-neutral-400">
                  <li>• Lay <code className="font-mono">vo_master.wav</code> on A1 as the timeline spine.</li>
                  <li>• Cut on action or a stressed word — never mid-breath.</li>
                  <li>• Use J-cuts / L-cuts (6–12 frames) &amp; vary shot sizes.</li>
                  <li>• Pattern interrupt every 20–30s; hold text 3 words/sec + 1s.</li>
                </ul>
              </div>

              <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="font-mono font-bold text-neutral-950 dark:text-white mb-1">Pro Sound Mix</div>
                <ul className="space-y-1 text-neutral-600 dark:text-neutral-400">
                  <li>• <strong>Voice:</strong> Reference peaks around -6 dBFS.</li>
                  <li>• <strong>Music:</strong> -18 to -24 dB under voice (ducked).</li>
                  <li>• <strong>SFX:</strong> Short whooshes &amp; clicks on transitions/pops.</li>
                  <li>• <strong>Room tone:</strong> Subtle ambience under silent AI b-roll.</li>
                </ul>
              </div>
            </div>

            <div className="mt-3 border border-neutral-200 bg-neutral-50 p-3 font-mono text-[11px] dark:border-neutral-800 dark:bg-neutral-900">
              Verify final export loudness:{' '}
              <code className="text-[#10B981]">
                ffmpeg -i 08_exports/v2_final_16x9.mp4 -af loudnorm=print_format=summary -f null -
              </code>
            </div>
          </div>

          {/* 7. PRO ANIMATION SKILLS */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <Sparkles className="h-4 w-4 text-[#ffcf32]" />
              <span>MOTION DESIGN &amp; REMOTION</span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              10 Animation Principles That Separate Pro From Amateur
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {[
                '1. Never move linearly — ease-out on entry, ease-in on exit.',
                '2. Overshoot & settle — slight spring bounce feels physical.',
                '3. Stagger elements by 3–6 frames at 30 fps.',
                '4. One hero per moment — everything else holds or drifts subtly.',
                '5. Consistent timing system: stick to 6 / 12 / 18 / 24 frames.',
                '6. Animate in fast (8–15 frames), hold long for reading.',
                '7. Travel along subtle arcs, not robotic straight lines.',
                '8. Secondary motion — slow float or shadow shift keeps frames alive.',
                '9. Motivated transitions — tied to travel direction or sound.',
                '10. Animate to sound — hit key poses on stressed syllables.',
              ].map((rule) => (
                <div key={rule} className="border border-neutral-200 bg-neutral-50 p-2 dark:border-neutral-800 dark:bg-neutral-900">
                  {rule}
                </div>
              ))}
            </div>
          </div>

          {/* STEP 5: DELIVERY & INTERACTIVE QA CHECKLIST */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  05
                </span>
                <span>DELIVERY, REVISIONS &amp; QA CHECKLIST</span>
              </div>
              <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-mono text-[11px] font-bold text-black">
                {qaDoneCount} / {QA_ITEMS.length} CHECKED
              </span>
            </div>

            <h3 className="mt-2 text-lg font-bold text-neutral-950 dark:text-white">
              Pre-Delivery QA Checklist &amp; Client Handover
            </h3>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Send a watermarked 720p preview first for timecoded notes, batch all revisions into 1 agreed round, then
              deliver masters + SRT + licence summary + invoice. Archive the folder for 6+ months.
            </p>

            <div className="mt-4 divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
              {QA_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleQa(idx)}
                  className="flex cursor-pointer items-start gap-3 p-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
                >
                  <input
                    type="checkbox"
                    checked={!!checkedQa[idx]}
                    onChange={() => {}}
                    className="mt-0.5 h-4 w-4 rounded-none border-neutral-900 accent-[#ffcf32]"
                  />
                  <span
                    className={`text-xs ${
                      checkedQa[idx] ? 'line-through text-neutral-400' : 'text-neutral-800 dark:text-neutral-200'
                    }`}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* OFFICIAL GITHUB REPOS DIRECTORY */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
              09 · Verified GitHub Repos &amp; Tools (Checked Dec 2026)
            </h2>
            <span className="font-mono text-xs text-neutral-500">12 Official Links</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between border border-neutral-300 bg-neutral-50 p-3 hover:border-neutral-900 hover:bg-[#ffcf32]/15 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-[#ffcf32]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500">
                    <span>{repo.purpose}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-neutral-950 dark:text-white">
                    {repo.name}
                  </div>
                </div>
                <div className="mt-1.5 text-[11px] text-neutral-600 dark:text-neutral-400">{repo.note}</div>
              </a>
            ))}
          </div>
        </section>

        {/* Footer Share CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-neutral-900 bg-[#ffcf32] p-4 font-mono text-neutral-950 shadow-[4px_4px_0px_0px_#000]">
          <div>
            <div className="text-xs font-black uppercase">Bookmark This Client Playbook</div>
            <div className="text-[11px] text-neutral-800">
              Lock VO → Time shots with WhisperX → Paint keyframes → Render local AI clips → Deliver.
            </div>
          </div>
          <button
            onClick={copyShareLink}
            className="border border-neutral-950 bg-black px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_0px_#fff] hover:bg-neutral-800"
          >
            {copiedShare ? 'LINK COPIED!' : 'SHARE PLAYBOOK'}
          </button>
        </div>
      </main>
    </div>
  );
}
