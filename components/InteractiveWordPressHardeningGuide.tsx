'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Copy,
  Check,
  Share2,
  Shield,
  ShieldAlert,
  Lock,
  Server,
  FileCode,
  CheckCircle2,
  AlertTriangle,
  Database,
  Activity,
  Terminal,
  RefreshCw,
  Layers,
  Flame,
} from 'lucide-react';

interface VectorRow {
  vector: string;
  how: string;
  phase: string;
  targetId: string;
}

const ATTACK_VECTORS: VectorRow[] = [
  {
    vector: 'Outdated core / plugin / theme',
    how: 'One-click exploit scripts run constantly against known CVEs',
    phase: '1, 8 (2)',
    targetId: 'phase-2',
  },
  {
    vector: 'Stolen / weak admin password',
    how: 'Breach lists, credential stuffing, no 2FA',
    phase: '3',
    targetId: 'phase-3',
  },
  {
    vector: 'Bespoke PHP in the same docroot',
    how: 'A hand-written panel with raw mysqli_query and no parameterisation',
    phase: 'Custom Code',
    targetId: 'custom-code',
  },
  {
    vector: 'Public login endpoint + no rate limit',
    how: 'Unlimited guessing, xmlrpc.php amplification',
    phase: '3, 4',
    targetId: 'phase-3',
  },
  {
    vector: 'PHP version drift',
    how: 'WP auto-updates past the host PHP -> fatal error, then half-fixed by hand',
    phase: '0',
    targetId: 'phase-0',
  },
  {
    vector: 'Uploaded PHP executing in uploads/',
    how: 'Malicious file dropped by a vulnerable plugin',
    phase: '1',
    targetId: 'phase-1',
  },
  {
    vector: 'Exposed backups / config',
    how: 'wp-config.php.bak, debug.log, old .zip left in docroot',
    phase: '1',
    targetId: 'phase-1',
  },
  {
    vector: 'No backups',
    how: 'Everything above becomes unrecoverable',
    phase: '7',
    targetId: 'phase-7',
  },
  {
    vector: 'No detection',
    how: 'Compromise runs for months unnoticed',
    phase: '8',
    targetId: 'phase-8',
  },
];

const SNIPPET_USER_INI = `display_errors = Off
log_errors = On`;

const SNIPPET_WP_CONFIG = `define('DISALLOW_FILE_EDIT', true);   // no code editing from wp-admin
define('DISALLOW_FILE_MODS', false);  // keep plugin installs unless strict
define('FORCE_SSL_ADMIN', true);
define('WP_DEBUG', false);
define('WP_DEBUG_LOG', true);
define('WP_DEBUG_DISPLAY', false);
define('WP_AUTO_UPDATE_CORE', 'minor');
define('FS_METHOD', 'direct');`;

const SNIPPET_UPLOADS_PHP = `<Directory "/home/ACCOUNT/public_html/wp-content/uploads">
  <FilesMatch "\\.(?i:php|phtml|php3|php4|php5|php7|phar)$">
    Require all denied
  </FilesMatch>
  php_flag engine off
</Directory>`;

const SNIPPET_DOTFILES_DENY = `<FilesMatch "^\\.(htaccess|htpasswd|env|git.*)$|\\.(bak|old|orig|save|swp|log|sql|zip|tar|gz|txt)$">
  Require all denied
</FilesMatch>`;

const SNIPPET_XMLRPC_DENY = `<Files "xmlrpc.php">
  Require all denied
</Files>`;

const SNIPPET_REST_USERS = `add_filter('rest_endpoints', function ($e) {
  if (!is_user_logged_in()) {
    unset($e['/wp/v2/users'], $e['/wp/v2/users/(?P<id>[\\d]+)']);
  }
  return $e;
});`;

const SNIPPET_HEADERS = `Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"`;

const SNIPPET_PREPARED_SQL = `$st = $mysqli->prepare('SELECT * FROM users WHERE user_name = ? AND pwd = ?');
$st->bind_param('ss', $user, $hash);
$st->execute();`;

const CADENCE_TABLE = [
  { cadence: 'On disclosure', task: 'Patch everything in the vuln feed same day; if no patch exists, remove the plugin or vhost-block it.' },
  { cadence: 'Weekly', task: 'Update core/plugins/themes on staging, review diff, deploy; read activity log alerts.' },
  { cadence: 'Weekly', task: 'Check login-lockout report, failed-auth IPs, uptime & certificate monitors.' },
  { cadence: 'Monthly', task: 'Prune users, roles, plugins, DB tables; rotate wp-config salts if staff left.' },
  { cadence: 'Quarterly', task: 'Restore drill on staging, PHP version review, plugin licence/EOL review, external rescan.' },
  { cadence: 'Annually', task: 'Full audit: headers, WAF rules, backup retention, permissions, and host stack.' },
];

const PLUGIN_STACK = [
  { purpose: 'Security suite + scan', use: 'Wordfence (free tier) or MalCare', caveat: 'One only. Turn off its login-lockout if you use LLAR — never double up.' },
  { purpose: 'WAF', use: 'Cloudflare (edge) or NinjaFirewall', caveat: 'Edge > in-app. Choose one only.' },
  { purpose: '2FA', use: 'WP 2FA / Two Factor (TOTP)', caveat: 'Enforce by role; keep one backup-code set offline.' },
  { purpose: 'Login rate limit', use: 'Limit Login Attempts Reloaded', caveat: 'Lockout on both IP and username.' },
  { purpose: 'Login slug', use: 'WPS Hide Login / WP Ghost', caveat: 'Speed bump only; document the new slug in password manager.' },
  { purpose: 'Activity log', use: 'WP Activity Log or Simple History', caveat: 'Ship logs off-box; critical after a security incident.' },
  { purpose: 'Backups', use: 'UpdraftPlus Premium / BlogVault', caveat: 'Off-site, immutable, and restore-tested quarterly.' },
  { purpose: 'Update control', use: 'Easy Updates Manager', caveat: 'Allows selective auto-updates instead of all-or-nothing.' },
  { purpose: 'Spam', use: 'Antispam Bee + form honeypot', caveat: 'Disable comments on pages; do not rely on CAPTCHA alone.' },
  { purpose: 'SMTP', use: 'FluentSMTP + provider', caveat: 'Ensures password resets and security alerts actually arrive.' },
  { purpose: 'DB cleanup', use: 'WP-Optimize', caveat: 'Clear revisions, transients, and orphaned tables.' },
  { purpose: 'Vuln feed', use: 'Patchstack (free tier alerts)', caveat: 'Treat every alert as a same-day to-do item, not a badge.' },
];

const FINAL_VERIFY_CHECKS = [
  { check: '/wp-login.php (or new slug)', expect: 'Reachable; TOTP prompt required after password' },
  { check: 'xmlrpc.php (GET & POST)', expect: '403 Forbidden' },
  { check: '?author=1', expect: 'No username revealed, or blocked' },
  { check: '/wp-content/uploads/x.php', expect: '403 Forbidden (PHP engine off)' },
  { check: '/wp-config.php.bak, /debug.log, /.git/config', expect: '403 or 404' },
  { check: 'securityheaders.com & ssllabs.com', expect: 'Grade A / A+ with no mixed content' },
  { check: 'External scanner (Wordfence / Patchstack)', expect: 'Zero unpatched high findings' },
  { check: '6 consecutive bad login attempts', expect: 'IP + username lockout triggered' },
  { check: 'Backup restore drill on staging', expect: 'Database & files restore cleanly; site loads' },
];

function CodeBox({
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
      <pre className="overflow-x-auto leading-relaxed whitespace-pre">{code}</pre>
    </div>
  );
}

export default function InteractiveWordPressHardeningGuide() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [verifiedPhases, setVerifiedPhases] = useState<Record<string, boolean>>({});
  const [finalVerifyChecked, setFinalVerifyChecked] = useState<Record<number, boolean>>({});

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

  const togglePhase = (id: string) => {
    setVerifiedPhases((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFinalVerify = (idx: number) => {
    setFinalVerifyChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const verifiedPhaseCount = Object.values(verifiedPhases).filter(Boolean).length;
  const finalVerifyCount = Object.values(finalVerifyChecked).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ffcf32] selection:text-black dark:bg-[#111111] dark:text-neutral-100">
      {/* Top sticky bar */}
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
            <span className="hidden sm:inline-block border border-neutral-300 bg-neutral-100 px-2 py-1 font-mono text-[11px] font-bold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
              {verifiedPhaseCount}/10 PHASES VERIFIED
            </span>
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
              SECURITY RUNBOOK
            </span>
            <span aria-hidden="true">·</span>
            <span>APACHE / LITESPEED &amp; NGINX</span>
            <span aria-hidden="true">·</span>
            <span>BUILD &amp; OPERATE STANDARD</span>
          </div>

          <h1 className="mt-3 text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            WordPress Hardening Playbook
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-neutral-300">
            A build-and-operate standard for WordPress sites that have to survive being found. Ordered by{' '}
            <strong>what attackers actually do first</strong>, not by what&apos;s fun to configure. Every phase ends
            with a mandatory <strong>Verify</strong> step.
          </p>

          <div className="mt-4 flex items-start gap-2 border border-amber-400 bg-amber-50 p-3 font-mono text-xs text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>Test on staging first:</strong> Apply one phase at a time and verify clean before moving on.
              Several controls here (uploads PHP block, REST endpoint filters, CSP) will break a misconfigured site.
            </span>
          </div>

          <div className="mt-4 border border-neutral-900 bg-neutral-950 p-3 font-mono text-xs text-[#ffcf32] text-center">
            SHRINK SURFACE → HARDEN THE DOOR → BE ABLE TO SEE AND UNDO
          </div>
        </div>

        {/* 0. WHAT ACTUALLY GETS SITES POPPED */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-rose-500" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-neutral-950 dark:text-white">
                00 · What Actually Gets Sites Popped (Click to Jump)
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500">Ranked by Frequency</span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 font-mono dark:border-neutral-700 dark:bg-neutral-900">
                  <th className="p-2 font-bold">Vector</th>
                  <th className="p-2 font-bold">How It Happens</th>
                  <th className="p-2 font-bold text-right">Stops It</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {ATTACK_VECTORS.map((row) => (
                  <tr
                    key={row.vector}
                    onClick={() => document.getElementById(row.targetId)?.scrollIntoView({ behavior: 'smooth' })}
                    className="cursor-pointer hover:bg-[#ffcf32]/15"
                  >
                    <td className="p-2 font-mono font-bold text-neutral-950 dark:text-white">{row.vector}</td>
                    <td className="p-2 text-neutral-600 dark:text-neutral-400">{row.how}</td>
                    <td className="p-2 text-right">
                      <span className="inline-block border border-neutral-900 bg-[#ffcf32] px-1.5 py-0.5 font-mono text-[10px] font-bold text-black">
                        Phase {row.phase}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* PHASE NAVIGATOR CHIPS */}
        <nav className="mt-8 border border-neutral-900 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-900/60">
          <div className="mb-2 font-mono text-[11px] font-bold uppercase text-neutral-500">Jump to Phase:</div>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {[
              { id: 'phase-0', label: 'P0 Hosting' },
              { id: 'phase-1', label: 'P1 Filesystem' },
              { id: 'phase-2', label: 'P2 Plugins' },
              { id: 'phase-3', label: 'P3 Auth/2FA' },
              { id: 'phase-4', label: 'P4 Surface' },
              { id: 'phase-5', label: 'P5 Edge WAF' },
              { id: 'phase-6', label: 'P6 Headers' },
              { id: 'phase-7', label: 'P7 Backups' },
              { id: 'phase-8', label: 'P8 Monitoring' },
              { id: 'phase-9', label: 'P9 Cadence' },
              { id: 'custom-code', label: 'Custom PHP' },
              { id: 'incident-runbook', label: 'IR Runbook' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border border-neutral-300 bg-white px-2.5 py-1 font-bold hover:border-neutral-900 hover:bg-[#ffcf32] hover:text-black dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-[#ffcf32]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* PHASES 0 TO 9 */}
        <div className="mt-8 space-y-6">
          {/* PHASE 0 */}
          <section id="phase-0" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 0
                </span>
                <span>HOSTING &amp; RUNTIME</span>
              </div>
              <button
                onClick={() => togglePhase('p0')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p0'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p0'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <h2 className="mt-2 text-lg font-bold">Pin PHP, Silence Path Leaks &amp; Scope Database Privileges</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-sm">
              <li>
                <strong>Pin PHP explicitly</strong> per domain in cPanel → <em>MultiPHP Manager</em> to the oldest
                supported 8.x (e.g. PHP 8.3). Never leave on host default or 7.x.
              </li>
              <li>
                <strong>Silence error output</strong> in <code className="font-mono">.user.ini</code> (path disclosure
                gives attackers free filesystem maps):
                <CodeBox id="ini" label=".user.ini / MultiPHP INI Editor" code={SNIPPET_USER_INI} copiedKey={copiedKey} onCopy={copyText} />
              </li>
              <li>
                <strong>cPanel / WHM 2FA ON:</strong> ports <code className="font-mono">:2083</code> /{' '}
                <code className="font-mono">:2087</code> are a second front door to docroot and DB.
              </li>
              <li>
                Use hosting with <strong>account-level isolation</strong> and a real WAF. Disable unused PHP
                extensions; ensure <code className="font-mono">secure_file_priv</code> is set so SQLi cannot read/write files.
              </li>
              <li>
                <strong>MariaDB / MySQL least privilege:</strong> No root user for WordPress. One DB user, one database,{' '}
                <code className="font-mono">SELECT/INSERT/UPDATE/DELETE</code> only during normal runtime (grant DDL only during migrations).
              </li>
            </ol>
            <div className="mt-4 border-l-4 border-[#10B981] bg-emerald-50 p-2.5 font-mono text-xs text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
              <strong>VERIFY:</strong> <code className="font-bold">curl -I https://site/</code> shows intended PHP;{' '}
              <code className="font-bold">/readme.html</code> and <code className="font-bold">phpinfo.php</code> reveal nothing; a forced error shows zero paths.
            </div>
          </section>

          {/* PHASE 1 */}
          <section id="phase-1" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 1
                </span>
                <span>FILESYSTEM &amp; CONFIG</span>
              </div>
              <button
                onClick={() => togglePhase('p1')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p1'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p1'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <h2 className="mt-2 text-lg font-bold">Lock Permissions, Harden wp-config &amp; Block PHP in Uploads</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-sm">
              <li>
                <strong>Delete or block leftovers:</strong> <code className="font-mono">/readme.html</code>,{' '}
                <code className="font-mono">/license.txt</code>, <code className="font-mono">wp-config-sample.php</code>,{' '}
                <code className="font-mono">info.php</code>, and any <code className="font-mono">.zip/.sql/.tar.gz</code> in docroot.
              </li>
              <li>
                Add to <code className="font-mono">wp-config.php</code> above <code className="font-mono">/* That&apos;s all */</code> and rotate all 8 salts from <code className="font-mono">api.wordpress.org/secret-key/1.1/salt/</code>:
                <CodeBox id="wpconfig" label="wp-config.php HARDENING CONSTANTS" code={SNIPPET_WP_CONFIG} copiedKey={copiedKey} onCopy={copyText} />
              </li>
              <li>
                <strong>Strict permissions:</strong> directories <code className="font-mono">755</code>, files{' '}
                <code className="font-mono">644</code>, <code className="font-mono">wp-config.php</code>{' '}
                <code className="font-mono">600</code>. Zero <code className="font-mono">777</code> permissions anywhere.
              </li>
              <li>
                <strong>Block PHP execution inside <code className="font-mono">wp-content/uploads/</code></strong> (single highest-impact control against plugin-borne webshells):
                <CodeBox id="uploads" label="APACHE / .HTACCESS (wp-content/uploads)" code={SNIPPET_UPLOADS_PHP} copiedKey={copiedKey} onCopy={copyText} />
              </li>
              <li>
                <strong>Deny dotfiles, backups, and logs</strong> (keep <code className="font-mono">/robots.txt</code> and{' '}
                <code className="font-mono">.well-known/security.txt</code> reachable) &amp; set{' '}
                <code className="font-mono">Options -Indexes</code>:
                <CodeBox id="dotfiles" label="DENY SENSITIVE FILES (.htaccess)" code={SNIPPET_DOTFILES_DENY} copiedKey={copiedKey} onCopy={copyText} />
              </li>
            </ol>
            <div className="mt-4 border-l-4 border-[#10B981] bg-emerald-50 p-2.5 font-mono text-xs text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
              <strong>VERIFY:</strong> Request <code className="font-bold">/wp-config.php.bak</code>, <code className="font-bold">/debug.log</code>,{' '}
              <code className="font-bold">/.git/config</code>, and <code className="font-bold">/wp-content/uploads/test.php</code> — all return 403/404.
            </div>
          </section>

          {/* PHASE 2 */}
          <section id="phase-2" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 2
                </span>
                <span>MINIMAL CORE, THEMES &amp; PLUGINS</span>
              </div>
              <button
                onClick={() => togglePhase('p2')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p2'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p2'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <h2 className="mt-2 text-lg font-bold">Prune Attack Surface &amp; Treat Vuln Feeds as Today&apos;s Patch List</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-neutral-700 dark:text-neutral-300 sm:text-sm">
              <li>Inventory and <strong>delete</strong> every unused plugin/theme (inactive code is still exploitable). Keep 1 active theme + 1 fallback.</li>
              <li>Follow Patchstack / Wordfence feeds: any known vulnerability gets updated or removed the same day.</li>
              <li>Auto-update core minor + plugins/themes; stage major core releases first. Remember uninstall ≠ delete leftover files/tables.</li>
            </ul>
            <div className="mt-4 border-l-4 border-[#10B981] bg-emerald-50 p-2.5 font-mono text-xs text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
              <strong>VERIFY:</strong> <code className="font-bold">wp plugin list --status=inactive</code> is empty; <code className="font-bold">wp theme list</code> has one active theme; zero unpatched CVEs.
            </div>
          </section>

          {/* PHASE 3 */}
          <section id="phase-3" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 3
                </span>
                <span>AUTHENTICATION (THE DOOR)</span>
              </div>
              <button
                onClick={() => togglePhase('p3')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p3'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p3'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <h2 className="mt-2 text-lg font-bold">Enforce TOTP 2FA, Lockouts &amp; Kill XML-RPC</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-4 text-xs text-neutral-700 dark:text-neutral-300 sm:text-sm">
              <li><strong>One admin per person, real username</strong> (never <code className="font-mono">admin</code>), 20+ char manager-generated passwords, no shared accounts.</li>
              <li><strong>Mandatory TOTP 2FA</strong> (not email) for every admin &amp; editor, plus <strong>Limit Login Attempts Reloaded</strong> (≤5 tries / 15 min lockout by IP + username).</li>
              <li>Harden password resets (no user-enumeration wording differences, expiring tokens, authenticated SMTP) and restrict concurrent admin sessions.</li>
              <li>
                <strong>Block <code className="font-mono">xmlrpc.php</code></strong> at server level (it bypasses standard login lockouts and amplifies brute force):
                <CodeBox id="xmlrpc" label="BLOCK XML-RPC (.htaccess)" code={SNIPPET_XMLRPC_DENY} copiedKey={copiedKey} onCopy={copyText} />
              </li>
            </ol>
            <div className="mt-4 border-l-4 border-[#10B981] bg-emerald-50 p-2.5 font-mono text-xs text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
              <strong>VERIFY:</strong> 6 bad logins trigger lockout; valid login prompts for TOTP; <code className="font-bold">xmlrpc.php</code> GET and POST return 403.
            </div>
          </section>

          {/* PHASE 4 */}
          <section id="phase-4" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 4
                </span>
                <span>SHRINK PUBLIC SURFACE</span>
              </div>
              <button
                onClick={() => togglePhase('p4')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p4'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p4'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <h2 className="mt-2 text-lg font-bold">Disable Anonymous User Enumeration, Pingbacks &amp; Cruft</h2>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs text-neutral-700 dark:text-neutral-300 sm:text-sm">
              <li>
                <strong>Filter REST user endpoints</strong> for anonymous requests (test your block editor/builders immediately after):
                <CodeBox id="rest" label="mu-plugin / functions.php (REST USER FILTER)" code={SNIPPET_REST_USERS} copiedKey={copiedKey} onCopy={copyText} />
              </li>
              <li>Hide login slug (<code className="font-mono">WPS Hide Login</code>) as a speed bump — document it in your password manager so staff don&apos;t lock themselves out.</li>
              <li>Block <code className="font-mono">?author=</code> scanning, disable pingbacks/trackbacks, and disable comments on pages (<code className="font-mono">Antispam Bee</code> on posts).</li>
            </ul>
            <div className="mt-4 border-l-4 border-[#10B981] bg-emerald-50 p-2.5 font-mono text-xs text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
              <strong>VERIFY:</strong> <code className="font-bold">/wp-json/wp/v2/users</code> returns empty/blocked anonymously; <code className="font-bold">?author=1</code> does not expose usernames.
            </div>
          </section>

          {/* PHASE 5 & PHASE 6 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section id="phase-5" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <span className="bg-neutral-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white dark:text-neutral-900">
                  PHASE 5 · EDGE WAF
                </span>
                <button
                  onClick={() => togglePhase('p5')}
                  className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    verifiedPhases['p5'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-500'
                  }`}
                >
                  {verifiedPhases['p5'] ? 'VERIFIED ✓' : 'VERIFY'}
                </button>
              </div>
              <h3 className="mt-2 text-base font-bold">Cloudflare Edge Proxy &amp; Origin Firewalling</h3>
              <ul className="mt-2 space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                <li>• Proxy DNS through Cloudflare, restore visitor IP via <code className="font-mono">CF-Connecting-IP</code>.</li>
                <li>• Allow only Cloudflare IP ranges at the origin firewall so attackers cannot bypass the WAF via direct IP.</li>
                <li>• Restrict <code className="font-mono">/wp-admin</code> by country/IP <strong>only after</strong> 2FA is active.</li>
                <li>• Never run two WAF plugins at once — they conflict and break protection.</li>
              </ul>
              <div className="mt-3 border-l-4 border-[#10B981] bg-emerald-50 p-2 font-mono text-[11px] text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>VERIFY:</strong> Direct-to-IP blocked; probe query returns 403 from WAF; admin works from your IP.
              </div>
            </section>

            <section id="phase-6" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <span className="bg-neutral-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white dark:text-neutral-900">
                  PHASE 6 · HEADERS &amp; TLS
                </span>
                <button
                  onClick={() => togglePhase('p6')}
                  className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    verifiedPhases['p6'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-500'
                  }`}
                >
                  {verifiedPhases['p6'] ? 'VERIFIED ✓' : 'VERIFY'}
                </button>
              </div>
              <CodeBox id="headers" label=".htaccess / TRANSFORM RULES" code={SNIPPET_HEADERS} copiedKey={copiedKey} onCopy={copyText} />
              <p className="mt-2 text-[11px] text-neutral-600 dark:text-neutral-400">
                TLS 1.2 min, forced HTTPS. Start CSP in report-only, then tighten <code className="font-mono">script-src</code>.
              </p>
              <div className="mt-2 border-l-4 border-[#10B981] bg-emerald-50 p-2 font-mono text-[11px] text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>VERIFY:</strong> securityheaders.com &amp; ssllabs.com both grade A / A+.
              </div>
            </section>
          </div>

          {/* PHASE 7 & PHASE 8 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section id="phase-7" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <span className="bg-neutral-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white dark:text-neutral-900">
                  PHASE 7 · 3-2-1 BACKUPS
                </span>
                <button
                  onClick={() => togglePhase('p7')}
                  className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    verifiedPhases['p7'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-500'
                  }`}
                >
                  {verifiedPhases['p7'] ? 'VERIFIED ✓' : 'VERIFY'}
                </button>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                <li>• <strong>3-2-1 Rule:</strong> 3 copies, 2 media, 1 off-site immutable/versioned object bucket (never just same host).</li>
                <li>• Daily DB + incremental files, 30-day retention, encrypted at rest outside docroot.</li>
                <li>• <strong>Test restore quarterly on staging</strong> — an untested backup is just hope.</li>
              </ul>
              <div className="mt-3 border-l-4 border-[#10B981] bg-emerald-50 p-2 font-mono text-[11px] text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>VERIFY:</strong> Restore file + DB table onto staging; verify timestamps &amp; boot.
              </div>
            </section>

            <section id="phase-8" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
              <div className="flex items-center justify-between">
                <span className="bg-neutral-900 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-white dark:text-neutral-900">
                  PHASE 8 · MONITORING
                </span>
                <button
                  onClick={() => togglePhase('p8')}
                  className={`border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    verifiedPhases['p8'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-500'
                  }`}
                >
                  {verifiedPhases['p8'] ? 'VERIFIED ✓' : 'VERIFY'}
                </button>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                <li>• File integrity (<code className="font-mono">wp core verify-checksums</code> + alert on PHP in uploads).</li>
                <li>• Off-box <code className="font-mono">WP Activity Log</code>, external uptime + cert + SEO spam monitors.</li>
                <li>• Host logs retained &ge;30 days + <code className="font-mono">fail2ban</code> on auth failures.</li>
              </ul>
              <div className="mt-3 border-l-4 border-[#10B981] bg-emerald-50 p-2 font-mono text-[11px] text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>VERIFY:</strong> Creating a test user, dropping test .php, or deleting core triggers alerts.
              </div>
            </section>
          </div>

          {/* PHASE 9: OPERATING CADENCE */}
          <section id="phase-9" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-neutral-500">
                <span className="flex h-6 px-2 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  PHASE 9
                </span>
                <span>UPDATE, PATCH &amp; REVIEW DISCIPLINE</span>
              </div>
              <button
                onClick={() => togglePhase('p9')}
                className={`border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  verifiedPhases['p9'] ? 'border-emerald-600 bg-[#10B981] text-black' : 'border-neutral-400 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {verifiedPhases['p9'] ? 'VERIFIED ✓' : 'MARK VERIFIED'}
              </button>
            </div>
            <div className="mt-3 overflow-x-auto border border-neutral-200 dark:border-neutral-800">
              <table className="w-full text-left text-xs">
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {CADENCE_TABLE.map((c, idx) => (
                    <tr key={idx}>
                      <td className="bg-neutral-50 p-2.5 font-mono font-bold whitespace-nowrap dark:bg-neutral-900">{c.cadence}</td>
                      <td className="p-2.5 text-neutral-700 dark:text-neutral-300">{c.task}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 font-mono text-xs font-semibold text-neutral-600 dark:text-neutral-400">
              Rule: staging → smoke test → deploy → rollback plan. Never edit live theme files.
            </p>
          </section>
        </div>

        {/* RECOMMENDED PLUGIN STACK */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">The Plugin Stack (One Per Row)</h2>
            <span className="font-mono text-xs text-rose-500 font-bold">Avoid Nulled / File Managers</span>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-300 bg-neutral-100 font-mono dark:border-neutral-700 dark:bg-neutral-900">
                  <th className="p-2 font-bold">Purpose</th>
                  <th className="p-2 font-bold">Recommended</th>
                  <th className="p-2 font-bold">Why / Caveat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {PLUGIN_STACK.map((p) => (
                  <tr key={p.purpose}>
                    <td className="p-2 font-mono font-semibold whitespace-nowrap">{p.purpose}</td>
                    <td className="p-2 font-bold text-neutral-950 dark:text-white">{p.use}</td>
                    <td className="p-2 text-neutral-600 dark:text-neutral-400">{p.caveat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CUSTOM PHP CODE RULES + INCIDENT RESPONSE RUNBOOK */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section id="custom-code" className="scroll-mt-20 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
              Custom Code Rules (Plugins Can&apos;t Fix)
            </h2>
            <CodeBox id="prepared" label="PREPARED STATEMENTS (NO RAW MYSQLI)" code={SNIPPET_PREPARED_SQL} copiedKey={copiedKey} onCopy={copyText} />
            <ul className="mt-3 space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
              <li>• <code className="font-mono">htmlspecialchars($s, ENT_QUOTES, &apos;UTF-8&apos;)</code> on output; ban <code className="font-mono">eval()</code> &amp; <code className="font-mono">extract()</code>.</li>
              <li>• Call <code className="font-mono">session_start()</code> before any output + <code className="font-mono">header(); exit;</code>.</li>
              <li>• Shared auth guard include; <code className="font-mono">password_hash()</code> / <code className="font-mono">password_verify()</code> (never MD5).</li>
              <li>• Bound paths via <code className="font-mono">realpath()</code> and isolate bespoke PHP in its own vhost.</li>
            </ul>
          </section>

          <section id="incident-runbook" className="scroll-mt-20 border border-neutral-900 bg-neutral-950 p-5 text-white shadow-[4px_4px_0px_0px_#ffcf32]">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-rose-400">
              <Flame className="h-4 w-4" />
              <span>If Something Gets In — Incident Runbook</span>
            </div>
            <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-xs text-neutral-200 leading-relaxed">
              <li><strong>Snapshot</strong> disk + DB immediately (preserve evidence).</li>
              <li>Put site into maintenance mode / 503 for anonymous visitors.</li>
              <li><strong>Rotate in order:</strong> admin passwords → <code className="text-[#ffcf32]">wp-config</code> salts → DB password → cPanel → plugin API keys.</li>
              <li>Diff core (<code className="text-[#ffcf32]">wp core verify-checksums</code>), reinstall core, plugins &amp; theme cleanly from source zips.</li>
              <li>Hunt rogue admin users, <code className="text-[#ffcf32]">siteurl/home</code> changes, cron jobs, PHP in <code className="text-[#ffcf32]">uploads/</code>, <code className="text-[#ffcf32]">.htaccess</code> injections.</li>
              <li>Check SMTP logs, SEO spam pages, Google Safe Browsing / <code className="text-[#ffcf32]">site:</code> index.</li>
              <li>Restore data only from <strong>before</strong> compromise if files remain suspect.</li>
              <li>Run post-mortem: identify missing phase above and close it first.</li>
            </ol>
          </section>
        </div>

        {/* INTERACTIVE VERIFICATION PASS */}
        <section className="mt-10 border border-neutral-900 bg-white p-5 shadow-[4px_4px_0px_0px_#000] dark:border-neutral-700 dark:bg-[#161616] dark:shadow-[4px_4px_0px_0px_#fff]">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <h2 className="font-mono text-sm font-bold uppercase tracking-wider">
                Final Quarterly Verification Pass
              </h2>
            </div>
            <span className="border border-neutral-900 bg-[#ffcf32] px-2 py-0.5 font-mono text-[11px] font-bold text-black">
              {finalVerifyCount} / {FINAL_VERIFY_CHECKS.length} CHECKED
            </span>
          </div>

          <div className="mt-3 divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
            {FINAL_VERIFY_CHECKS.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleFinalVerify(idx)}
                className="flex cursor-pointer items-center justify-between gap-3 p-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={!!finalVerifyChecked[idx]}
                    onChange={() => {}}
                    className="mt-0.5 h-4 w-4 rounded-none border-neutral-900 accent-[#ffcf32]"
                  />
                  <span
                    className={`font-mono text-xs font-bold ${
                      finalVerifyChecked[idx] ? 'line-through text-neutral-400' : 'text-neutral-900 dark:text-white'
                    }`}
                  >
                    {item.check}
                  </span>
                </div>
                <span className="text-xs text-neutral-600 dark:text-neutral-400 text-right">{item.expect}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-xs text-neutral-500">
            Re-run quarterly — hardening rots the moment a plugin is added by someone who hasn&apos;t read this playbook.
          </p>
        </section>

        {/* Footer Share CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-neutral-900 bg-[#ffcf32] p-4 font-mono text-neutral-950 shadow-[4px_4px_0px_0px_#000]">
          <div>
            <div className="text-xs font-black uppercase">Share This Security Standard With Your Team</div>
            <div className="text-[11px] text-neutral-800">
              Shrink surface → Harden the door → Be able to see and undo.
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
