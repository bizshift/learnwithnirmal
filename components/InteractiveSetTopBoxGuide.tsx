'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Copy,
  Check,
  ExternalLink,
  Share2,
  Download,
  Tv,
  Wifi,
  Shield,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Cpu,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';

const STB_REPOS = [
  {
    title: 'Jio AirFiber: Hardware Teardown',
    device: 'IPSTB JMSC200A2_J',
    description:
      'Hardware research reference covering internal photographs, board components, and teardown documentation. Start here to understand the box hardware.',
    url: 'https://github.com/nav9v/jio-airfiber-stb-teardown',
    cta: 'View Hardware Teardown',
  },
  {
    title: 'Airtel Xstream: ADB Project',
    device: 'Skyworth HY0001 · ARRIS / CommScope VIP7220SIAI',
    description:
      'Community project documenting ADB access and device configuration for selected Airtel Xstream boxes and firmware builds. Check compatibility details for your exact unit.',
    url: 'https://github.com/mrsmith404/Airtel-Xstream-ADB-Unlock',
    cta: 'View Airtel Xstream Repo',
  },
  {
    title: 'Jio STB: App Sideloading Reference',
    device: 'Supported Jio STBs (Windows ADB)',
    description:
      'Windows-focused community reference for ADB setup and app sideloading on supported Jio set-top boxes, including firmware notes and troubleshooting.',
    url: 'https://github.com/ilikechocopies/sideload-jiostb',
    cta: 'View Sideloading Repo',
  },
];

const BLOCKLIST_CMD = `curl -L -o blocklist_raw.txt https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts
python -c "doms=set(); [doms.add(l.split()[1].lower().strip('.')) for l in open('blocklist_raw.txt', encoding='utf-8', errors='ignore') if len(l.split())>=2 and l.split()[0] in ('0.0.0.0','127.0.0.1') and '.' in l.split()[1] and not l.split()[1].startswith('0.0.0.')]; open('blocklist.txt','w').write('\\n'.join(sorted(doms))); print(len(doms),'domains')"`;

const TROUBLESHOOTING_ROWS = [
  {
    symptom: 'Box shows "No Internet", log empty',
    cause: 'STB is not sending traffic to the proxy.',
    fix: 'Verify proxy hostname/port, click Save, then power-cycle the STB (unplug 10s). Proxy changes only apply after reboot.',
  },
  {
    symptom: 'Worked, then broke after router reboot',
    cause: 'ONT reassigned DHCP leases so your PC LAN IP changed.',
    fix: 'Assign a static IP to your PC (§4.1); the STB manual proxy field cannot follow DHCP changes.',
  },
  {
    symptom: 'TimeoutError or streams drop mid-play',
    cause: 'Old proxy closed idle HTTP/2 or DoT tunnels after 20s/60s.',
    fix: 'Use the proxy.py build below: after CONNECT succeeds, both sockets clear timeouts (`settimeout(None)`) and join cleanly.',
  },
  {
    symptom: 'Box cannot reach the PC at all',
    cause: 'Windows Firewall is blocking incoming connections to Python.',
    fix: 'Confirm `Get-NetFirewallRule -Direction Inbound` allows `python.exe` on Private/Public networks.',
  },
  {
    symptom: 'curl returns 502 for a normal working site',
    cause: 'Domain matched an entry inside `blocklist.txt`.',
    fix: 'Remove the domain from `blocklist.txt` or add its root domain to `ALLOW` in `proxy.py`, then restart.',
  },
];

function CodeSnippet({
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

export default function InteractiveSetTopBoxGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  // Live LAN IP Customizer
  const [pcIp, setPcIp] = useState('192.168.1.60');
  const [gatewayIp, setGatewayIp] = useState('192.168.1.1');
  const [proxyPort, setProxyPort] = useState('8080');
  const [ifaceName, setIfaceName] = useState('Wi-Fi');
  const [stbIp, setStbIp] = useState('192.168.1.11');

  // proxy.py full code drawer
  const [proxyCode, setProxyCode] = useState('');
  const [showFullProxy, setShowFullProxy] = useState(false);

  // Interactive final check table
  const [checkedVerifications, setCheckedVerifications] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetch('/assets/set-top-box/proxy.py')
      .then((r) => (r.ok ? r.text() : ''))
      .then((txt) => {
        if (txt) setProxyCode(txt);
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

  const toggleCheck = (idx: number) => {
    setCheckedVerifications((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const staticIpCmd = `Start-Process -Verb RunAs -Wait netsh -ArgumentList \`
  "interface","ipv4","set","address","name=${ifaceName}","static","${pcIp}","255.255.255.0","${gatewayIp}"`;

  const curlTestsCmd = `curl -x http://${pcIp}:${proxyPort} -o /dev/null -w "%{http_code}\\n" http://api.jio.com/ftth/v1/network/check   # -> 200
curl -x http://${pcIp}:${proxyPort} -o /dev/null -w "%{http_code}\\n" https://www.google.com/                      # -> 200
curl -x http://${pcIp}:${proxyPort} -o /dev/null -w "%{http_code}\\n" http://googleads.g.doubleclick.net/pagead/id   # -> 204 (blocked)`;

  const vbsStartupCode = `Set sh = CreateObject("WScript.Shell")
cmd = "cmd.exe /c """"C:\\Path\\To\\python.exe"" ""C:\\path\\to\\proxy.py"" --bind 0.0.0.0 --port ${proxyPort} >> ""C:\\path\\to\\proxy.log"" 2>&1"""
sh.Run cmd, 0, False`;

  const workingChecks = [
    { check: `ping ${stbIp} (STB)`, expect: '0% loss, ~1 ms' },
    { check: `netstat -ano | findstr ":${proxyPort}"`, expect: `0.0.0.0:${proxyPort} LISTENING (python.exe)` },
    { check: `curl -x http://${pcIp}:${proxyPort} http://api.jio.com/ftth/v1/network/check`, expect: '200 + {"Network":"UzLgd...","success":true}' },
    { check: `curl -x http://${pcIp}:${proxyPort} https://www.google.com/`, expect: '200 OK' },
    { check: `curl -x http://${pcIp}:${proxyPort} http://googleads.g.doubleclick.net/pagead/id`, expect: '204 (ad blocked)' },
    { check: 'proxy.log while TV boots', expect: `[proxy] ${stbIp} /generate_204 -> 204` },
    { check: 'TV: Settings -> Network -> Ethernet', expect: `Connected · Manual Proxy ${pcIp} : ${proxyPort}` },
    { check: 'TV: YouTube & OTT apps', expect: 'Plays cleanly without "No Internet" banner' },
  ];

  const verifiedCount = Object.values(checkedVerifications).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ffcf32] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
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
        {/* Hero */}
        <div className="border border-neutral-900 bg-white p-6 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-bold uppercase text-neutral-950">
              SET-TOP BOX LAB · NO ROOT
            </span>
            <span aria-hidden="true">·</span>
            <span>JIO STB JMSD200A</span>
            <span aria-hidden="true">·</span>
            <span>COMMENT SET RESOURCES</span>
          </div>

          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Fix Jio STB &ldquo;No Internet&rdquo; on Airtel + Ad-Block Every App
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
            Run a tiny local Python HTTP proxy on your LAN to answer Jio&apos;s netcheck API and filter ad domains for
            every app on your Jio Set-Top Box (<code className="font-mono font-bold">JMSD200A</code>, Android 11) over a
            non-Jio ISP like Airtel Xstream Fiber — <strong>no rooted firmware, no ADB, and no app install</strong>.
            Includes the hardware &amp; sideloading GitHub references from the reel.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href="/assets/set-top-box/proxy.py"
              download="proxy.py"
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-[#ffcf32] px-3 py-2 font-mono text-xs font-bold text-black shadow-[2px_2px_0px_0px_#000] hover:bg-[#ffd84d]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD PROXY.PY (STDLIB ONLY)</span>
            </a>
            <a
              href="#stb-repos"
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-neutral-900 px-3 py-2 font-mono text-xs font-bold text-white shadow-[2px_2px_0px_0px_#000] hover:bg-neutral-800 dark:border-neutral-600"
            >
              <span>JUMP TO STB GITHUB REPOS ↓</span>
            </a>
          </div>
        </div>

        {/* SECTION 1: OLD SET-TOP BOX RESOURCES (COMMENT SET) */}
        <section id="stb-repos" className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#ffcf32]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                Set-Top Box Setup: Community Repositories &amp; References
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500">Comment SET Resources</span>
          </div>

          <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
            Looking for the projects referenced in the set-top box reel? Check your exact hardware model and firmware
            against each repository&apos;s current README before proceeding.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {STB_REPOS.map((repo) => (
              <div
                key={repo.title}
                className="flex flex-col justify-between border border-neutral-900 bg-neutral-50 p-4 shadow-[2px_2px_0px_0px_#000] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[2px_2px_0px_0px_#fff]"
              >
                <div>
                  <span className="inline-block border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                    {repo.device}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-neutral-950 dark:text-white">{repo.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {repo.description}
                  </p>
                </div>

                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-1.5 border border-neutral-900 bg-[#ffcf32] py-1.5 font-mono text-xs font-bold text-black hover:bg-[#ffd84d]"
                >
                  <span>{repo.cta}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: THE PROBLEM & ARCHITECTURE */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <Tv className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
              1 · Why &ldquo;No Internet&rdquo; Happens &amp; How the Local Proxy Fixes It
            </h2>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-sm">
            Jio&apos;s firmware (<code className="font-mono">JioControlCentre</code>) checks connectivity by calling Jio&apos;s
            internal netcheck URL. On an Airtel or non-Jio IP, that URL returns <strong>HTTP 403</strong>, so YouTube
            and OTT apps refuse to play even though normal internet works:
          </p>

          <div className="mt-3 border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200 overflow-x-auto">
            <div className="text-rose-400">
              GET http://api.jio.com/ftth/v1/network/check → HTTP 403 (&quot;Access Forbidden&quot;)
            </div>
            <div className="mt-1 text-[#10B981]">
              Expected 200 JSON → &#123;&quot;Network&quot;: &quot;UzLgdFHvJkBfRQiHnNQit+55dub3o1PbxIhuNZ7oJc8=&quot;&#125;
            </div>
          </div>

          <pre className="mt-3 overflow-x-auto border border-neutral-300 bg-neutral-50 p-3 font-mono text-[10.5px] leading-snug text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
{`Jio STB (Android 11, JMSD200A)       Windows PC (${pcIp})
Settings -> Ethernet -> Proxy  ───►  proxy.py :${proxyPort}
                                     ├─ api.jio.com/ftth/v1/network/check -> 200 (token)
                                     ├─ */generate_204                    -> 204
                                     ├─ blocked ad domain (CONNECT)       -> 502 refused
                                     ├─ blocked ad domain (HTTP)          -> 204 blank
                                     └─ everything else -> forwarded / TLS tunnelled`}
          </pre>
        </section>

        {/* SECTION 3: LIVE LAN SETTINGS CUSTOMIZER + STEPS */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <Wifi className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
              2 · Customize Your LAN IPs (Updates All Commands Below)
            </h2>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5 font-mono text-xs">
            {[
              { label: 'PC Static IP', val: pcIp, set: setPcIp },
              { label: 'Router Gateway', val: gatewayIp, set: setGatewayIp },
              { label: 'Proxy Port', val: proxyPort, set: setProxyPort },
              { label: 'Interface Name', val: ifaceName, set: setIfaceName },
              { label: 'STB IP (Optional)', val: stbIp, set: setStbIp },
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
        </section>

        {/* STEP BY STEP */}
        <div className="mt-8 space-y-6">
          {/* Step 4.1 */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="font-mono text-xs font-bold text-neutral-500">STEP 01 · STATIC LAN IP FOR YOUR PC</div>
            <h3 className="mt-1 text-lg font-bold">Lock PC IP to {pcIp} (So Router Reboots Don&apos;t Break It)</h3>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Because the STB manual proxy field only takes a static IP, run this elevated PowerShell command (to revert
              later: <code className="font-mono">netsh interface ipv4 set address name=&quot;{ifaceName}&quot; source=dhcp</code>):
            </p>
            <CodeSnippet id="static-ip" label="POWERSHELL (SET STATIC IP)" code={staticIpCmd} copiedKey={copiedKey} onCopy={copyText} />
          </div>

          {/* Step 4.2 & 4.3 */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="font-mono text-xs font-bold text-neutral-500">STEP 02 · RUN PROXY.PY &amp; AUTO-START ON LOGON</div>
            <h3 className="mt-1 text-lg font-bold">Start the Zero-Dependency Proxy &amp; Test Locally</h3>
            <CodeSnippet
              id="run-proxy"
              label="START PROXY (STDLIB ONLY — NO PIP INSTALL)"
              code={`python proxy.py --bind 0.0.0.0 --port ${proxyPort}`}
              copiedKey={copiedKey}
              onCopy={copyText}
            />
            <CodeSnippet id="curl-tests" label="VERIFY ALL 3 ROUTES LOCALLY" code={curlTestsCmd} copiedKey={copiedKey} onCopy={copyText} />
            <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
              To start silently at Windows login without a console window, save as{' '}
              <code className="font-mono">JioNetcheckProxy.vbs</code> inside{' '}
              <code className="font-mono">%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\</code>:
            </p>
            <CodeSnippet id="vbs-startup" label="START_PROXY.VBS (SILENT AUTO-START)" code={vbsStartupCode} copiedKey={copiedKey} onCopy={copyText} />
          </div>

          {/* Step 4.4 & 4.5 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="font-mono text-xs font-bold text-neutral-500">STEP 03 · POINT TV AT PROXY</div>
              <h3 className="mt-1 text-base font-bold">Settings → Network → Ethernet → Proxy → Manual</h3>
              <div className="mt-3 border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    <tr>
                      <td className="bg-neutral-50 p-2 font-mono font-bold dark:bg-neutral-900">Proxy hostname</td>
                      <td className="p-2 font-mono">{pcIp} (no http:// or port)</td>
                    </tr>
                    <tr>
                      <td className="bg-neutral-50 p-2 font-mono font-bold dark:bg-neutral-900">Proxy port</td>
                      <td className="p-2 font-mono">{proxyPort}</td>
                    </tr>
                    <tr>
                      <td className="bg-neutral-50 p-2 font-mono font-bold dark:bg-neutral-900">Bypass proxy for</td>
                      <td className="p-2 font-mono text-neutral-500">Leave empty</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-amber-800 dark:text-amber-300 font-semibold">
                Save, then unplug/power-cycle the STB for 10 seconds so it re-runs its connectivity check!
              </p>
            </div>

            <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="font-mono text-xs font-bold text-neutral-500">STEP 04 · OPTIONAL AD-BLOCKING</div>
              <h3 className="mt-1 text-base font-bold">Drop StevenBlack Hosts Beside proxy.py</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Drops banner/tracker ad domains across JioHotstar, Prime Video, Disney+, and Jio apps (note: YouTube
                in-stream ads share `googlevideo.com` — use SmartTube for those).
              </p>
              <CodeSnippet id="blocklist" label="BUILD BLOCKLIST.TXT" code={BLOCKLIST_CMD} copiedKey={copiedKey} onCopy={copyText} />
            </div>
          </div>

          {/* Full proxy.py Source Drawer */}
          <div className="border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => setShowFullProxy((p) => !p)}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-neutral-950 hover:underline dark:text-white"
              >
                <Terminal className="h-4 w-4 text-[#ffcf32]" />
                <span>{showFullProxy ? 'HIDE' : 'VIEW'} FULL PROXY.PY SOURCE CODE</span>
                {showFullProxy ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              <div className="flex items-center gap-2">
                {proxyCode && (
                  <button
                    onClick={() => copyText('full-proxy', proxyCode)}
                    className="inline-flex items-center gap-1 border border-neutral-900 bg-neutral-900 px-2.5 py-1 font-mono text-[11px] font-bold text-white"
                  >
                    {copiedKey === 'full-proxy' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedKey === 'full-proxy' ? 'COPIED!' : 'COPY CODE'}</span>
                  </button>
                )}
                <a
                  href="/assets/set-top-box/proxy.py"
                  download="proxy.py"
                  className="inline-flex items-center gap-1 border border-neutral-900 bg-[#ffcf32] px-2.5 py-1 font-mono text-[11px] font-bold text-black"
                >
                  <Download className="h-3 w-3" />
                  <span>DOWNLOAD</span>
                </a>
              </div>
            </div>

            {showFullProxy && (
              <pre className="mt-3 max-h-96 overflow-auto border border-neutral-900 bg-neutral-950 p-3 font-mono text-[11px] text-neutral-200 leading-relaxed whitespace-pre">
                {proxyCode || 'Loading proxy.py...'}
              </pre>
            )}
          </div>
        </div>

        {/* TROUBLESHOOTING */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <Wrench className="h-4 w-4 text-[#ffcf32]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">Troubleshooting Matrix</h2>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 font-mono dark:border-neutral-700 dark:bg-neutral-900">
                  <th className="p-2 font-bold">Symptom</th>
                  <th className="p-2 font-bold">Cause</th>
                  <th className="p-2 font-bold">Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {TROUBLESHOOTING_ROWS.map((r) => (
                  <tr key={r.symptom}>
                    <td className="p-2 font-mono font-bold text-neutral-900 dark:text-white">{r.symptom}</td>
                    <td className="p-2 text-neutral-600 dark:text-neutral-400">{r.cause}</td>
                    <td className="p-2 text-neutral-700 dark:text-neutral-300">{r.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* WORKING SETUP CHECKLIST */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                What a Working Setup Looks Like
              </h2>
            </div>
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-mono text-[11px] font-bold text-black">
              {verifiedCount}/{workingChecks.length} VERIFIED
            </span>
          </div>

          <div className="mt-3 divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {workingChecks.map((row, idx) => (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className="flex cursor-pointer items-center justify-between gap-3 p-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              >
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={!!checkedVerifications[idx]}
                    onChange={() => {}}
                    className="mt-0.5 h-4 w-4 rounded-none border-neutral-900 accent-[#ffcf32]"
                  />
                  <span
                    className={`font-mono text-xs font-bold ${
                      checkedVerifications[idx] ? 'line-through text-neutral-400' : 'text-neutral-900 dark:text-white'
                    }`}
                  >
                    {row.check}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-neutral-600 dark:text-neutral-400 text-right">
                  {row.expect}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-neutral-900 bg-[#ffcf32] p-4 font-mono text-neutral-950 shadow-[4px_4px_0px_0px_#000]">
          <div>
            <div className="text-xs font-black uppercase">Comment SET on Instagram · @learn.with.nirmal</div>
            <div className="text-[11px] text-neutral-800">
              Note: keep the proxy on an always-on device (mini PC or Raspberry Pi) if you want the STB online 24/7.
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
