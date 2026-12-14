'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Copy,
  Check,
  ExternalLink,
  Share2,
  Download,
  Film,
  Sparkles,
  CheckCircle2,
  Maximize2,
  X,
  FileText,
  DollarSign,
  Sliders,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const FAL_MODEL_URL = 'https://fal.ai/models/alibaba/happy-wan/prime/reference-to-video';
const FAL_API_URL = 'https://fal.ai/models/alibaba/happy-wan/prime/reference-to-video/api';
const XE_CURRENCY_URL = 'https://www.xe.com/currencyconverter/convert/?Amount=3.15&From=USD&To=INR';

const SHORT_TEMPLATE_PROMPT = `Use Image 1 for the main character’s identity and age progression.
Use Image 2 for the storyboard, lighting and scene sequence.

Create a 45-second cinematic animated tribute.
Keep the same recognizable face across the different ages.
Turn the reference panels into full animated scenes, not a collage.

Describe the timed action, camera movement and transition for each shot.
Use instrumental music and environmental effects.
No dialogue, voice-over, narration or lip-sync.

Output: 720p, landscape 16:9, 45 seconds.`;

const SETUP_SPECS = [
  { item: 'Platform', value: 'fal.ai' },
  { item: 'Model', value: 'HappyWan Prime — Reference to Video' },
  { item: 'Model ID', value: 'alibaba/happy-wan/prime/reference-to-video', code: true },
  { item: 'Visual references', value: 'One character sheet and one storyboard' },
  { item: 'Duration', value: '45 seconds' },
  { item: 'Resolution', value: '720p' },
  { item: 'Aspect ratio', value: '16:9, landscape' },
  { item: 'Audio', value: 'On; prompt requests music and environmental effects' },
  { item: 'Voice', value: 'No dialogue, voice-over, narration or lip-sync' },
  { item: 'Reported run cost', value: 'US$3.15, approximately ₹291' },
];

const PLANNED_SEQUENCE = [
  { time: '00:00–00:04', beat: 'The conductor and the bus ticket' },
  { time: '00:04–00:08', beat: 'The ticket leads into the dream of a new life' },
  { time: '00:08–00:12', beat: 'Training, rehearsals and persistence' },
  { time: '00:12–00:16', beat: 'The theatre performance and cinema breakthrough' },
  { time: '00:16–00:21', beat: 'The rise of the star' },
  { time: '00:21–00:27', beat: 'The mass-hero eras' },
  { time: '00:27–00:33', beat: 'The superstar phenomenon and celebrating fans' },
  { time: '00:33–00:38', beat: 'The mature, commanding screen icon' },
  { time: '00:38–00:42', beat: 'The ticket returns; a moment of gratitude' },
  { time: '00:42–00:45', beat: 'A final namaste and closing celebration' },
];

const REVIEW_CHECKLIST = [
  { key: 'identity', title: 'Identity', desc: 'Does the face remain recognizable across all age transformations?' },
  { key: 'story', title: 'Story', desc: 'Do the important scenes and emotional beats come through clearly?' },
  { key: 'motion', title: 'Motion', desc: 'Do hands, walking cycles, camera moves, and transitions look convincing?' },
  { key: 'sound', title: 'Sound', desc: 'Does the instrumental score fit cleanly with zero unwanted dialogue or narration?' },
];

export default function InteractiveLastTicketGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [fullPromptText, setFullPromptText] = useState<string>('');
  const [showFullPrompt, setShowFullPrompt] = useState(false);
  const [checkedReview, setCheckedReview] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch('/assets/last-ticket/downloads/full-video-prompt.txt')
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        if (txt) setFullPromptText(txt);
      })
      .catch(() => {});
  }, []);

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

  const toggleReview = (key: string) => {
    setCheckedReview((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ffcf32] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
      {/* Image Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl border border-neutral-700 bg-neutral-950 p-3 shadow-[4px_4px_0px_0px_#ffcf32]"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-xs text-white">
              <span>{lightbox.title}</span>
              <button
                onClick={() => setLightbox(null)}
                className="border border-neutral-700 bg-neutral-900 p-1 hover:border-[#ffcf32]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img src={lightbox.src} alt={lightbox.title} className="max-h-[80vh] w-auto object-contain mx-auto" />
          </div>
        </div>
      )}

      {/* Top Sticky Bar */}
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
        {/* Hero Card */}
        <div className="border border-neutral-900 bg-white p-6 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-bold uppercase text-neutral-950">
              AI FILMMAKING · FAL.AI
            </span>
            <span aria-hidden="true">·</span>
            <span>US$3.15 (~₹291) RUN</span>
            <span aria-hidden="true">·</span>
            <span>COMMENT WAN WORKFLOW</span>
          </div>

          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            45-Second AI Film With Two Reference Images
          </h1>
          <p className="mt-1 font-mono text-xs font-bold uppercase text-[#10B981]">
            One character sheet · One storyboard · One detailed prompt
          </p>

          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
            Stop paying monthly subscriptions just to experiment with AI video. This is the exact workflow behind{' '}
            <strong>
              <em>The Last Ticket — The Rise of Thalaivar</em>
            </strong>
            , my 45-second animated Rajinikanth fan tribute built with <strong>HappyWan Prime</strong> on{' '}
            <a href={FAL_MODEL_URL} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              fal.ai
            </a>{' '}
            at a reported video-generation run cost of <strong>US$3.15 (~₹291)</strong>.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">MODEL</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white truncate">HappyWan Prime R2V</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">REFERENCES</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white">1 Sheet + 1 Board</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">OUTPUT</div>
              <div className="text-xs font-bold text-neutral-900 dark:text-white">720p · 16:9 · 45s</div>
            </div>
            <div className="border border-neutral-200 bg-neutral-50 p-2.5 text-center font-mono dark:border-neutral-800 dark:bg-neutral-900/60">
              <div className="text-[10px] text-neutral-500">REPORTED COST</div>
              <div className="text-xs font-bold text-[#10B981]">US$3.15 (~₹291)</div>
            </div>
          </div>
        </div>

        {/* Finished Film Video Player */}
        <section className="mt-8 border border-neutral-900 bg-neutral-950 p-4 text-white shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#ffcf32]">
              <Film className="h-4 w-4" />
              <span>Watch the Finished 45-Second Film · The Last Ticket</span>
            </div>
            <a
              href="/assets/last-ticket/the-last-ticket.mp4"
              download="the-last-ticket.mp4"
              className="inline-flex items-center gap-1.5 border border-[#ffcf32] bg-[#ffcf32] px-2.5 py-1 font-mono text-[11px] font-bold text-black hover:bg-[#ffd84d]"
            >
              <Download className="h-3 w-3" />
              <span>DOWNLOAD MP4</span>
            </a>
          </div>

          <div className="aspect-video w-full overflow-hidden border border-neutral-800 bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/assets/last-ticket/film-poster.jpg"
              className="h-full w-full object-contain"
            >
              <source src="/assets/last-ticket/the-last-ticket.mp4" type="video/mp4" />
            </video>
          </div>

          <p className="mt-2.5 font-mono text-[11px] text-neutral-400">
            AI-generated creative fan tribute. The finished film above is the generated output; the shot table below shows
            the planned 10-beat sequence that guided the model.
          </p>
        </section>

        {/* Setup At A Glance */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <h2 className="border-b border-neutral-200 pb-3 font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:border-neutral-800 dark:text-white">
            The Setup at a Glance
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {SETUP_SPECS.map((row) => (
                  <tr key={row.item}>
                    <td className="w-44 bg-neutral-50 p-2.5 font-mono font-bold text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                      {row.item}
                    </td>
                    <td className="p-2.5 text-neutral-700 dark:text-neutral-300">
                      {row.code ? (
                        <code className="bg-neutral-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-neutral-800">
                          {row.value}
                        </code>
                      ) : (
                        row.value
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* STEP-BY-STEP WORKFLOW */}
        <div className="mt-10 space-y-6">
          {/* STEP 01 */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                01
              </span>
              <span>GIVE THE FILM A SIMPLE STORY</span>
            </div>
            <h3 className="mt-2 text-lg font-bold">One Visual Motif + One-Sentence Logline</h3>
            <p className="mt-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-sm">
              Start with a beginning, a struggle, a breakthrough, and an ending, linked by one visual detail. Here, that
              motif was a <strong>bus ticket</strong> connecting the conductor&apos;s early days with the superstar&apos;s
              final moment of gratitude.
            </p>
            <blockquote className="mt-3 border-l-4 border-[#ffcf32] bg-neutral-50 p-3 font-mono text-xs italic text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
              &ldquo;A young conductor follows his dream, becomes a cinema icon, and remembers where he started.&rdquo;
            </blockquote>
          </div>

          {/* STEP 02 & STEP 03 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Image 1: Character Sheet */}
            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                  <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                    02
                  </span>
                  <span>IMAGE 1 · CHARACTER SHEET</span>
                </div>
                <a
                  href="/assets/last-ticket/character-sheet.png"
                  download="character-sheet.png"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#ffcf32] hover:underline"
                >
                  <Download className="h-3 w-3" />
                  <span>PNG</span>
                </a>
              </div>
              <h3 className="mt-2 text-base font-bold">Tell the Model Who the Person Is</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Keep facial bone structure consistent while showing every age, hairstyle, moustache/beard, and era outfit.
              </p>
              <div
                onClick={() =>
                  setLightbox({
                    src: '/assets/last-ticket/character-sheet.png',
                    title: 'Image 1 — Character Reference Sheet',
                  })
                }
                className="group relative mt-3 aspect-video cursor-pointer overflow-hidden border border-neutral-900 bg-black"
              >
                <Image
                  src="/assets/last-ticket/character-sheet.png"
                  alt="Character sheet across ages and cinematic eras"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-white">
                  <Maximize2 className="h-3 w-3" />
                  <span>ZOOM</span>
                </div>
              </div>
            </div>

            {/* Image 2: Storyboard */}
            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                  <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                    03
                  </span>
                  <span>IMAGE 2 · STORYBOARD</span>
                </div>
                <a
                  href="/assets/last-ticket/storyboard.png"
                  download="storyboard.png"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#ffcf32] hover:underline"
                >
                  <Download className="h-3 w-3" />
                  <span>PNG</span>
                </a>
              </div>
              <h3 className="mt-2 text-base font-bold">Tell the Model How the Story Looks</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                9 visual panels showing locations, framing, lighting shifts, and emotional beats across the 10 timed shots.
              </p>
              <div
                onClick={() =>
                  setLightbox({
                    src: '/assets/last-ticket/storyboard.png',
                    title: 'Image 2 — Nine-Panel Visual Storyboard',
                  })
                }
                className="group relative mt-3 aspect-video cursor-pointer overflow-hidden border border-neutral-900 bg-black"
              >
                <Image
                  src="/assets/last-ticket/storyboard.png"
                  alt="Nine-panel storyboard for The Last Ticket"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-white">
                  <Maximize2 className="h-3 w-3" />
                  <span>ZOOM</span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 04 */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  04
                </span>
                <span>OPEN HAPPYUAN PRIME &amp; UPLOAD BOTH REFERENCES</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <a
                  href={FAL_MODEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#ffcf32] hover:underline font-bold"
                >
                  <span>Model Playground</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={FAL_API_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-500 hover:underline"
                >
                  <span>API Docs</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
              <div className="md:col-span-5 text-xs space-y-2 text-neutral-700 dark:text-neutral-300 sm:text-sm">
                <p>1. Sign in to <strong>fal.ai</strong> and open HappyWan Prime R2V.</p>
                <p>2. Upload the <strong>character sheet first</strong> (<code className="font-mono">@Image1</code>).</p>
                <p>3. Upload the <strong>storyboard second</strong> (<code className="font-mono">@Image2</code>).</p>
                <p>4. Paste your structured prompt assigning each reference its role.</p>
              </div>
              <div
                onClick={() =>
                  setLightbox({ src: '/assets/last-ticket/fal-input.png', title: 'fal.ai Prompt & Reference Inputs' })
                }
                className="md:col-span-7 relative aspect-video cursor-pointer overflow-hidden border border-neutral-900 bg-black"
              >
                <Image
                  src="/assets/last-ticket/fal-input.png"
                  alt="fal.ai input screenshot with two reference images"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* STEP 05 */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  05
                </span>
                <span>CONTROL EACH REFERENCE &amp; FULL REUSABLE PROMPT</span>
              </div>
              <a
                href="/assets/last-ticket/downloads/full-video-prompt.txt"
                download="full-video-prompt.txt"
                className="inline-flex items-center gap-1.5 border border-neutral-900 bg-[#ffcf32] px-2.5 py-1 font-mono text-[11px] font-bold text-black hover:bg-[#ffd84d]"
              >
                <Download className="h-3 w-3" />
                <span>DOWNLOAD FULL PROMPT (.TXT)</span>
              </a>
            </div>

            <div className="mt-3 border border-neutral-900 bg-neutral-950 p-3 font-mono text-xs text-neutral-100">
              <div className="mb-1.5 flex items-center justify-between border-b border-neutral-800 pb-1 text-[11px] text-neutral-400">
                <span>STARTER STRUCTURE TEMPLATE</span>
                <button
                  onClick={() => copyText('short-prompt', SHORT_TEMPLATE_PROMPT)}
                  className="flex items-center gap-1 text-[#ffcf32] hover:underline"
                >
                  {copiedKey === 'short-prompt' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedKey === 'short-prompt' ? 'COPIED' : 'COPY TEMPLATE'}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-[11px] leading-relaxed">{SHORT_TEMPLATE_PROMPT}</pre>
            </div>

            {/* Expandable Full 690-line Prompt */}
            <div className="mt-3 border border-neutral-300 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setShowFullPrompt((p) => !p)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-neutral-950 hover:underline dark:text-white"
                >
                  <FileText className="h-3.5 w-3.5 text-[#ffcf32]" />
                  <span>{showFullPrompt ? 'HIDE' : 'READ'} FULL 690-LINE REUSABLE PROMPT</span>
                  {showFullPrompt ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                {fullPromptText && (
                  <button
                    onClick={() => copyText('full-prompt', fullPromptText)}
                    className="inline-flex items-center gap-1 border border-neutral-900 bg-neutral-900 px-2.5 py-1 font-mono text-[11px] font-bold text-white hover:bg-neutral-800 dark:border-neutral-600"
                  >
                    {copiedKey === 'full-prompt' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedKey === 'full-prompt' ? 'COPIED FULL PROMPT!' : 'COPY FULL PROMPT'}</span>
                  </button>
                )}
              </div>
              {showFullPrompt && (
                <pre className="mt-3 max-h-96 overflow-auto border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200 leading-relaxed whitespace-pre-wrap">
                  {fullPromptText || 'Loading full-video-prompt.txt...'}
                </pre>
              )}
            </div>

            {/* Planned 10-beat sequence */}
            <div className="mt-4">
              <div className="mb-2 font-mono text-xs font-bold uppercase text-neutral-500">
                Planned 45-Second Shot Sequence (10 Timed Beats)
              </div>
              <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {PLANNED_SEQUENCE.map((row) => (
                      <tr key={row.time}>
                        <td className="w-32 bg-neutral-50 p-2 font-mono font-bold text-neutral-900 dark:bg-neutral-900 dark:text-[#ffcf32]">
                          {row.time}
                        </td>
                        <td className="p-2 text-neutral-700 dark:text-neutral-300">{row.beat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* STEP 06 & STEP 07 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Step 6: Settings */}
            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  06
                </span>
                <span>MATCH SETTINGS TO PROMPT</span>
              </div>
              <h3 className="mt-2 text-base font-bold">720p · 16:9 · 45 Seconds · Audio On</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Keep duration, resolution, and aspect ratio consistent between your prompt and the fal.ai UI. Check the
                cost estimate before clicking Run.
              </p>
              <div
                onClick={() =>
                  setLightbox({
                    src: '/assets/last-ticket/fal-settings.png',
                    title: 'fal.ai Output Settings (720p, 16:9, 45s, Audio On)',
                  })
                }
                className="relative mt-3 h-40 cursor-pointer overflow-hidden border border-neutral-900 bg-neutral-950"
              >
                <Image
                  src="/assets/last-ticket/fal-settings.png"
                  alt="fal.ai settings 720p 16:9 45 seconds audio on"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Step 7: Review Checklist */}
            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-5 w-5 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  07
                </span>
                <span>GENERATE, REVIEW &amp; DOWNLOAD</span>
              </div>
              <h3 className="mt-2 text-base font-bold">4-Point Pre-Download Check</h3>
              <div className="mt-3 divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
                {REVIEW_CHECKLIST.map((item) => (
                  <div
                    key={item.key}
                    onClick={() => toggleReview(item.key)}
                    className="flex cursor-pointer items-start gap-2.5 p-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
                  >
                    <input
                      type="checkbox"
                      checked={!!checkedReview[item.key]}
                      onChange={() => {}}
                      className="mt-0.5 h-4 w-4 rounded-none border-neutral-900 accent-[#ffcf32]"
                    />
                    <div className="text-xs">
                      <span className="font-mono font-bold text-neutral-950 dark:text-white">{item.title}: </span>
                      <span className="text-neutral-600 dark:text-neutral-400">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cost Breakdown + Carousel Walkthrough */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
          <div className="md:col-span-6 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
              <DollarSign className="h-4 w-4 text-[#10B981]" />
              <span>COST BREAKDOWN</span>
            </div>
            <h2 className="mt-2 text-lg font-bold">US$3.15 (~₹291) Per Generation Run</h2>
            <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              This is a recorded generation run from 14 December 2026 rather than a fixed quote. Image preparation, retries,
              taxes, and card conversion fees can add to your final total. Always verify fal.ai&apos;s live estimate for
              your resolution and duration.
            </p>
            <a
              href={XE_CURRENCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-bold text-[#ffcf32] hover:underline"
            >
              <span>Check live USD/INR on Xe</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="font-mono text-xs font-bold uppercase text-neutral-950 dark:text-white mb-2">
                Keep the Workflow &amp; Downloads
              </div>
              <div className="grid grid-cols-1 gap-2 font-mono text-xs">
                <a
                  href="/assets/last-ticket/downloads/full-video-prompt.txt"
                  download="full-video-prompt.txt"
                  className="flex items-center justify-between border border-neutral-900 bg-[#ffcf32] px-3 py-2 font-bold text-black hover:bg-[#ffd84d]"
                >
                  <span>Full Reusable Video Prompt (.txt)</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
                <a
                  href="/assets/last-ticket/downloads/instagram-carousel-ready.zip"
                  download="instagram-carousel-ready.zip"
                  className="flex items-center justify-between border border-neutral-300 bg-neutral-50 px-3 py-2 font-semibold hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <span>9-Slide Instagram Carousel Pack (.zip)</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
                <a
                  href={FAL_MODEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-neutral-300 bg-neutral-50 px-3 py-2 font-semibold hover:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <span>Open HappyWan Prime on fal.ai</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 border border-neutral-900 bg-neutral-950 p-4 text-white shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-[#ffcf32]">▶ 54-SECOND CAROUSEL WALKTHROUGH</span>
              <a
                href="/assets/last-ticket/carousel-walkthrough.mp4"
                download="carousel-walkthrough.mp4"
                className="text-neutral-300 hover:text-white underline"
              >
                Download
              </a>
            </div>
            <div className="aspect-[4/5] w-full overflow-hidden border border-neutral-800 bg-black">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/assets/last-ticket/carousel-cover.png"
                className="h-full w-full object-contain"
              >
                <source src="/assets/last-ticket/carousel-walkthrough.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-neutral-900 bg-[#ffcf32] p-4 font-mono text-neutral-950 shadow-[4px_4px_0px_0px_#000]">
          <div>
            <div className="text-xs font-black uppercase">Comment WAN on Instagram · @learn.with.nirmal</div>
            <div className="text-[11px] text-neutral-800">
              Save this workflow for your next AI short film using HappyWan Prime on fal.ai.
            </div>
          </div>
          <button
            onClick={copyShareLink}
            className="border border-neutral-950 bg-black px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_0px_#fff] hover:bg-neutral-800"
          >
            {copiedShare ? 'LINK COPIED!' : 'SHARE WORKFLOW'}
          </button>
        </div>
      </main>
    </div>
  );
}
