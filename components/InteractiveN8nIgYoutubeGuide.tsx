'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Copy,
  Check,
  ExternalLink,
  Share2,
  Download,
  Server,
  KeyRound,
  AlertTriangle,
  Database,
  Workflow,
  CheckCircle2,
  Wrench,
  Clock,
  Sparkles,
  FolderOpen,
} from 'lucide-react';

type HostTab = 'vps' | 'coolify' | 'free-pc' | 'oracle';
type ApiTab = 'meta' | 'google' | 'gemini' | 'drive';
type WorkflowTab = 'wf1' | 'wf2' | 'wf3' | 'wf4';

const DOCKER_RUN_CMD = `docker volume create n8n_data
docker run -d --name n8n --restart unless-stopped \\
  -p 5678:5678 \\
  -e GENERIC_TIMEZONE="Asia/Kolkata" \\
  -e TZ="Asia/Kolkata" \\
  -v n8n_data:/home/node/.n8n \\
  docker.n8n.io/n8nio/n8n`;

const DOCKER_COMPOSE_YML = `services:
  n8n:
    image: docker.n8n.io/n8nio/n8n:latest
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - GENERIC_TIMEZONE=Asia/Kolkata
      - TZ=Asia/Kolkata
      - N8N_HOST=n8n.yourdomain.com
      - WEBHOOK_URL=https://n8n.yourdomain.com/
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:`;

const COOLIFY_INSTALL_CMD = `curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash`;

const DATA_TABLE_COLUMNS = [
  { col: 'ig_media_id', type: 'String', holds: "Instagram's unique ID for the Reel/video" },
  { col: 'posted_at', type: 'Datetime', holds: 'Exact date & time it was posted' },
  { col: 'caption', type: 'String', holds: 'Original Instagram caption text' },
  { col: 'permalink', type: 'String', holds: 'Link to the Instagram Reel' },
  { col: 'post_type', type: 'String', holds: 'REELS, or DRIVE for manually dropped files' },
  { col: 'drive_file_id', type: 'String', holds: 'Saved video file ID in Google Drive' },
  { col: 'drive_link', type: 'String', holds: 'Direct share link to the Drive file' },
  { col: 'youtube_status', type: 'String', holds: 'pending or scheduled' },
  { col: 'youtube_video_id', type: 'String', holds: 'YouTube upload ID (filled after upload)' },
  { col: 'youtube_publish_at', type: 'Datetime', holds: 'Scheduled go-live time (filled after upload)' },
];

const GO_LIVE_CHECKLIST = [
  'Google Cloud app status is "In production" (and YouTube, Drive, Gmail credentials were signed in AFTER publishing).',
  'All YOUR_... placeholders are replaced with your username, user ID, folder IDs, channel name, and alert email.',
  'The same Go-Live UTC date is entered in both Workflow 2 (Assign Publish Slots) and Workflow 4 (Check Queue).',
  'You ran Workflow 1 once via "Run Once: Save All Old Videos" so past Reels are archived in Drive.',
  'You tested 1 single pending video upload and confirmed it turned Public at its scheduled time in YouTube Studio.',
  'All 4 workflows are toggled ON / Published (saving alone does not run schedules).',
  'Workflows 1, 2, and 3 have Error Workflow set to "4 - Alerts" in Settings.',
  'You received at least 1 test alert email cleanly.',
];

const TROUBLESHOOTING_ROWS = [
  {
    problem: 'Scheduler shows "Success" but nothing uploads',
    cause: 'The queue is empty, or Saver is only Saved (not Published).',
    fix: 'Check instagram_videos for `pending` rows and make sure Workflow 1 is Published.',
  },
  {
    problem: '"Credential needs to be reconnected" every 7 days',
    cause: 'Google Cloud app is stuck in "Testing" mode.',
    fix: 'In Google Cloud -> Audience, click "Publish App" to switch to In production, then reconnect credentials in n8n.',
  },
  {
    problem: 'A Reel never appears in the table',
    cause: 'Instagram API omits `media_url` for copyrighted/library music.',
    fix: 'Export the original video without copyrighted music, name it with the Reel code (`ABC123.mp4`), and drop it in Drive Drop.',
  },
  {
    problem: 'Only recent videos were archived',
    cause: '15-minute schedule only checks the latest 50 posts.',
    fix: 'Click "Execute Workflow" starting from the "Run Once: Save All Old Videos" trigger node.',
  },
  {
    problem: 'Video stays Private past publish time',
    cause: 'New unverified Google Cloud YouTube API projects are locked to Private.',
    fix: 'Submit Google’s quick YouTube API audit form (linked in Step 3) so scheduled Shorts go Public.',
  },
  {
    problem: 'Account Found returns empty',
    cause: 'Wrong IG username or Meta System User lacks Page/IG asset permission.',
    fix: 'Check username spelling and verify both your FB Page and IG account are assigned to the Meta System User.',
  },
  {
    problem: 'Redirect URI mismatch during Google OAuth',
    cause: 'Cloud Console Authorized Redirect URI differs from n8n.',
    fix: 'Copy n8n’s exact OAuth Redirect URL from the credential popup and paste it into Google Cloud -> Credentials.',
  },
  {
    problem: 'Same video uploaded twice',
    cause: 'Upload succeeded, then "Mark as Scheduled" failed.',
    fix: 'Delete the duplicate in YouTube Studio and manually change that row’s `youtube_status` to `scheduled`.',
  },
];

function CopyCodeBlock({
  id,
  label,
  code,
  copiedKey,
  onCopy,
}: {
  id: string;
  label: string;
  code: string;
  copiedKey: string | null;
  onCopy: (k: string, t: string) => void;
}) {
  return (
    <div className="mt-3 border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-100">
      <div className="mb-1.5 flex items-center justify-between border-b border-neutral-800 pb-1 text-neutral-400">
        <span>{label}</span>
        <button
          onClick={() => onCopy(id, code)}
          className="flex items-center gap-1 text-[#ffcf32] hover:underline"
        >
          {copiedKey === id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          <span>{copiedKey === id ? 'COPIED' : 'COPY'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto leading-relaxed whitespace-pre-wrap">{code}</pre>
    </div>
  );
}

export default function InteractiveN8nIgYoutubeGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const [hostTab, setHostTab] = useState<HostTab>('vps');
  const [apiTab, setApiTab] = useState<ApiTab>('meta');
  const [workflowTab, setWorkflowTab] = useState<WorkflowTab>('wf1');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  // Live Customizer Placeholders
  const [igUsername, setIgUsername] = useState('YOUR_INSTAGRAM_USERNAME');
  const [igUserId, setIgUserId] = useState('YOUR_INSTAGRAM_USER_ID');
  const [archiveFolderId, setArchiveFolderId] = useState('YOUR_ARCHIVE_FOLDER_ID');
  const [dropFolderId, setDropFolderId] = useState('YOUR_DROP_FOLDER_ID');
  const [channelName, setChannelName] = useState('YOUR_CHANNEL_NAME');
  const [channelTopics, setChannelTopics] = useState('AI tools and marketing');
  const [goLiveDate, setGoLiveDate] = useState('2027-01-01T00:00:00Z');
  const [alertEmail, setAlertEmail] = useState('YOUR_ALERT_EMAIL');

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

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  // Dynamic expressions / code snippets wired to user's inputs
  const pickAccountExpr = `{{ ($json.data || []).map(p => p.instagram_business_account).filter(a => a && (a.username || '').toLowerCase().replace(/[^a-z0-9]/g, '') === '${igUsername}'.toLowerCase().replace(/[^a-z0-9]/g, '')).map(a => a.id)[0] || '' }}`;

  const assignSlotsCode = `// New Reels (posted after go-live) -> next free 6:00 PM IST.
// Old videos -> 12:30 PM and 8:30 PM IST, only slots in the next 26 hours (2 a day).
const IST = 330 * 60 * 1000;
const GO_LIVE = Date.parse('${goLiveDate}');
if (isNaN(GO_LIVE)) throw new Error('Set GO_LIVE in this node, for example 2027-01-01T00:00:00Z');
const MIN_LEAD = 20 * 60 * 1000;
const HORIZON = 26 * 3600 * 1000;
const NEW_SLOT = [18, 0];
const OLD_SLOTS = [[12, 30], [20, 30]];
const now = Date.now();

const pending = $('Get Pending Videos').all().map(i => i.json).filter(r => r.drive_file_id);
const taken = new Set($('Get Taken Slots').all().map(i => i.json.youtube_publish_at).filter(Boolean).map(d => new Date(d).toISOString()));

const istToday = new Date(now + IST);
const slotAt = (dayOffset, h, m) => Date.UTC(istToday.getUTCFullYear(), istToday.getUTCMonth(), istToday.getUTCDate() + dayOffset, h, m) - IST;

const fresh = pending.filter(r => new Date(r.posted_at).getTime() >= GO_LIVE);
const backlog = pending.filter(r => new Date(r.posted_at).getTime() < GO_LIVE);
const out = [];

let day = 0;
for (const r of fresh) {
  while (day < 90) {
    const t = slotAt(day, NEW_SLOT[0], NEW_SLOT[1]);
    const iso = new Date(t).toISOString();
    if (t > now + MIN_LEAD && !taken.has(iso)) { taken.add(iso); out.push({ ...r, publishAt: iso, source: 'instagram-new' }); break; }
    day++;
  }
}

const freeOld = [];
for (let d = 0; d <= 2; d++) {
  for (const [h, m] of OLD_SLOTS) {
    const t = slotAt(d, h, m);
    const iso = new Date(t).toISOString();
    if (t > now + MIN_LEAD && t <= now + HORIZON && !taken.has(iso)) freeOld.push(iso);
  }
}
freeOld.forEach((iso, i) => { if (backlog[i]) out.push({ ...backlog[i], publishAt: iso, source: 'backlog' }); });

return out.map(json => ({ json }));`;

  const geminiPrompt = `Turn this Instagram Reel caption into YouTube Shorts metadata for the channel "${channelName}" (${channelTopics}).

Instagram caption:
"""
{{ $json.caption || "(no caption)" }}
"""

Rules:
- title: max 90 characters, curiosity-driven, end with #Shorts. Keep the caption's language style (English, Tamil or Tanglish).
- description: 2-4 short lines summarising the video, then "Subscribe to ${channelName} for more.", then 3-6 hashtags including #Shorts.
- Replace Instagram-only calls to action ("comment X and I'll DM you", "link in bio", "save this") with YouTube equivalents ("comment below", "subscribe").
- tags: 8-15 comma-separated keywords without #, under 450 characters total.`;

  const matchFileCode = `// File name contains the Reel code (instagram.com/reel/CODE/) -> use that Reel's caption and date.
// Otherwise the file name is used as the caption. Names without 2 real words (IMG_1234, WhatsApp Video) are not queued.
const GENERIC = new Set(['whatsapp', 'video', 'videos', 'final', 'reel', 'reels', 'vid', 'img', 'mov', 'movie', 'export', 'untitled', 'copy', 'screen', 'recording', 'edit', 'edited', 'new', 'the', 'snapinsta', 'instagram']);
const posts = $input.all().flatMap(i => i.json.data || []);
const files = $('Skip Files Already Queued').all().map(i => i.json);
const seen = new Set();
const out = [];
for (const f of files) {
  const reel = posts.find(p => { const code = (p.permalink || '').split('/').filter(Boolean).pop(); return code && f.name.includes(code); });
  const title = f.name.replace(/[.][^.]+$/, '').replace(/[_-]+/g, ' ').trim();
  const words = title.split(' ').filter(w => /^[^0-9]{3,}$/.test(w) && !GENERIC.has(w.toLowerCase()));
  if (!reel && words.length < 2) continue;
  const key = reel ? reel.id : 'drive-' + f.id;
  if (seen.has(key)) continue;
  seen.add(key);
  out.push({ json: {
    ig_media_id: key,
    posted_at: new Date(reel ? reel.timestamp.replace('+0000', 'Z') : (f.modifiedTime || Date.now())).toISOString(),
    caption: reel ? (reel.caption || title) : title,
    permalink: reel ? reel.permalink : '',
    post_type: reel ? (reel.media_product_type || 'REELS') : 'DRIVE',
    drive_file_id: f.id,
    drive_link: 'https://drive.google.com/file/d/' + f.id + '/view'
  } });
}
return out;`;

  const failureAlertCode = `const e = $input.first().json;
const x = e.execution || e.trigger || {};
const err = x.error || {};
const name = (e.workflow || {}).name || 'Workflow';
const msg = err.message || 'Unknown error';
const s = $getWorkflowStaticData('global');
s.sent = s.sent || {};
const key = name + '|' + (x.lastNodeExecuted || '') + '|' + msg;
const now = Date.now();
for (const k of Object.keys(s.sent)) if (now - s.sent[k] > 7 * 86400000) delete s.sent[k];
if (s.sent[key] && now - s.sent[key] < 12 * 3600000) return [];
s.sent[key] = now;
const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const lines = ['<p><b>' + esc(name) + '</b> failed at step <b>' + esc(x.lastNodeExecuted || 'start') + '</b>.</p>', '<p>' + esc(msg) + '</p>'];
if (err.description) lines.push('<p>' + esc(err.description) + '</p>');
if (/reconnect|credential|token|expired|revoked/i.test(msg + ' ' + (err.description || ''))) lines.push('<p><b>Fix:</b> open n8n, go to Credentials, and reconnect the account named above. Uploads resume by themselves.</p>');
if (x.url) lines.push('<p><a href="' + x.url + '">Open the failed run</a></p>');
return [{ json: { subject: 'YouTube automation: ' + name + ' failed', html: lines.join('') } }];`;

  const checkQueueCode = `const LOW = 4;
const GO_LIVE = '${goLiveDate}';
if (isNaN(Date.parse(GO_LIVE))) throw new Error('Set GO_LIVE in this node, for example 2027-01-01T00:00:00Z');
const now = Date.now();
const rows = $('Get Video List').all().map(i => i.json).filter(r => r.ig_media_id);
const posts = $('Get All Reels').all().flatMap(i => i.json.data || []);
const files = $('List Drop Folder').all().map(i => i.json).filter(f => f.id);
const have = new Set(rows.map(r => r.ig_media_id));
const queuedFiles = new Set(rows.map(r => r.drive_file_id));
const code = p => (p.permalink || '').split('/').filter(Boolean).pop() || '';
const pending = rows.filter(r => r.youtube_status === 'pending').length;
const scheduled = rows.filter(r => r.youtube_status === 'scheduled' && new Date(r.youtube_publish_at).getTime() > now).length;
const left = pending + scheduled;
const blocked = posts.filter(p => p.media_type === 'VIDEO' && !p.media_url && !have.has(p.id));
const fresh = blocked.filter(p => p.timestamp >= GO_LIVE);
const old = blocked.filter(p => p.timestamp < GO_LIVE);
const stuck = files.filter(f => !queuedFiles.has(f.id) && !posts.some(p => have.has(p.id) && code(p) && f.name.includes(code(p))));
const low = left <= LOW;
if (!low && !fresh.length && !stuck.length) return [];
const sig = JSON.stringify([low, fresh.map(p => p.id), stuck.map(f => f.id)]);
const s = $getWorkflowStaticData('global');
if (s.queueSig === sig && now - (s.queueAt || 0) < 3 * 86400000 - 3600000) return [];
s.queueSig = sig; s.queueAt = now;
const esc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const row = p => '<li><a href="' + p.permalink + '">' + esc((p.caption || 'No caption').slice(0, 70)) + '</a> (' + p.timestamp.slice(0, 10) + ')<br>File name: <b>' + code(p) + '.mp4</b></li>';
const h = ['<p><b>' + left + '</b> videos left: ' + scheduled + ' scheduled on YouTube, ' + pending + ' waiting.</p>'];
if (low) h.push('<p><b>The queue is running low.</b> Add videos to the Drive folder below.</p>');
if (stuck.length) h.push('<p><b>Not queued yet. If still here tomorrow, rename with a Reel code or clear title:</b></p><ul>' + stuck.map(f => '<li>' + esc(f.name) + '</li>').join('') + '</ul>');
h.push('<p><a href="https://drive.google.com/drive/folders/${dropFolderId}">Open the drop folder</a>. Use versions without licensed music, and name each file as shown.</p>');
if (fresh.length) h.push('<p><b>New Reels Instagram would not share:</b></p><ul>' + fresh.map(row).join('') + '</ul>');
if (old.length) h.push('<p><b>Older Reels you can add:</b></p><ul>' + old.map(row).join('') + '</ul>');
const why = low ? 'YouTube queue is low (' + left + ' left)' : fresh.length ? fresh.length + ' new Reel(s) need the original file' : stuck.length + ' dropped file(s) not queued';
return [{ json: { subject: 'YouTube automation: ' + why, html: h.join('') } }];`;

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ffcf32] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
      {/* Sticky Header */}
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
        {/* Hero */}
        <div className="border border-neutral-900 bg-white p-6 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-bold uppercase text-neutral-950">
              BEGINNER AUTOMATION · N8N
            </span>
            <span aria-hidden="true">·</span>
            <span>INSTAGRAM TO YOUTUBE SHORTS</span>
            <span aria-hidden="true">·</span>
            <span>SELF-HOSTED GUIDE</span>
          </div>

          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Auto-Post Instagram Reels to YouTube Shorts (Zero Coding Needed)
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
            Post a Reel on Instagram once, and let <strong>n8n</strong> do the rest automatically: it backs up your
            video + caption to Google Drive, uses free <strong>Gemini AI</strong> to write a YouTube Shorts title,
            description &amp; tags, and schedules the video on YouTube (new Reels at <strong>6:00 PM IST</strong>, old
            backlog videos twice a day at <strong>12:30 PM &amp; 8:30 PM IST</strong>).
          </p>

          {/* Plain English Pipeline */}
          <div className="mt-4 border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] leading-relaxed text-[#ffcf32]">
            Instagram Reel ─► 1. Saver ─► Google Drive + Queue Table ─► 2. Gemini AI + YouTube Scheduler ─► Published on YouTube
          </div>

          {/* Template Downloads Strip */}
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="/assets/n8n-ig-youtube/1-instagram-saver-template.json"
              download="1-instagram-saver-template.json"
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-[#ffcf32] px-3 py-2 font-mono text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#ffd84d]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD WORKFLOW 1 JSON (SAVER)</span>
            </a>
            <a
              href="/assets/n8n-ig-youtube/2-youtube-scheduler-template.json"
              download="2-youtube-scheduler-template.json"
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-neutral-900 px-3 py-2 font-mono text-xs font-bold text-white shadow-[2px_2px_0px_0px_#000] hover:bg-neutral-800 dark:border-neutral-600"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD WORKFLOW 2 JSON (YOUTUBE)</span>
            </a>
          </div>
        </div>

        {/* STEP 1: EASY WAY TO INSTALL N8N & CHEAP SELF-HOSTING */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-[#ffcf32]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                Step 01 · Install n8n Simply (And Cheap 24/7 Self-Host Options)
              </h2>
            </div>
            <span className="font-mono text-xs font-bold text-[#10B981]">Skip €20/mo n8n Cloud</span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-sm">
            Official n8n Cloud starts around <strong>€20–€24/month (~₹1,900+)</strong> with execution caps. Because this
            automation checks Instagram every 15 minutes, you want n8n running 24/7 for as cheap as possible — or free on
            your PC while testing.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { id: 'vps', label: '1. Hostinger 1-Click (~₹350/mo) ⭐ Easiest' },
              { id: 'coolify', label: '2. Hetzner + Coolify (~₹400/mo)' },
              { id: 'oracle', label: '3. Oracle Cloud (₹0 Free Forever)' },
              { id: 'free-pc', label: '4. Free on Your PC (Docker)' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setHostTab(t.id as HostTab)}
                className={`border px-3 py-1.5 font-mono text-xs font-bold ${
                  hostTab === t.id
                    ? 'border-neutral-900 bg-[#ffcf32] text-black shadow-[2px_2px_0px_0px_#000]'
                    : 'border-neutral-300 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-3 border border-neutral-200 bg-neutral-50 p-4 text-xs leading-relaxed dark:border-neutral-800 dark:bg-neutral-900/70">
            {hostTab === 'vps' && (
              <div className="space-y-2">
                <div className="font-mono font-bold text-neutral-950 dark:text-white">
                  Easiest for Non-Tech Beginners: Hostinger KVM 1 / KVM 2 (~₹350–₹500/mo)
                </div>
                <ol className="list-decimal space-y-1 pl-4 text-neutral-700 dark:text-neutral-300">
                  <li>Pick a basic KVM VPS plan (2 GB RAM or more — n8n runs comfortably in 1–2 GB).</li>
                  <li>During OS setup, search and choose the built-in <strong>&ldquo;Ubuntu + n8n&rdquo;</strong> 1-click template.</li>
                  <li>Open the URL Hostinger gives you, create your owner login, and you&apos;re inside n8n with zero terminal commands.</li>
                </ol>
              </div>
            )}

            {hostTab === 'coolify' && (
              <div className="space-y-2">
                <div className="font-mono font-bold text-neutral-950 dark:text-white">
                  Best Value Developer Setup: Hetzner CX22 (~€4/mo) + Coolify (Free Panel)
                </div>
                <ol className="list-decimal space-y-1 pl-4 text-neutral-700 dark:text-neutral-300">
                  <li>Spin up a basic Ubuntu server on Hetzner (~₹380–₹450/mo) and point a subdomain like <code className="font-mono">n8n.yoursite.com</code> to its IP in Cloudflare.</li>
                  <li>SSH into the server and paste this one command to install Coolify (free self-hosted Heroku/Vercel UI):</li>
                </ol>
                <CopyCodeBlock id="coolify" label="INSTALL COOLIFY (1 COMMAND)" code={COOLIFY_INSTALL_CMD} copiedKey={copiedKey} onCopy={copyText} />
                <p className="text-neutral-600 dark:text-neutral-400">
                  3. Open Coolify in your browser → click <strong>+ New Resource → n8n</strong> → enter your domain → Deploy. Automatic HTTPS SSL is included!
                </p>
              </div>
            )}

            {hostTab === 'oracle' && (
              <div className="space-y-2">
                <div className="font-mono font-bold text-neutral-950 dark:text-white">
                  100% Free Forever Server: Oracle Cloud Always Free (ARM Ampere A1)
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  Oracle gives up to 4 ARM OCPUs + 24 GB RAM completely free forever (card needed for anti-spam verification, choose Pay-As-You-Go only after watching spending limits, or stick to Always Free shapes). Once booted with Ubuntu, run Docker Compose below + Cloudflare Tunnel (`cloudflared`) so you don&apos;t even need to open firewall ports!
                </p>
                <CopyCodeBlock id="compose" label="DOCKER-COMPOSE.YML (FOR ANY VPS)" code={DOCKER_COMPOSE_YML} copiedKey={copiedKey} onCopy={copyText} />
              </div>
            )}

            {hostTab === 'free-pc' && (
              <div className="space-y-2">
                <div className="font-mono font-bold text-neutral-950 dark:text-white">
                  Test Free on Windows / Mac Right Now (Docker Desktop)
                </div>
                <p className="text-neutral-700 dark:text-neutral-300">
                  Install <strong>Docker Desktop</strong> on Windows/Mac, open PowerShell/Terminal, and run this. Note: Google OAuth needs either `localhost` (works locally!) or an HTTPS domain, and your PC must stay powered on for schedules to fire.
                </p>
                <CopyCodeBlock id="dockerrun" label="RUN N8N LOCALLY WITH PERSISTENT DATA" code={DOCKER_RUN_CMD} copiedKey={copiedKey} onCopy={copyText} />
              </div>
            )}
          </div>
        </section>

        {/* STEP 2: WHERE TO GET EVERY API KEY & ID (PLAIN ENGLISH) */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-[#ffcf32]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                Step 02 · Where to Get Every API Key &amp; Folder ID (Plain Steps)
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500">One-Time Setup</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { id: 'meta', label: '1. Meta / Instagram Token' },
              { id: 'google', label: '2. Google App (YT + Drive + Gmail)' },
              { id: 'gemini', label: '3. Gemini AI Key (Free)' },
              { id: 'drive', label: '4. Drive Folder IDs' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setApiTab(t.id as ApiTab)}
                className={`border px-3 py-1.5 font-mono text-xs font-bold ${
                  apiTab === t.id
                    ? 'border-neutral-900 bg-[#ffcf32] text-black shadow-[2px_2px_0px_0px_#000]'
                    : 'border-neutral-300 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-3 border border-neutral-200 bg-neutral-50 p-4 text-xs leading-relaxed dark:border-neutral-800 dark:bg-neutral-900/70 sm:text-sm">
            {apiTab === 'meta' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <strong className="font-mono">Meta / Instagram Business Token (Never Expires)</strong>
                  <a
                    href="https://business.facebook.com/settings/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ffcf32] hover:underline"
                  >
                    <span>Meta Business Settings</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  First make sure your Instagram account is switched to <strong>Professional (Business or Creator)</strong> and connected to a Facebook Page you manage.
                </p>
                <ol className="list-decimal space-y-1.5 pl-4 text-xs">
                  <li>Go to <strong>developers.facebook.com</strong> → Create a small App (type: Business).</li>
                  <li>Go to <strong>business.facebook.com/settings/</strong> → <strong>Users → System Users</strong> → click <strong>Add</strong> (Admin role).</li>
                  <li>Click <strong>Assign Assets</strong> on that System User and give it full access to your <strong>App</strong>, your <strong>Facebook Page</strong>, and your <strong>Instagram Account</strong>.</li>
                  <li>Click <strong>Generate New Token</strong> → pick your App → choose expiry <strong>Never</strong> (if shown).</li>
                  <li>Check these 4 permissions: <code className="bg-neutral-200 px-1 font-mono dark:bg-neutral-800">instagram_basic</code>, <code className="bg-neutral-200 px-1 font-mono dark:bg-neutral-800">pages_show_list</code>, <code className="bg-neutral-200 px-1 font-mono dark:bg-neutral-800">pages_read_engagement</code>, <code className="bg-neutral-200 px-1 font-mono dark:bg-neutral-800">business_management</code>.</li>
                  <li>Copy the token → in n8n create a <strong>Facebook Graph API</strong> credential and paste the token.</li>
                </ol>
              </div>
            )}

            {apiTab === 'google' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <strong className="font-mono">1 Google Cloud App Covers YouTube + Drive + Gmail</strong>
                  <a
                    href="https://console.cloud.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ffcf32] hover:underline"
                  >
                    <span>Google Cloud Console</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <ol className="list-decimal space-y-1.5 pl-4 text-xs">
                  <li>Create a new project (e.g., <code className="font-mono">n8n-shorts-automation</code>).</li>
                  <li>Open <strong>APIs &amp; Services → Library</strong> and enable all three: <strong>YouTube Data API v3</strong>, <strong>Google Drive API</strong>, and <strong>Gmail API</strong>.</li>
                  <li>Open <strong>OAuth consent screen</strong> → pick <strong>External</strong> → fill app name &amp; your email.</li>
                  <li><strong>CRITICAL STEP:</strong> Go to <strong>Audience</strong> and click <strong>Publish App</strong> so status says <strong>In production</strong> (if left in &ldquo;Testing&rdquo;, Google disconnects n8n every 7 days!).</li>
                  <li>Go to <strong>Credentials → + Create Credentials → OAuth client ID → Web application</strong>.</li>
                  <li>In n8n, open a new Google credential and copy the <strong>OAuth Redirect URL</strong> → paste it into Google Cloud&apos;s <strong>Authorized redirect URIs</strong> → Save.</li>
                  <li>Copy the <strong>Client ID</strong> and <strong>Client Secret</strong> and connect 3 n8n credentials: <strong>YouTube OAuth2 API</strong>, <strong>Google Drive OAuth2 API</strong>, and <strong>Gmail OAuth2 API</strong> (click &ldquo;Advanced → Continue&rdquo; if Google warns it&apos;s unverified since it&apos;s your own private app).</li>
                </ol>
              </div>
            )}

            {apiTab === 'gemini' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <strong className="font-mono">Free Gemini AI Key (Writes Your Titles &amp; Tags)</strong>
                  <a
                    href="https://aistudio.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ffcf32] hover:underline"
                  >
                    <span>Google AI Studio</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <ol className="list-decimal space-y-1.5 pl-4 text-xs">
                  <li>Sign in to <strong>aistudio.google.com</strong> with your Google account.</li>
                  <li>Click <strong>Get API Key → Create API key</strong>.</li>
                  <li>In n8n, create a new credential of type <strong>Google Gemini (PaLM) Api</strong> and paste the key.</li>
                </ol>
              </div>
            )}

            {apiTab === 'drive' && (
              <div className="space-y-2">
                <strong className="font-mono">Create 2 Folders in Google Drive &amp; Copy Their IDs</strong>
                <ol className="list-decimal space-y-1.5 pl-4 text-xs">
                  <li>Create Folder 1: <strong>Instagram Archive</strong> (Workflow 1 automatically saves MP4 + caption `.txt` here).</li>
                  <li>Create Folder 2: <strong>YouTube Drop - original videos</strong> (where you drop blocked copyrighted-music Reels manually).</li>
                  <li>Open each folder in your browser and copy the random letters/numbers at the very end of the URL:</li>
                </ol>
                <div className="border border-neutral-900 bg-neutral-950 p-2.5 font-mono text-xs text-neutral-300">
                  https://drive.google.com/drive/folders/<span className="font-bold text-[#ffcf32]">1aBcD_THIS_PART_IS_YOUR_ID</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* STEP 3: 3 CRITICAL LIMITS */}
        <section className="mt-10 border border-neutral-900 bg-amber-50 p-5 shadow-[4px_4px_0px_0px_#000] dark:border-amber-700/60 dark:bg-amber-950/20">
          <div className="flex items-center gap-2 font-mono text-sm font-bold uppercase text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            <span>Step 03 · Know These 3 Rules Before Building</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs leading-relaxed">
            <div className="border border-amber-300 bg-white p-3 dark:border-amber-800/50 dark:bg-neutral-900">
              <strong className="block font-mono text-neutral-950 dark:text-white mb-1">1. Music-Blocked Reels</strong>
              Meta hides the video download link whenever a Reel uses licensed/library music (40/54 videos on our test account).{' '}
              <strong>Workflow 3 (Drive Drop)</strong> handles those automatically!
            </div>
            <div className="border border-amber-300 bg-white p-3 dark:border-amber-800/50 dark:bg-neutral-900">
              <strong className="block font-mono text-neutral-950 dark:text-white mb-1">2. 7-Day Disconnect Bug</strong>
              Google Testing mode kills n8n logins every 7 days. Set Google Cloud Consent Screen to{' '}
              <strong>In production</strong> BEFORE connecting n8n.
            </div>
            <div className="border border-amber-300 bg-white p-3 dark:border-amber-800/50 dark:bg-neutral-900">
              <strong className="block font-mono text-neutral-950 dark:text-white mb-1">3. Private API Uploads</strong>
              Unverified post-2020 YouTube API apps keep uploads Private. Test 1 video first; if stuck private, submit Google&apos;s{' '}
              <a href="https://support.google.com/youtube/contact/yt_api_form" target="_blank" rel="noopener noreferrer" className="underline font-bold">
                YouTube API Audit Form
              </a>.
            </div>
          </div>
        </section>

        {/* STEP 4: INTERACTIVE CUSTOMIZER & DATA TABLE */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <Database className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
              Step 04 · Fill Your Details + Create the Queue Table
            </h2>
          </div>

          <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
            Type your values below to automatically update every code block on this page so you can copy &amp; paste with zero edits:
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
            {[
              { label: 'Instagram Username (no @)', val: igUsername, set: setIgUsername },
              { label: 'Instagram User ID (from 1st run)', val: igUserId, set: setIgUserId },
              { label: 'Archive Folder ID', val: archiveFolderId, set: setArchiveFolderId },
              { label: 'Drop Folder ID', val: dropFolderId, set: setDropFolderId },
              { label: 'YouTube Channel Name', val: channelName, set: setChannelName },
              { label: 'Channel Topics', val: channelTopics, set: setChannelTopics },
              { label: 'Go-Live UTC Date', val: goLiveDate, set: setGoLiveDate },
              { label: 'Alert Email', val: alertEmail, set: setAlertEmail },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-[10px] font-bold uppercase text-neutral-500">{f.label}</label>
                <input
                  type="text"
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="mt-1 w-full border border-neutral-900 bg-neutral-50 px-2 py-1 text-xs dark:border-neutral-700 dark:bg-neutral-900"
                />
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-950 dark:text-white mb-2">
              In n8n → Data tables → Create Table named exactly <code className="bg-[#ffcf32] px-1 text-black">instagram_videos</code>
            </h3>
            <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-100 font-mono dark:border-neutral-800 dark:bg-neutral-900">
                    <th className="p-2">Column Name</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">What It Stores</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {DATA_TABLE_COLUMNS.map((c) => (
                    <tr key={c.col}>
                      <td className="p-2 font-mono font-bold text-neutral-900 dark:text-white">{c.col}</td>
                      <td className="p-2 font-mono text-emerald-700 dark:text-emerald-400">{c.type}</td>
                      <td className="p-2 text-neutral-600 dark:text-neutral-400">{c.holds}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* STEP 5: BUILD OR IMPORT THE 4 WORKFLOWS */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Workflow className="h-4 w-4 text-[#ffcf32]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                Step 05 · Set Up the 4 n8n Workflows
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500">Import JSON or Build Step-by-Step</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { id: 'wf1', label: '1 · Instagram Saver' },
              { id: 'wf2', label: '2 · YouTube Scheduler' },
              { id: 'wf3', label: '3 · Drive Drop' },
              { id: 'wf4', label: '4 · Daily Alerts' },
            ].map((w) => (
              <button
                key={w.id}
                onClick={() => setWorkflowTab(w.id as WorkflowTab)}
                className={`border px-3 py-1.5 font-mono text-xs font-bold ${
                  workflowTab === w.id
                    ? 'border-neutral-900 bg-[#ffcf32] text-black shadow-[2px_2px_0px_0px_#000]'
                    : 'border-neutral-300 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="mt-4 text-xs leading-relaxed">
            {workflowTab === 'wf1' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm">Workflow 1: Instagram Saver (Timezone: Asia/Kolkata)</strong>
                  <a
                    href="/assets/n8n-ig-youtube/1-instagram-saver-template.json"
                    download="1-instagram-saver-template.json"
                    className="inline-flex items-center gap-1 bg-neutral-900 px-2.5 py-1 font-mono text-[11px] font-bold text-white"
                  >
                    <Download className="h-3 w-3" />
                    <span>Import JSON</span>
                  </a>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Checks Instagram every 15 minutes (or all history up to ~2,000 posts via <strong>Run Once: Save All Old Videos</strong>), downloads new Reels + captions into Drive folder <code className="font-mono">{archiveFolderId}</code>, and logs them as <code className="font-mono">pending</code>.
                </p>
                <CopyCodeBlock id="pick-ig" label="NODE: Pick Instagram Account (igUserId expression)" code={pickAccountExpr} copiedKey={copiedKey} onCopy={copyText} />
                <div className="border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900">
                  <strong>First test:</strong> Click <em>Execute Workflow</em> from <strong>Run Once: Save All Old Videos</strong> → copy your <code className="font-mono">igUserId</code> output for Workflows 3 &amp; 4 → <strong>Publish</strong> the workflow!
                </div>
              </div>
            )}

            {workflowTab === 'wf2' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm">Workflow 2: YouTube Scheduler (Runs Every 30 Minutes)</strong>
                  <a
                    href="/assets/n8n-ig-youtube/2-youtube-scheduler-template.json"
                    download="2-youtube-scheduler-template.json"
                    className="inline-flex items-center gap-1 bg-neutral-900 px-2.5 py-1 font-mono text-[11px] font-bold text-white"
                  >
                    <Download className="h-3 w-3" />
                    <span>Import JSON</span>
                  </a>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Schedules Reels posted after <strong>{goLiveDate}</strong> to the next free <strong>6:00 PM IST</strong> slot, and older backlog videos 2/day at <strong>12:30 PM &amp; 8:30 PM IST</strong>. Uploads as <strong>Private</strong> with a future <code className="font-mono">publishAt</code> timestamp.
                </p>
                <CopyCodeBlock id="assign-slots" label="NODE: Assign Publish Slots (JavaScript)" code={assignSlotsCode} copiedKey={copiedKey} onCopy={copyText} />
                <CopyCodeBlock id="gemini-prompt" label="NODE: Write YouTube Title & Description (Gemini Prompt)" code={geminiPrompt} copiedKey={copiedKey} onCopy={copyText} />
              </div>
            )}

            {workflowTab === 'wf3' && (
              <div className="space-y-3">
                <strong className="text-sm block">Workflow 3: Drive Drop (Handles Music-Blocked Reels)</strong>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Checks your Drive folder <code className="font-mono">{dropFolderId}</code> every 15 minutes (<code className="font-mono">mimeType contains &apos;video/&apos;</code>), matches filenames containing Instagram Reel shortcodes against <code className="font-mono">https://graph.facebook.com/v23.0/{igUserId}/media</code> so they automatically get the exact caption &amp; date!
                </p>
                <CopyCodeBlock id="match-file" label="NODE: Match File to Reel (JavaScript)" code={matchFileCode} copiedKey={copiedKey} onCopy={copyText} />
              </div>
            )}

            {workflowTab === 'wf4' && (
              <div className="space-y-3">
                <strong className="text-sm block">Workflow 4: Daily 9 AM Queue Check &amp; Error Alerts (Publish First!)</strong>
                <p className="text-neutral-600 dark:text-neutral-400">
                  Publish this workflow first, then open Settings on Workflows 1, 2 &amp; 3 and set <strong>Error workflow → 4 - Alerts</strong>. Emails <strong>{alertEmail}</strong> on failures or daily at 9 AM IST if the queue hits &le;4 videos or a Reel is blocked by music.
                </p>
                <CopyCodeBlock id="fail-alert" label="NODE: Write Failure Alert (JavaScript)" code={failureAlertCode} copiedKey={copiedKey} onCopy={copyText} />
                <CopyCodeBlock id="check-queue" label="NODE: Check Queue (JavaScript)" code={checkQueueCode} copiedKey={copiedKey} onCopy={copyText} />
              </div>
            )}
          </div>
        </section>

        {/* STEP 6: GO LIVE CHECKLIST & DAILY USE */}
        <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
              <div className="flex items-center gap-2 font-mono text-xs font-bold">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                <span>GO-LIVE CHECKLIST</span>
              </div>
              <span className="bg-[#ffcf32] px-2 py-0.5 font-mono text-[11px] font-bold text-black">
                {checkedCount}/{GO_LIVE_CHECKLIST.length}
              </span>
            </div>

            <div className="mt-3 divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
              {GO_LIVE_CHECKLIST.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleCheck(idx)}
                  className="flex cursor-pointer items-start gap-2.5 p-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
                >
                  <input
                    type="checkbox"
                    checked={!!checkedItems[idx]}
                    onChange={() => {}}
                    className="mt-0.5 h-4 w-4 rounded-none border-neutral-900 accent-[#ffcf32]"
                  />
                  <span className={`text-xs ${checkedItems[idx] ? 'line-through text-neutral-400' : ''}`}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 font-mono text-xs font-bold dark:border-neutral-800">
              <Clock className="h-4 w-4 text-[#ffcf32]" />
              <span>DAILY ROUTINE AFTER SETUP</span>
            </div>
            <div className="mt-3 space-y-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
              <p>
                <strong>Normal Reels:</strong> Do nothing — just post on Instagram. Within 15–45 minutes it is archived to
                Drive, titled by Gemini, and scheduled on YouTube Studio.
              </p>
              <p>
                <strong>Music-Blocked Reels:</strong> The 9 AM email lists the exact filename to use:
              </p>
              <ol className="list-decimal space-y-1 pl-4">
                <li>Export the clean cut <strong>without</strong> the licensed Instagram track.</li>
                <li>Copy the code from <code className="font-mono">instagram.com/reel/<strong>ABC123xyz</strong>/</code>.</li>
                <li>Name the video <code className="font-mono font-bold">ABC123xyz.mp4</code> and drop it in your Drive Drop folder.</li>
                <li>Generic names like <code className="font-mono">IMG_1234.mp4</code> are safely ignored.</li>
              </ol>
            </div>
          </div>
        </section>

        {/* TROUBLESHOOTING TABLE */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <Wrench className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">Fix Common Problems</h2>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 font-mono dark:border-neutral-700 dark:bg-neutral-900">
                  <th className="p-2 font-bold">Problem</th>
                  <th className="p-2 font-bold">Likely Cause</th>
                  <th className="p-2 font-bold">Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {TROUBLESHOOTING_ROWS.map((r) => (
                  <tr key={r.problem}>
                    <td className="p-2 font-mono font-bold text-neutral-900 dark:text-white">{r.problem}</td>
                    <td className="p-2 text-neutral-600 dark:text-neutral-400">{r.cause}</td>
                    <td className="p-2 text-neutral-700 dark:text-neutral-300">{r.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-neutral-900 bg-[#ffcf32] p-4 font-mono text-neutral-950 shadow-[4px_4px_0px_0px_#000]">
          <div>
            <div className="text-xs font-black uppercase">Save This n8n Automation Playbook</div>
            <div className="text-[11px] text-neutral-800">
              Self-host for ~₹400/mo, connect Google + Meta once, and never re-upload Reels by hand.
            </div>
          </div>
          <button
            onClick={copyShareLink}
            className="border border-neutral-950 bg-black px-4 py-2 text-xs font-bold text-white shadow-[2px_2px_0px_0px_#fff] hover:bg-neutral-800"
          >
            {copiedShare ? 'LINK COPIED!' : 'SHARE THIS GUIDE'}
          </button>
        </div>
      </main>
    </div>
  );
}
