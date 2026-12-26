'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Copy, Download, ExternalLink, KeyRound, Share2 } from 'lucide-react';

const REPO_URL = 'https://github.com/bizshift/collab-openhighs';
const COLAB_URL =
  'https://colab.research.google.com/github/bizshift/collab-openhighs/blob/main/LTX25_Vercel_Studio.ipynb';
const ZIP_URL = `${REPO_URL}/archive/refs/heads/main.zip`;

const FLOW = [
  { title: 'Open', text: 'The notebook opens in Google Colab' },
  { title: 'Pick a GPU', text: 'A100 or L4' },
  { title: 'Run all', text: 'It installs everything for you' },
  { title: 'Create', text: 'Your studio opens in the browser' },
];

const PROMPTS = [
  {
    id: 'dragon',
    title: 'Fantasy',
    text: 'An enormous stone dragon statue covered in moss slowly opens its glowing amber eyes inside a ruined cathedral, dust and small stones falling from its head, shafts of light through broken windows.',
  },
  {
    id: 'inventor',
    title: 'Painted 3D hero',
    text: 'Stylized painterly 3D animation, visible hand-painted brush strokes on skin and clothes, bold rim light, rich teal and amber palette, expressive face, dramatic shadows. An original young inventor hero with braided copper hair, a patched long coat and a large brass gauntlet stands in a foggy canal city of iron bridges. She clenches the gauntlet, blue electricity crawls over it and lights up her determined face. Slow orbit around her.',
  },
  {
    id: 'grandma',
    title: 'Comedy',
    text: 'Photorealistic comedy film shot on a sunny suburban street. A cheerful grandmother in a flowered dress and a bright pink helmet rides a skateboard past the camera holding a full tray of cupcakes, perfectly calm, while a small dog in sunglasses runs beside her. She gives a proud nod and not a single cupcake falls. Smooth tracking shot, bright daylight.',
  },
  {
    id: 'ring',
    title: 'Product ad (choose 1:1)',
    text: 'Luxury jewellery commercial. A polished gold ring with one large clear diamond stands on wet black stone while the camera slowly circles it. The diamond throws small sparkles of light, tiny water droplets shine on the stone, soft warm highlights glide along the smooth gold, deep black background.',
  },
];

const TASKS = [
  ['Make a longer film', 'Choose Film and add segments, up to about 100 seconds.'],
  ['Change the camera angle', 'In the length settings, set Between segments to Film edit.'],
  ['Turn a script into a film', 'Paste it with SCENE 1, SCENE 2 headings. Each scene becomes its own shot.'],
  ['Animate your own picture', 'Press the picture button next to the text box, then describe the movement.'],
  ['Continue a video', 'Open it, say what happens next, then press Extend.'],
  ['Dub a video', 'Open it, press Dub, then choose a language.'],
  ['Make a voice-over', 'Open the Voice tab and press Create speech.'],
  ['Chat or write code', 'Open the Chat tab. The model loads on your first message.'],
];

const TIMES = [
  ['5 seconds, 720p', '45 sec'],
  ['5 seconds, 1080p', '90 sec'],
  ['20 seconds, 720p', '3–4 min'],
  ['50 seconds, 720p', '11 min'],
];

const PROBLEMS = [
  ['It says “No GPU”', 'Choose an A100 or L4 in Runtime > Change runtime type, then choose Run all again.'],
  ['The studio link does not open', 'Use the newest link under the notebook’s Live status cell. Every run makes a new link.'],
  ['It asks for an access key', 'Open the full link from the notebook, or paste the key shown under the Launch cell.'],
  ['A video failed', 'Press Retry. Press Log to see the reason.'],
  ['The disk is full', 'Open the System tab and press Clear unfinished downloads.'],
  ['A chat model does not load', 'Use the default model, Qwen2.5-Coder-14B. Bigger ones may not fit on the GPU.'],
];

const BUTTON =
  'pixel-press inline-flex min-h-11 items-center justify-center gap-2 border-2 border-neutral-900 px-5 py-2.5 text-sm font-bold shadow-[3px_3px_0px_0px_#000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]';
const PRIMARY = `${BUTTON} bg-[#d5ff47] text-neutral-950 hover:bg-[#e2ff7d]`;
const SECONDARY = `${BUTTON} bg-white text-neutral-950 hover:bg-neutral-100`;
const MUTED = 'text-neutral-600 dark:text-neutral-400';
const LINK = 'font-semibold underline underline-offset-4 hover:text-[#0B4D34] dark:hover:text-emerald-300';

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-neutral-200 py-7 dark:border-neutral-800 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center bg-[#0B4D34] font-mono text-lg font-bold text-white sm:h-12 sm:w-12"
      >
        {n}
      </span>
      <div className="min-w-0">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
        <div className="mt-2 max-w-[62ch] space-y-3 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          {children}
        </div>
      </div>
    </li>
  );
}

function Path({ children }: { children: string }) {
  return (
    <strong className="border border-neutral-300 bg-neutral-100 px-1.5 py-0.5 text-[0.92em] font-semibold text-neutral-950 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white">
      {children}
    </strong>
  );
}

export default function InteractiveOpenHiggsfieldGuide() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
    } catch {
      setCopied(`${id}-failed`);
    }
    setTimeout(() => setCopied(null), 2200);
  };

  const label = (id: string, idle: string) =>
    copied === id ? 'Copied' : copied === `${id}-failed` ? 'Copy blocked' : idle;

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#d5ff47] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm dark:border-neutral-800 dark:bg-[#111111]/95">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/guides" className="flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">
            <span aria-hidden="true">←</span> All guides
          </Link>
          <button
            type="button"
            onClick={() => copy('share', window.location.href)}
            className="flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
          >
            {copied === 'share' ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            <span aria-live="polite">{label('share', 'Share')}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        {/* Intro */}
        <section className="pb-10 pt-10 sm:pt-14">
          <h1 className="max-w-[16ch] text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Run your own AI video studio
          </h1>
          <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
            OpenHiggsfield makes videos with sound, longer films, pictures and voice-overs. It runs on a Google Colab
            GPU, so you don&apos;t need a powerful PC or any coding.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={COLAB_URL} target="_blank" rel="noopener noreferrer" className={PRIMARY}>
              Open in Google Colab <ArrowRight className="h-4 w-4" />
            </a>
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
              View on GitHub <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <Image
            src="/assets/openhiggsfield/studio.jpg"
            alt="The OpenHiggsfield studio: a gallery of finished videos with the prompt box and Generate button below"
            width={1440}
            height={810}
            priority
            sizes="(max-width: 896px) 100vw, 850px"
            className="mt-10 h-auto w-full border-2 border-neutral-900 shadow-[5px_5px_0px_0px_#0B4D34] dark:border-neutral-700"
          />
        </section>

        {/* The whole setup at a glance */}
        <section aria-labelledby="flow" className="bg-[#0B4D34] p-5 text-white sm:p-8">
          <h2 id="flow" className="text-2xl font-bold tracking-tight">The whole setup</h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-4 sm:gap-0">
            {FLOW.map((f, i) => (
              <li key={f.title} className="relative flex gap-4 sm:block sm:pr-5">
                {i < FLOW.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[17px] top-9 h-[calc(100%-1rem)] w-0.5 bg-emerald-300/40 sm:left-9 sm:top-[17px] sm:h-0.5 sm:w-[calc(100%-2.25rem)]"
                  />
                )}
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center bg-[#d5ff47] font-mono font-bold text-neutral-950">
                  {i + 1}
                </span>
                <div className="sm:mt-4">
                  <div className="text-lg font-bold">{f.title}</div>
                  <p className="text-sm leading-relaxed text-emerald-100">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Before you start */}
        <section aria-labelledby="need" className="py-12">
          <h2 id="need" className="text-3xl font-black tracking-tight">Before you start</h2>
          <dl className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="font-bold">A Google account</dt>
              <dd className={`mt-1 leading-relaxed ${MUTED}`}>You sign in to Colab with it.</dd>
            </div>
            <div>
              <dt className="font-bold">An A100 or L4 GPU</dt>
              <dd className={`mt-1 leading-relaxed ${MUTED}`}>
                The software is free, but Google normally charges Colab compute units for these GPUs.{' '}
                <a href="https://colab.research.google.com/signup" target="_blank" rel="noopener noreferrer" className={LINK}>
                  See Colab prices
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-bold">Some patience, once</dt>
              <dd className={`mt-1 leading-relaxed ${MUTED}`}>
                Each new Colab session downloads tens of gigabytes. That goes to Colab, not to your PC.
              </dd>
            </div>
          </dl>
        </section>

        {/* Install */}
        <section aria-labelledby="install">
          <h2 id="install" className="mb-6 text-3xl font-black tracking-tight">Set it up</h2>
          <ol>
            <Step n={1} title="Open the notebook">
              <p>
                <a href={COLAB_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Open the notebook in Colab
                </a>{' '}
                and sign in with your Google account. A computer is easier than a phone for this part.
              </p>
            </Step>
            <Step n={2} title="Choose the GPU">
              <p>
                Choose <Path>Runtime &gt; Change runtime type</Path>, pick <Path>A100</Path> and save. If you don&apos;t
                have an A100, pick <Path>L4</Path>. It is slower, so keep clips shorter and smaller.
              </p>
            </Step>
            <Step n={3} title="Run everything">
              <p>
                Choose <Path>Runtime &gt; Run all</Path>. If Colab warns that the notebook is from GitHub, you can read
                the code first, then choose to run it. Keep the tab open while it works.
              </p>
            </Step>
            <Step n={4} title="Open your studio">
              <p>
                When the link appears under the Launch cell, press <Path>Open the studio</Path>.
              </p>
              <p className="flex gap-3 bg-amber-100 p-4 text-neutral-900">
                <KeyRound className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Keep this link private.</strong> It contains your access key, and anyone who has it can use
                  your GPU.
                </span>
              </p>
            </Step>
          </ol>
        </section>

        {/* First video */}
        <section aria-labelledby="first" className="border-t-2 border-neutral-900 pt-12 dark:border-neutral-200">
          <h2 id="first" className="text-3xl font-black tracking-tight">Make your first video</h2>
          <ol className="mt-5 max-w-[62ch] list-decimal space-y-2 pl-6 text-base leading-relaxed text-neutral-700 marker:font-bold dark:text-neutral-300">
            <li>In the <Path>Studio</Path> tab, choose <Path>Clip</Path>.</li>
            <li>Paste one of the prompts below, or describe your own shot.</li>
            <li>Set the length, shape and resolution under the text box.</li>
            <li>Press <Path>Generate</Path>. The video appears in the gallery when it is ready.</li>
            <li>Open the video and press <Path>Download</Path>.</li>
          </ol>
          <p className={`mt-5 max-w-[62ch] leading-relaxed ${MUTED}`}>
            For better results, use one action and one camera move per shot.
          </p>

          <h3 className="mt-10 text-xl font-bold tracking-tight">Prompts to copy</h3>
          <p className={`mt-1 ${MUTED}`}>Each video was made in the studio with the prompt below it.</p>
          <div className="mt-5 grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {PROMPTS.map((p) => (
              <article key={p.id} className="flex min-w-0 flex-col">
                <video
                  src={`/assets/openhiggsfield/${p.id}.mp4`}
                  poster={`/assets/openhiggsfield/${p.id}.jpg`}
                  controls
                  playsInline
                  loop
                  preload="none"
                  aria-label={`${p.title} example video`}
                  className="aspect-video w-full bg-black object-contain"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h4 className="font-bold">{p.title}</h4>
                  <button
                    type="button"
                    onClick={() => copy(p.id, p.text)}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-neutral-900 px-3 text-sm font-semibold hover:bg-[#d5ff47] hover:text-black dark:border-neutral-500"
                  >
                    {copied === p.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span aria-live="polite">{label(p.id, 'Copy prompt')}</span>
                  </button>
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${MUTED}`}>{p.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Times */}
        <section aria-labelledby="times" className="mt-14 bg-neutral-100 p-5 dark:bg-[#1a1a1a] sm:p-8">
          <h2 id="times" className="text-2xl font-bold tracking-tight">How long a video takes</h2>
          <dl className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {TIMES.map(([what, time]) => (
              <div key={what} className="flex flex-col-reverse justify-end">
                <dt className={`text-sm ${MUTED}`}>{what}</dt>
                <dd className="text-2xl font-black tracking-tight sm:text-3xl">{time}</dd>
              </div>
            ))}
          </dl>
          <p className={`mt-5 max-w-[66ch] text-sm leading-relaxed ${MUTED}`}>
            Approximate times on a 40 GB A100 with the model already loaded. Loading adds 2 to 5 minutes, and a new
            prompt can add 1 to 2 minutes. An L4 is slower.
          </p>
        </section>

        {/* More */}
        <section aria-labelledby="more" className="pt-14">
          <h2 id="more" className="text-3xl font-black tracking-tight">Do more with it</h2>
          <dl className="mt-5">
            {TASKS.map(([task, how]) => (
              <div key={task} className="grid gap-1 border-t border-neutral-200 py-4 dark:border-neutral-800 sm:grid-cols-[15rem_1fr] sm:gap-6">
                <dt className="font-bold">{task}</dt>
                <dd className={`leading-relaxed ${MUTED}`}>{how}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Finish */}
        <section aria-labelledby="finish" className="mt-10 bg-[#0B4D34] p-5 text-white sm:p-8">
          <h2 id="finish" className="text-2xl font-bold tracking-tight">When you finish</h2>
          <ol className="mt-4 max-w-[62ch] list-decimal space-y-2 pl-6 leading-relaxed text-emerald-50 marker:font-bold">
            <li><strong>Download the videos you want to keep.</strong> Colab deletes everything when the session ends.</li>
            <li>
              Choose <strong>Runtime &gt; Disconnect and delete runtime</strong>, so you stop using compute units.
            </li>
          </ol>
          <p className="mt-4 max-w-[62ch] leading-relaxed text-emerald-100">
            Next time, choose Run all again. You will get a new link.
          </p>
        </section>

        {/* Problems */}
        <section aria-labelledby="help" className="pt-14">
          <h2 id="help" className="text-3xl font-black tracking-tight">If something goes wrong</h2>
          <div className="mt-5 border-b border-neutral-200 dark:border-neutral-800">
            {PROBLEMS.map(([problem, fix]) => (
              <details key={problem} className="group border-t border-neutral-200 dark:border-neutral-800">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold hover:underline [&::-webkit-details-marker]:hidden">
                  {problem}
                  <span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">+</span>
                </summary>
                <p className={`max-w-[62ch] pb-5 leading-relaxed ${MUTED}`}>{fix}</p>
              </details>
            ))}
          </div>
          <p className={`mt-5 max-w-[62ch] leading-relaxed ${MUTED}`}>
            Still stuck? In the System tab, press Download logs, check the file for private details, then{' '}
            <a href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer" className={LINK}>
              report the problem on GitHub
            </a>
            .
          </p>
        </section>

        {/* Optional */}
        <section aria-labelledby="optional" className="pt-14">
          <h2 id="optional" className="text-3xl font-black tracking-tight">Optional extras</h2>
          <div className="mt-6 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-bold tracking-tight">Start it from your PC</h3>
              <p className={`mt-2 leading-relaxed ${MUTED}`}>The videos are still made on Colab. This opens it for you.</p>
              <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-neutral-700 marker:font-bold dark:text-neutral-300">
                <li>Download the ZIP and unpack it.</li>
                <li>
                  Windows: double-click <code className="font-mono text-sm">install.bat</code> once, then{' '}
                  <code className="font-mono text-sm">start.bat</code>.
                </li>
                <li>
                  Mac or Linux: run <code className="font-mono text-sm">sh install.sh</code> once, then{' '}
                  <code className="font-mono text-sm">sh start.sh</code>.
                </li>
                <li>Allow the local connection if Colab asks, then choose the GPU.</li>
              </ol>
              <a href={ZIP_URL} className={`${SECONDARY} mt-5`}>
                <Download className="h-4 w-4" /> Download the ZIP
              </a>
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">Connect an AI agent</h3>
              <p className={`mt-2 leading-relaxed ${MUTED}`}>Let Claude Code, Cursor or another app make videos for you.</p>
              <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-neutral-700 marker:font-bold dark:text-neutral-300">
                <li>Open the Agents tab in your studio.</li>
                <li>Copy the setup for your app. It contains your access key, so keep it private.</li>
                <li>Ask for what you want: “Make a 5-second video of a lighthouse in a storm.”</li>
              </ol>
            </div>
          </div>
        </section>

        <footer className={`mt-16 border-t border-neutral-200 pt-6 text-sm leading-relaxed dark:border-neutral-800 ${MUTED}`}>
          <p className="max-w-[70ch]">
            The code is open source under MIT. The AI models have their own licences, so{' '}
            <a href={`${REPO_URL}/blob/main/MODEL_LICENSES.md`} target="_blank" rel="noopener noreferrer" className={LINK}>
              read them before commercial use
            </a>
            . This project is not connected to Higgsfield.
          </p>
          <p className="mt-4 flex gap-5">
            <Link href="/" className={LINK}>Nirmal&apos;s links</Link>
            <Link href="/guides" className={LINK}>More free guides</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}
