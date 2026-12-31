export interface GuideItem {
  id: string;
  title: string;
  description: string;
  readTime: string;
  category: string;
  updatedDate: string;
  summary: string;
  coverImage?: string;
  keySteps: {
    heading: string;
    points: string[];
  }[];
  externalUrl?: string;
}

export interface ChannelItem {
  id: string;
  name: string;
  handle: string;
  platform: 'Instagram' | 'YouTube' | 'LinkedIn' | 'GitHub' | 'Studio' | 'Email';
  url: string;
  metric?: string;
  description: string;
}

export interface WorkItem {
  id: string;
  title: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface AppScreenshot {
  url: string;
  title: string;
  caption: string;
}

export interface AppTechSpecs {
  platform: string;
  runtime: string;
  architecture: string;
  storage: string;
  license: string;
}

export interface FreeAppItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  githubUrl: string;
  downloadUrl?: string;
  downloadFileName?: string;
  downloadLabel?: string;
  coverImage: string;
  bannerImage?: string;
  badge: string;
  tags: string[];
  features: string[];
  screenshots?: AppScreenshot[];
  techSpecs?: AppTechSpecs;
  demoUrl?: string;
}

export const R2_APPS_BASE_URL = "https://pub-95b34bd26a304d5c8afd01e3756e6d72.r2.dev";

export const FREE_APPS: FreeAppItem[] = [
  {
    id: "pc-console",
    title: "PC Console",
    tagline: "Windows hardware telemetry & alien colony monitor",
    description: "A compact Windows hardware monitor, process explorer, and animated alien colony reflecting system activity. Track CPU, RAM, GPU, disk, network throughput, and run quick optimizations.",
    githubUrl: "https://github.com/rizo8107/pc-console",
    downloadUrl: `${R2_APPS_BASE_URL}/PC-Console.exe`,
    downloadFileName: "PC-Console.exe",
    downloadLabel: "Download .exe",
    coverImage: "/assets/images/app_pc_console.png",
    bannerImage: "/assets/images/banner_pc_console.png",
    badge: "Open Source",
    tags: ["Hardware Monitor", "Process Explorer", "Optimizer"],
    features: [
      "Live telemetry: CPU reactor, RAM tanks, GPU machinery, and network throughput",
      "Process explorer: inspect app memory, CPU, GPU engines, and executable paths",
      "Compact desktop monitor with sparklines, pinning, and 3 widget sizes",
      "One-click optimization and safe Windows performance tweaks"
    ],
    screenshots: [
      {
        url: "/assets/screenshots/pc-console-overview.png",
        title: "Alien Colony System Overview",
        caption: "An animated, miniature industrial colony where CPU activity drives the reactor, RAM loads fill cylinder tanks, GPU workloads power fabrication machinery, and network throughput sends transport shuttles."
      },
      {
        url: "/assets/screenshots/pc-console-compact.png",
        title: "Compact Monitor & Sparklines",
        caption: "Small desktop HUD with live telemetry, available memory sparklines, pin-to-top controls, and three resizable widget modes."
      },
      {
        url: "/assets/screenshots/pc-console-colony.png",
        title: "Colony Telemetry Architecture",
        caption: "Interactive visual zones mapping Windows operating system resources: CPU reactor, RAM tanks, GPU machinery, disk crane, and audio lounge."
      },
      {
        url: "/assets/screenshots/pc-console-processes.png",
        title: "Deep Process Explorer",
        caption: "Search, filter, and inspect running processes with real-time RAM, CPU, GPU engine allocations, and full executable paths."
      },
      {
        url: "/assets/screenshots/pc-console-optimize.png",
        title: "Safe System Optimizer",
        caption: "Review and apply verified Windows performance optimizations with instant one-click rollback."
      }
    ],
    techSpecs: {
      platform: "Windows 10 / 11",
      runtime: "Native .NET Framework 4.8",
      architecture: "x64 Portable Executable",
      storage: "100% On-device, zero accounts required",
      license: "MIT Open Source"
    }
  },
  {
    id: "little-notes",
    title: "Little Notes",
    tagline: "Tactile sticky notes & playful desktop companions",
    description: "Tactile paper sticky notes for your Windows desktop with curled corners, tape, pushpins, and animated desktop cat companions that walk, play, and nap.",
    githubUrl: "https://github.com/rizo8107/little-notes",
    downloadUrl: `${R2_APPS_BASE_URL}/Little-Notes-Setup-1.0.10.exe`,
    downloadFileName: "Little-Notes-Setup-1.0.10.exe",
    downloadLabel: "Download Setup .exe",
    coverImage: "/assets/images/app_little_notes.png",
    bannerImage: "/assets/images/banner_little_notes.png",
    badge: "Open Source",
    tags: ["Sticky Notes", "Desktop Companion", "Productivity"],
    features: [
      "Tactile paper styles: curled corners, translucent washi tape, and pushpins",
      "Interactive Petdex companions: animated cats that wander and play on your screen",
      "Checklists, square tasks, calendar reminders, and focus timers",
      "100% on-device local storage: zero accounts, total privacy"
    ],
    screenshots: [
      {
        url: "/assets/screenshots/little-notes-workspace.png",
        title: "Tactile Paper Workspace",
        caption: "Six distinct paper styles with curled corners, washi tape, and realistic drop shadows that lift and tilt as you drag them."
      },
      {
        url: "/assets/screenshots/little-notes-customization.png",
        title: "Custom Materials & Typography",
        caption: "Fine-tune handwriting or sans-serif fonts, paper textures (butter, sage, lilac, editorial, glass), and custom pushpins."
      },
      {
        url: "/assets/screenshots/little-notes-desktop.png",
        title: "Desktop-Only Floating Notes",
        caption: "Transparent borderless notes pinned to your Windows desktop with instant minimize-to-icon shortcuts."
      },
      {
        url: "/assets/screenshots/little-notes-companions.png",
        title: "Playful Petdex Companions",
        caption: "Interactive desktop cats that walk across your windows, chase your mouse cursor, perch on notes, and take naps."
      }
    ],
    techSpecs: {
      platform: "Windows 10 / 11",
      runtime: "Electron + TypeScript + Vite",
      architecture: "x64 Setup & Portable",
      storage: "Local-first on-device (%LocalAppData%)",
      license: "MIT Open Source"
    }
  },
  {
    id: "third-space",
    title: "Third Space",
    tagline: "Quiet Windows workspace for tasks & deep focus",
    description: "A quiet Windows desktop workspace for tasks, notes, reminders, and focus. Pins to any monitor edge to reserve a resizable strip of desktop alongside active windows.",
    githubUrl: "https://github.com/rizo8107/third-space",
    downloadUrl: `${R2_APPS_BASE_URL}/ThirdSpace.exe`,
    downloadFileName: "ThirdSpace.exe",
    downloadLabel: "Download .exe",
    coverImage: "/assets/images/app_third_space.png",
    bannerImage: "/assets/images/banner_third_space.png",
    badge: "Open Source",
    tags: ["Workspace", "Focus Timer", "Multi-Monitor"],
    features: [
      "Dockable desktop strip: pins to any monitor edge with reserved desktop area",
      "Integrated dot-matrix focus timer with custom presets (1–180 minutes)",
      "Today view, categorized priorities, calendar view, and quick scratchpad",
      "Full-screen reminders across all connected displays with snooze and complete"
    ],
    screenshots: [
      {
        url: "/assets/screenshots/third-space-features.png",
        title: "Tasks, Focus Timer & Reminders",
        caption: "Three coordinated productivity modules: categorized tasks, a large dot-matrix 25:00 focus timer, and full-screen reminders with snooze controls."
      },
      {
        url: "/assets/screenshots/third-space-banner.png",
        title: "Docked Desktop Workspace",
        caption: "Reserves a dedicated strip on any monitor edge so ordinary maximized windows automatically resize alongside your workspace."
      }
    ],
    techSpecs: {
      platform: "Windows 10 / 11",
      runtime: ".NET 10 (Self-contained)",
      architecture: "x64 Portable Application",
      storage: "Local JSON with .bak atomic backup",
      license: "Open Source"
    }
  },
  {
    id: "orbit",
    title: "Orbit",
    tagline: "Windows action wheel & gesture file converter",
    description: "A native Windows mouse gesture action wheel, curved format conversion studio, video downloader, and custom workflow workspace triggered instantly with a gesture.",
    githubUrl: "https://github.com/rizo8107/orbit",
    downloadUrl: `${R2_APPS_BASE_URL}/Orbit.exe`,
    downloadFileName: "Orbit.exe",
    downloadLabel: "Download .exe",
    coverImage: "/assets/images/app_orbit.png",
    bannerImage: "/assets/images/banner_orbit.png",
    badge: "Open Source",
    tags: ["Action Wheel", "File Converter", "Video Downloader"],
    features: [
      "Gesture-triggered radial wheel: Hold left mouse + Space or Ctrl + Alt + Space",
      "Curved rings converter for RAW photos, images, videos, audio, PDFs & documents",
      "Built-in video downloader & clean link tracker remover",
      "Automated multi-step tasks & smart organization by type, month, or date"
    ],
    screenshots: [
      {
        url: "/assets/screenshots/orbit-dashboard.png",
        title: "Dashboard & Appearance Studio",
        caption: "Customize wheel size (240–400px), themes (Midnight, Graphite, Light), custom accent colors, and global shortcut triggers."
      },
      {
        url: "/assets/screenshots/orbit-wheel.png",
        title: "Floating Action Wheel",
        caption: "Triggered instantly anywhere via Left Mouse + Space or Ctrl + Alt + Space. 8 curved petals for Convert, Compress, Resize, and Organize."
      },
      {
        url: "/assets/screenshots/orbit-quality.png",
        title: "Curved Rings Batch Converter",
        caption: "Format-to-quality curved submenu rings supporting camera RAW photos, video, audio, PDFs, and documents with local processing."
      },
      {
        url: "/assets/screenshots/orbit-updates.png",
        title: "Auto-Updates & Task Automation",
        caption: "Integrated public GitHub release updates and multi-step task builder for automated file workflows."
      }
    ],
    techSpecs: {
      platform: "Windows 10 (2004+) / Windows 11",
      runtime: ".NET 10 + Bundled FFmpeg & Deno",
      architecture: "x64 Setup & Portable",
      storage: "%LocalAppData%\\Orbit\\settings.json",
      license: "MIT Open Source"
    }
  }
];

export const BIO_PROFILE = {
  name: "Nirmal",
  title: "Creator, Designer & Builder",
  greeting: "Hey, I'm Nirmal. ✳",
  tagline: "I make ideas real.",
  bioSubtext: "I make things with content, code, and AI. Sharing useful tools, free guides, and things I build.",
  homeLead: "From a video people remember to a website people use — I work across content, design, technology, and marketing to turn ideas into something useful.",
  studio: "Zenthra Studios",
  email: "nirmal@lifedemy.in",
  avatarUrl: "/assets/images/nirmal_portrait.jpg",
  location: "India · Worldwide",
  availability: "Available for select advisory & build sprints",
};

export const WHAT_I_DO = [
  {
    pillar: "Brand.",
    description: "I help businesses build a clear identity and tell better stories.",
    details: "Visual systems, brand positioning, storytelling content, and editorial direction."
  },
  {
    pillar: "Build.",
    description: "I create websites, e-commerce stores, apps, and digital products.",
    details: "High-performance web applications, headless commerce, rapid prototyping, and polished UX."
  },
  {
    pillar: "Automate.",
    description: "I use AI and automation to make everyday work easier.",
    details: "Custom AI workflows, ComfyUI pipelines, agentic assistants, and seamless API integrations."
  },
  {
    pillar: "Grow.",
    description: "I connect content, marketing, and technology to help businesses reach more people.",
    details: "Organic distribution, video production, high-conversion landing systems, and community."
  }
];

export const WHY_WORK_WITH_ME = [
  {
    title: "Good looks + Great execution",
    text: "I don't just want things to look good. I want them to work well, too."
  },
  {
    title: "Tri-discipline perspective",
    text: "I understand the creative side, the technical side, and the business side. That helps me see the full picture and turn ideas into real projects."
  }
];

export const ABOUT_ME_PARAGRAPHS = [
  "I'm Nirmal. A creator, designer, builder, and someone who's always curious about how things work.",
  "I run Zenthra Studios, build digital products, experiment with AI, and share useful things I learn along the way."
];

export const FEATURED_PRODUCT = {
  id: "store-zero-rupees",
  badge: "Featured Blueprint",
  title: "Build your own online store for ₹0",
  tagline: "A proven, zero-monthly-subscription tech stack to launch and scale your first digital or physical product.",
  price: "Free Access",
  coverImage: "/assets/images/pixel_store.jpg",
  savingsNote: "Save ₹3,000–₹15,000/mo on boilerplate SaaS subscriptions",
  highlights: [
    "Next.js / Medusa / static frontends hosted on free tier clouds (Vercel / Cloudflare Pages)",
    "Payment gateway integration (Razorpay / Stripe) without recurring hosting costs",
    "Headless CMS setup for zero-cost inventory & orders",
    "Production-ready starter repository and quick launch checklist"
  ],
  actionText: "Read Blueprint Guide",
};

export const FREE_GUIDES: GuideItem[] = [
  {
    id: "set-top-box-resources",
    title: "Fix Jio STB 'No Internet' on Airtel + Ad-Block Proxy",
    category: "Home Lab · Networking",
    readTime: "8 min · Code & Repos",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/images/pixel_pc_console.jpg",
    description: "Fix Jio Set-Top Box (JMSD200A) 'No Internet' on Airtel Xstream Fiber and block ads on every TV app with a single stdlib Python HTTP proxy — no root, no ADB — plus all 3 community STB repos (Comment SET).",
    summary: "Complete Jio STB netcheck proxy guide (proxy.py, static LAN IP, silent startup, StevenBlack ad-blocklist) alongside curated community references for Jio AirFiber teardown, Airtel Xstream ADB, and Jio STB sideloading.",
    keySteps: [
      {
        heading: "1. Lock PC static IP & start local proxy.py",
        points: [
          "Assign a static LAN IP (e.g. 192.168.1.60) so router DHCP changes don't disconnect your TV.",
          "Run the zero-dependency proxy.py script on port 8080 and optionally drop a StevenBlack blocklist.txt beside it."
        ]
      },
      {
        heading: "2. Point Jio STB Ethernet proxy at your PC",
        points: [
          "Open Settings -> Network -> Ethernet -> Proxy Settings -> Manual, enter your PC IP and port 8080, save, and power-cycle the STB for 10 seconds.",
          "The proxy answers api.jio.com/ftth/v1/network/check with HTTP 200 and /generate_204 with 204 while filtering ad domains."
        ]
      },
      {
        heading: "3. Hardware & sideloading GitHub references (Comment SET)",
        points: [
          "Access direct GitHub links for Jio AirFiber teardown (JMSC200A2_J), Airtel Xstream ADB (Skyworth/ARRIS), and Jio STB sideloading."
        ]
      }
    ]
  },
  {
    id: "openhiggsfield",
    title: "Run your own AI video studio (OpenHiggsfield)",
    category: "AI Video · Google Colab",
    readTime: "5 min · Setup Guide",
    updatedDate: "New Guide",
    coverImage: "/assets/openhiggsfield/cover.jpg",
    description: "Set up OpenHiggsfield on Google Colab in 4 steps and make AI videos with sound, longer films, pictures and voice-overs. No powerful PC or coding needed.",
    summary: "Open the notebook, pick a GPU, choose Run all, and your own AI video studio opens in the browser. Includes tested prompts, video times, and fixes for common problems.",
    keySteps: [
      {
        heading: "1. Set it up in Google Colab",
        points: [
          "Open the notebook, choose an A100 or L4 GPU, then choose Runtime > Run all. These GPUs normally need paid Colab compute units.",
          "Press Open the studio when the link appears, and keep that link private because it contains your access key."
        ]
      },
      {
        heading: "2. Make your first video",
        points: [
          "In the Studio tab, choose Clip, paste a prompt and press Generate.",
          "Use Film for videos up to about 100 seconds, Dub for other languages, and Extend to continue a video."
        ]
      },
      {
        heading: "3. Finish without wasting compute units",
        points: [
          "Download the videos you want to keep, then choose Runtime > Disconnect and delete runtime."
        ]
      }
    ]
  },
  {
    id: "n8n-instagram-to-youtube",
    title: "Instagram Reels to YouTube Shorts in n8n (Layman Guide)",
    category: "Automation · n8n Self-Host",
    readTime: "10 min · JSON & Setup",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/images/pixel_shortcuts.jpg",
    description: "Beginner-friendly guide: cheap n8n self-hosting (Hostinger/Hetzner/Oracle/PC), step-by-step Meta & Google Cloud API setup, Gemini metadata writer, and downloadable workflow JSON templates.",
    summary: "Complete layman step-by-step setup to auto-archive Instagram Reels to Google Drive and schedule them onto YouTube Shorts at fixed IST slots. Includes downloadable Workflow 1 & 2 JSON files, cheap self-hosting comparisons, and live code customizer.",
    keySteps: [
      {
        heading: "1. Install & self-host n8n cheaply (24/7)",
        points: [
          "Test free locally via Docker Desktop or run 24/7 for ~₹350-₹500/mo on Hostinger 1-click KVM, Hetzner + Coolify, or Oracle Always Free ARM.",
          "Include persistent n8n_data volume and Asia/Kolkata timezone so Data Tables and schedules survive restarts."
        ]
      },
      {
        heading: "2. Connect Meta Business & Google Cloud APIs",
        points: [
          "Create 1 Google Cloud project (enable YouTube Data API v3, Drive API, Gmail API), set Audience to 'In production' so logins never expire every 7 days.",
          "Generate a never-expiring Meta System User token with instagram_basic, pages_show_list, pages_read_engagement, and business_management."
        ]
      },
      {
        heading: "3. Import JSON workflows & add Drive Drop + Alerts",
        points: [
          "Create the instagram_videos Data Table, import the downloadable Saver & YouTube Scheduler JSON templates, and customize placeholders.",
          "Add Workflow 3 (Drive Drop for Reels blocked due to licensed music) and Workflow 4 (daily 9 AM email & failure alerts)."
        ]
      }
    ]
  },
  {
    id: "last-ticket-ai-film",
    title: "45s AI Film With 2 Reference Images (HappyWan Prime)",
    category: "AI Film · fal.ai",
    readTime: "7 min · Film & Prompt",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/last-ticket/carousel-cover.png",
    description: "How I made a 45-second animated Rajinikanth tribute (The Last Ticket) using HappyWan Prime on fal.ai with one character sheet, one storyboard, and one prompt for US$3.15 (~₹291).",
    summary: "Complete workflow behind the 'Comment WAN' post: watch the 45s 720p film & 54s carousel walkthrough, inspect fal.ai settings, zoom/download the character sheet & 9-panel storyboard, and copy the full 690-line reusable prompt.",
    keySteps: [
      {
        heading: "1. Logline + Character Sheet + 9-Panel Storyboard",
        points: [
          "Anchor the film on one connecting visual motif (a bus ticket) across one character reference sheet (Image 1) and one storyboard (Image 2).",
          "Keep facial geometry recognizable across all age eras while mapping out locations and lighting."
        ]
      },
      {
        heading: "2. Upload in Order on HappyWan Prime (fal.ai)",
        points: [
          "Open alibaba/happy-wan/prime/reference-to-video on fal.ai, upload the character sheet first and storyboard second.",
          "Specify explicit image roles, timed shots (00:00 to 00:45), audio style (instrumental + SFX, no dialogue), and match UI settings to 720p 16:9 45s Audio On."
        ]
      },
      {
        heading: "3. Review Output & Cost",
        points: [
          "Verify identity consistency, story beat flow, clean hands/motion, and zero unwanted voices before downloading.",
          "Recorded run cost was US$3.15 (~₹291 on 14 Dec 2026) — always inspect fal.ai live estimates before retrying."
        ]
      }
    ]
  },
  {
    id: "wordpress-hardening-playbook",
    title: "WordPress Hardening Playbook (10-Phase Standard)",
    category: "Security · Infrastructure",
    readTime: "14 min · Interactive Playbook",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/images/pixel_opensource.jpg",
    description: "A build-and-operate security standard for WordPress sites that have to survive being found. Covers PHP pinning, uploads PHP execution blocks, 2FA, XML-RPC removal, edge WAF, 3-2-1 backups, custom PHP rules, and incident response.",
    summary: "Interactive 10-phase WordPress security runbook ordered by real-world attack frequency: copy-paste .user.ini, wp-config, uploads .htaccess, security headers, plugin stack, prepared-statement PHP rules, and quarterly verification pass.",
    keySteps: [
      {
        heading: "Phases 0–2: Runtime, Filesystem & Minimal Plugins",
        points: [
          "Pin PHP explicitly (8.3), disable display_errors, enforce least-privilege DB access, and lock wp-config.php (600) + block PHP execution in wp-content/uploads/.",
          "Delete inactive plugins/themes, leftover readme/zip/bak files, and treat Patchstack/Wordfence vuln alerts as same-day action items."
        ]
      },
      {
        heading: "Phases 3–6: Authentication, Surface & Edge WAF",
        points: [
          "Mandate TOTP 2FA + Limit Login Attempts Reloaded (IP + username), kill xmlrpc.php with 403, and filter anonymous REST user enumeration.",
          "Deploy Cloudflare proxy + origin firewalling to Cloudflare IP ranges, and enforce HSTS, nosniff, SAMEORIGIN, and Permissions-Policy headers."
        ]
      },
      {
        heading: "Phases 7–9 & Custom Code: Backups, Monitoring & IR Runbook",
        points: [
          "Run immutable off-site 3-2-1 backups with quarterly staging restore drills, core checksum monitoring, and off-box activity logs.",
          "Secure bespoke PHP in docroot with prepared statements, session_start() before output, and follow the 8-step incident response sequence if compromised."
        ]
      }
    ]
  },
  {
    id: "deepseek-hermes-website-testing",
    title: "Connect DeepSeek Uncensored to Hermes & Test Your Site",
    category: "Website QA · Hermes Agent",
    readTime: "10 min · Video & Prompts",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/deepseek-hermes-website-testing/cover.jpg",
    description: "Beginner guide to connecting DeepSeek Uncensored APIs (Venice, OpenRouter, Experimental AI, TokenRouter) to Hermes Agent, testing your own staging website within strict limits, documenting evidence in website-review.md, and retesting fixes.",
    summary: "Step-by-step staging website review workflow using Hermes Agent + custom OpenAI-compatible APIs (Venice, OpenRouter, Experimental AI, TokenRouter), PowerShell connectivity checks, browser verification, bounded scope builder, ordered QA/security checks, and troubleshooting matrix.",
    keySteps: [
      {
        heading: "1. Understand the 3 parts & prepare staging workspace",
        points: [
          "Pair your chosen model API (e.g. Venice deepseek-v4-1-flash-uncensored) with Hermes Agent and local Chromium browser tools.",
          "Limit your first test to your own staging host, disposable users A and B, and at most 60 HTTP requests / 3 invalid sign-in checks."
        ]
      },
      {
        heading: "2. Install Hermes & verify API + browser tools",
        points: [
          "Verify your provider base URL, API key, and live model ID via PowerShell before adding them in Hermes Desktop Settings.",
          "Run a read-only browser check first to confirm Hermes uses real browser actions rather than guessing."
        ]
      },
      {
        heading: "3. Run ordered checks & review fixes",
        points: [
          "Follow checks A through E: working baseline, auth/session boundaries, user A/B separation, harmless inputs (QA-CHECK-001), and code audit.",
          "Export website-review.md with concrete evidence, patch one issue on a dev branch, and retest F-001 on the updated build."
        ]
      }
    ]
  },
  {
    id: "ai-video-12k",
    title: "₹12,000 Client AI Video Workflow (5-Min Playbook)",
    category: "Client AI Video · ComfyUI",
    readTime: "15 min · Interactive Playbook",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/ai-video-12k/Slide01-Hook.png",
    description: "The pro AI video workflow behind 'I made ₹12,000 editing ONE video'. Commercial licensing guide, ChatGPT JSON shot list prompts, ElevenLabs Starter & Kokoro-82M audio mastering, ComfyUI Wan 2.2 / LTX-2 GPU workflow, and delivery QA checklist.",
    summary: "Complete production blueprint for delivering a client-grade 5-minute AI video: commercial licensing checks, 700-800 word script & shot list prompts, WhisperX timing, image-first ComfyUI rendering, DaVinci Resolve sound mix (-14 LUFS), 10 pro animation principles, and pre-delivery QA.",
    keySteps: [
      {
        heading: "0. Verify commercial licences first",
        points: [
          "ElevenLabs Free plan has no commercial licence; use a Paid Starter plan during generation or Apache 2.0 Kokoro-82M.",
          "Confirm model licences: Wan 2.2 (Apache 2.0), LTX-2 (Community licence), Remotion (free for teams <=3)."
        ]
      },
      {
        heading: "1. Script, JSON shot list & style bible (ChatGPT)",
        points: [
          "Lock a 700-800 word spoken script (140-160 WPM) matching the brief before touching video generation.",
          "Export a structured shotlist.json with a consistent style bible and separate AI video from motion-graphics shots."
        ]
      },
      {
        heading: "2. Master voiceover & WhisperX word timing",
        points: [
          "Generate in 400-900 char chunks, join with FFmpeg, and normalise voice to -16 LUFS.",
          "Run WhisperX to generate captions.srt and lock exact start/end durations in shotlist.json."
        ]
      },
      {
        heading: "3. Image-first GPU visuals in ComfyUI",
        points: [
          "Paint keyframes first, fix errors before animating, then render 3-5s clips with Wan 2.2 or LTX-2.",
          "Conform selects to 1080p unified FPS using FFmpeg before editing."
        ]
      },
      {
        heading: "4. Edit, ducked sound mix, captions & QA",
        points: [
          "Cut on stressed words or action in DaVinci Resolve; duck music -18 to -24 dB under voice.",
          "Deliver watermarked 720p preview first, batch revisions, verify -14 LUFS export, and complete the 9-point QA checklist."
        ]
      }
    ]
  },
  {
    id: "opencore-macos",
    title: "Install macOS on Windows laptop with OpenCore",
    category: "Hardware · Hackintosh",
    readTime: "12 min · Video & Playbook",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/opencore-macos/cover.jpg",
    description: "Install macOS Sonoma or Sequoia on your Windows laptop with OpenCore. Features embedded Techy Druid video walkthrough, USBToolBox Windows port mapping, OpCore Simplify, ProperTree, and BIOS checklist.",
    summary: "Complete step-by-step OpenCore Hackintosh playbook: auto-generate tailored EFIs using OpCore Simplify, map USB ports directly inside Windows with USBToolBox, configure config.plist with ProperTree, format flash drives with Rufus, and follow the verified laptop BIOS checklist.",
    keySteps: [
      {
        heading: "1. Download required tools & runtime",
        points: [
          "Install Python 3.11+ on Windows (ensure 'Add python.exe to PATH' is checked).",
          "Download OpCore Simplify, USBToolBox Windows port mapper, ProperTree, OpenCorePkg, and Rufus."
        ]
      },
      {
        heading: "2. Generate tailored EFI with OpCore Simplify",
        points: [
          "Run OpCore Simplify in Windows to scan your exact CPU, GPU, audio codec, and network hardware.",
          "The script auto-scaffolds clean OpenCore ACPI tables (SSDTs) and drivers without manual guessing."
        ]
      },
      {
        heading: "3. Map USB ports in Windows with USBToolBox",
        points: [
          "Run Windows.exe, press D to discover ports, and plug USB 2.0 & 3.0 drives into every laptop port.",
          "Export UTBMap.kext and copy both UTBMap.kext + USBToolBox.kext into EFI/OC/Kexts to prevent installer crashes."
        ]
      },
      {
        heading: "4. ProperTree clean snapshot & boot-args",
        points: [
          "Open config.plist with ProperTree and press Ctrl+Shift+R for an OC Clean Snapshot.",
          "Add recommended boot-args: -v keepsyms=1 debug=0x100 alcid=1 -wegnoegpu (disables laptop NVIDIA GPU)."
        ]
      },
      {
        heading: "5. Configure laptop BIOS & install macOS",
        points: [
          "Disable Secure Boot, Fast Boot, and CFG Lock; enable UEFI and SATA AHCI mode.",
          "Boot from USB, format internal drive to APFS with GUID Partition Map in Disk Utility, and proceed with macOS install."
        ]
      }
    ]
  },
  {
    id: "ltx-desktop",
    title: "AI videos on PC with LTX Desktop",
    category: "Local AI Video · Open Source",
    readTime: "6 min · App & Prompts",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/ltx-desktop/cover.jpg",
    description: "Create AI videos on your PC with LTX Desktop. If you came here from my Comment LTX Reel, get the app, check your PC hardware, bypass the 8 GB VRAM barrier, and try tested Image-to-Video prompts.",
    summary: "Complete setup and hardware guide for LTX Desktop (Lightricks LTX 2.5 Fast). Run local AI video generation on Windows & Mac, check your PC specs, understand the 8 GB tester patch, and master the built-in multi-track timeline editor.",
    keySteps: [
      {
        heading: "1. Check your PC hardware",
        points: [
          "Official recommendation: Windows 10/11 64-bit, NVIDIA CUDA GPU with 24 GB+ VRAM (32 GB recommended), 64 GB RAM, 100 GB+ SSD.",
          "Nirmal's tested setup: 8 GB VRAM (RTX 4060) works using the custom tester build with Fast Decode enabled by default."
        ]
      },
      {
        heading: "2. Install LTX Desktop & download models",
        points: [
          "Download LTX-Desktop-Setup.exe from official releases or the 8 GB tester build (Google Drive folder).",
          "Sign in to Hugging Face and accept the free model license terms to download LTX 2.5 open weights (~68 GB)."
        ]
      },
      {
        heading: "3. Configure text encoding mode",
        points: [
          "LTX API text encoding: uses free cloud text encoding to save 2-4 GB local VRAM (recommended for 8-12 GB cards).",
          "Local text encoding: downloads an additional local encoder for 100% offline, air-gapped generation."
        ]
      },
      {
        heading: "4. Generate your first 540p test clip",
        points: [
          "Start with Image to Video using a clean reference photograph with a clear subject.",
          "Use tested prompts for animation or realistic motion, starting at 540p 24 fps for 3-5 seconds."
        ]
      },
      {
        heading: "5. Assemble & refine in the multi-track timeline",
        points: [
          "Use Extend to add footage seamlessly before or after your clip without re-rendering from scratch.",
          "Use Retake to selectively regenerate flawed regions, hands, or artifacts."
        ]
      }
    ]
  },
  {
    id: "local-ai-video",
    title: "Make AI films on your 8 GB GPU (Free)",
    category: "Local AI Video · ComfyUI",
    readTime: "8 min · Interactive Guide",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/local-ai-video/samples/chennai-side.jpg",
    description: "Stop paying for Seedance and Higgsfield. The complete local AI video workflow (ComfyUI, LTX-2.5, Krea-2, Qwen-Image, ACE-Step 1.5, FFmpeg + Claude Code) with all links, prompts, and 8 GB VRAM settings.",
    summary: "Complete step-by-step playbook behind the 'Comment FREE' carousel: every tool & model link, tested RTX 4060 8 GB VRAM + 32 GB RAM setup, interactive 13-slide video player, copy-paste Claude Code director prompt, and real production fixes.",
    keySteps: [
      {
        heading: "1. Install the free local stack inside ComfyUI",
        points: [
          "ComfyUI runs every model locally: LTX-2.5 (video + sound), Krea-2 (keyframes), Qwen-Image (fixes), ACE-Step 1.5 (music), and FFmpeg (edit).",
          "Tested on an NVIDIA RTX 4060 laptop (8 GB VRAM), 32 GB system RAM, and ~80 GB free SSD space (~3 min per 3-second shot)."
        ]
      },
      {
        heading: "2. Brief Claude Code & write camera-first prompts",
        points: [
          "Give Claude Code your story idea to generate a numbered shot list with locked character descriptions.",
          "Start every image prompt with camera framing and add '<character> appears only once' to prevent duplicate people."
        ]
      },
      {
        heading: "3. Paint keyframes with Krea-2 & inspect before animating",
        points: [
          "Generate all keyframes (~1 min each) and tile them into STORYBOARD.png to check hands, legs, and consistency.",
          "Fix broken frames with a new seed or Qwen-Image before animating — a bad frame always makes a bad video."
        ]
      },
      {
        heading: "4. Animate gently with LTX-2.5 (euler, img_compression=4)",
        points: [
          "Write slow, simple motion prompts and avoid words like 'truck', 'crane', or 'drone' (LTX draws them literally).",
          "Auto-detect whichever ltx-2.5-video-vae*.safetensors file ComfyUI has installed."
        ]
      },
      {
        heading: "5. Trim, score with ACE-Step 1.5 & master in FFmpeg",
        points: [
          "Cut the last 0.5 seconds of every LTX clip to remove tail glitches.",
          "Layer in an ACE-Step 1.5 score and normalize stereo audio to -14 LUFS / -1.5 dB True Peak."
        ]
      }
    ]
  },
  {
    id: "smart-room",
    title: "Smart room for ₹700 (ESP32-C3)",
    category: "Hardware & Smart Home",
    readTime: "7 min · Build Guide & Prompt",
    updatedDate: "New Interactive Build",
    coverImage: "/assets/smart-room/smart-room-hero.webp",
    description: "I made my room smart for about ₹700 with an ESP32-C3 and 4-channel relay. Control tube lights, curtain light, ceiling fan, and bathroom light via phone and Siri.",
    summary: "Complete DIY smart home guide: ESP32-C3 SuperMini + 4-channel relay build for ~₹700. Includes Antigravity USB bench firmware prompt, GPIO mapping simulator, live/neutral wiring precautions, enclosure gallery, and Apple Home/Siri integration.",
    keySteps: [
      {
        heading: "1. Start with the two boards",
        points: [
          "ESP32-C3 SuperMini (RISC-V 160MHz) runs firmware and handles Wi-Fi.",
          "4-channel relay module provides optocoupler isolation and switches high-voltage loads.",
          "Confirm 3.3V logic compatibility and 5V relay coil supply before connecting."
        ]
      },
      {
        heading: "2. Draft & test firmware with Antigravity",
        points: [
          "Use the master Antigravity prompt to generate USB serial test firmware.",
          "Check GPIO 2 strapping pin behavior: board must not enter download ROM mode on boot.",
          "Verify every channel stays OFF upon power-on reset and reboot."
        ]
      },
      {
        heading: "3. Understand Live vs Neutral paths",
        points: [
          "Relays ONLY break the switched LIVE phase line through COM and Normally Open (NO).",
          "Neutral returns directly to the distribution board and never touches the relay contacts."
        ]
      },
      {
        heading: "4. Fit enclosure & verify safety",
        points: [
          "Enclose high-voltage relay terminals in an insulated acrylic / 3D-printed enclosure.",
          "Maintain at least 6mm creepage between 230V mains and 3.3V/5V DC wiring.",
          "Have a qualified electrician inspect, wire the switchboard, and test breakers."
        ]
      },
      {
        heading: "5. Pair with Apple Home & test Siri",
        points: [
          "Map each channel: Tube Light, Curtain Light, Ceiling Fan, Bathroom Light.",
          "Test voice commands: 'Hey Siri, turn off all lights' or 'Hey Siri, turn on ceiling fan'."
        ]
      }
    ]
  },
  {
    id: "ai-reel-editor",
    title: "Edit Reels with AI coding agent",
    category: "AI Video & Agent",
    readTime: "6 min · Video & Playbook",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/editor-guide/preview-0.jpg",
    description: "The complete workflow behind the 'Comment EDITOR' Reel. From talking-head footage to vertical 1080×1920 MP4 with moving examples, bilingual captions, and synced Foley sound effects.",
    summary: "Step-by-step production playbook to edit vertical video with AI coding agents (Claude Code, Codex, Python, Remotion). Includes interactive video player, master prompt generator, and troubleshooting matrix.",
    keySteps: [
      {
        heading: "1. Collect references with timestamps",
        points: [
          "Record source ranges, hook rhythm, typography, and motion cues from existing high-performing reels.",
          "Use your own footage, words, and branding while borrowing structural pacing."
        ]
      },
      {
        heading: "2. Organize footage & project assets",
        points: [
          "Keep dedicated Raw/, Reference/, Resources/, Work/, and Export/ directories.",
          "Mark usable takes: keep the hook, proof, actionable steps, and one specific CTA."
        ]
      },
      {
        heading: "3. Brief the agent with master prompt",
        points: [
          "Provide exact file paths, two-pass Tamil-to-English translation timing, and mobile safe zones.",
          "Maintain audio hierarchy: speech in front, subtle Foley whooshes and clicks, -15.3 LUFS target."
        ]
      },
      {
        heading: "4. Review, refine, and verify",
        points: [
          "Watch once for narrative flow, once for audio balance, and once on a mobile device.",
          "Check for clipping, rotation metadata, and interface overlay margins before posting."
        ]
      }
    ]
  },
  {
    id: "windows-app-beginner-guide",
    title: "Build your first Windows utility with AI",
    category: "Windows & AI Dev",
    readTime: "5 min read · Interactive",
    updatedDate: "New Interactive Guide",
    coverImage: "/assets/images/pixel_creator_studio_1793867589555.jpg",
    description: "Pick one task you repeat on Windows and build a small utility that saves you a step. Complete with live prompt generator, starter commands, and verification checklist.",
    summary: "A practical, step-by-step playbook to build, verify, and publish standalone Windows tools using AI assistants (Claude, ChatGPT, Cursor, Antigravity) and .NET 10.",
    keySteps: [
      {
        heading: "1. Pick one job for your app",
        points: [
          "Write the problem and the action in one sentence. For example: 'I want to start a 25-minute work session, pause it when interrupted, and resume with the same time left.'",
          "Keep the first version small enough to test in a minute (start, pause, resume, reset, and saved preferences).",
          "Match your idea to an archetype: PC Console (system telemetry), Little Notes (local text), Third Space (focus timer), or Orbit (file automation)."
        ]
      },
      {
        heading: "2. Open and run your starter project",
        points: [
          "Verify .NET 10 SDK with 'dotnet --list-sdks'.",
          "Generate a minimal WPF desktop template: 'dotnet new wpf --name FocusTimer --output .\\src\\FocusTimer --framework net10.0'.",
          "Build and run immediately to ensure the starter window compiles before adding any AI code."
        ]
      },
      {
        heading: "3. Paste the master prompt into your coding assistant",
        points: [
          "Provide a clear problem, first-version constraints (whole-number 1-180m, single timer guard, controllable clock).",
          "Specify local-first storage under %LOCALAPPDATA%\\FocusTimer\\settings.json with fallback defaults.",
          "Instruct the assistant to inspect the baseline project, report files changed, and provide manual check steps."
        ]
      },
      {
        heading: "4. Build in small steps & reproduce bugs",
        points: [
          "Step 1: Core countdown logic with controllable clock mock.",
          "Step 2: Single setting persistence to disk.",
          "Step 3: Connect UI buttons to timer actions.",
          "Step 4: Use the structured bug report template (reproduction steps, expected vs actual result) for clean 1-shot fixes."
        ]
      },
      {
        heading: "5. Verify before sharing",
        points: [
          "Run the 6-point pre-flight checklist: double-start guard, pause/resume time freezing, reset fidelity, zero-stop completion, and restart persistence.",
          "Test offline under an unprivileged standard Windows user account."
        ]
      },
      {
        heading: "6. Publish a self-contained Windows executable",
        points: [
          "Publish standalone x64 binary: 'dotnet publish -c Release -r win-x64 --self-contained true -o .\\artifacts\\win-x64'.",
          "Test the compiled .exe directly, zip the artifacts folder, and test on a secondary Windows PC."
        ]
      }
    ]
  },
  {
    id: "comfyui-fixes",
    title: "ComfyUI fixes",
    category: "AI & Workflows",
    readTime: "3 min read",
    updatedDate: "Updated recently",
    coverImage: "/assets/images/pixel_comfyui.jpg",
    description: "Essential fixes for common VRAM crashes, missing node dependencies, CUDA out of memory errors, and batch optimization.",
    summary: "Stop fighting broken workflows. These 5 quick configuration tweaks resolve 90% of ComfyUI startup and generation bottlenecks.",
    keySteps: [
      {
        heading: "1. VRAM & Model Loading Flags",
        points: [
          "Launch with '--lowvram' or '--medvram-sdxl' depending on your GPU limit.",
          "Enable fp8 weight quantization for SDXL and FLUX models to cut memory footprint in half without noticeable fidelity degradation."
        ]
      },
      {
        heading: "2. Resolving Custom Node Dependency Hell",
        points: [
          "Use ComfyUI-Manager's 'Try Fix' feature to reinstall missing pip dependencies directly into python embedded environment.",
          "When git conflicts arise, delete the node directory inside /custom_nodes/ and git clone the clean upstream repo."
        ]
      },
      {
        heading: "3. Fast Preview & Latent Caching",
        points: [
          "Set preview method to 'taesd' (Tiny AutoEncoder) for near-instant 0-overhead step previews during generation."
        ]
      }
    ]
  },
  {
    id: "free-ai-video-tools",
    title: "Free AI video tools",
    category: "Generative Media",
    readTime: "4 min read",
    updatedDate: "Updated recently",
    coverImage: "/assets/images/pixel_video.jpg",
    description: "Curated open-source and free-tier tools to generate cinema-grade video, character motion, and clean camera pans.",
    summary: "You don't need hundreds of dollars in monthly subscriptions to create stunning AI video. Here is the exact stack I use.",
    keySteps: [
      {
        heading: "1. Top Open-Weights Video Models",
        points: [
          "Wan2.1 & LTX-Video: Open-source video generation models capable of crisp cinematic motion running locally or on inexpensive compute.",
          "CogVideoX-5B: Excellent camera motion consistency and text prompt adherence."
        ]
      },
      {
        heading: "2. Best Free Web Playgrounds",
        points: [
          "Hugging Face Spaces: Zero-credit community hosted demos for instant testing.",
          "Kling & Hailuo free daily allowance tips for commercial-grade B-roll snippets."
        ]
      },
      {
        heading: "3. Camera Prompting Formula",
        points: [
          "Always specify camera trajectory: 'slow dolly zoom in', 'smooth 35mm handheld track', or 'static tripod locked-off shot'."
        ]
      }
    ]
  },
  {
    id: "open-source-alternatives",
    title: "Open-source alternatives",
    category: "Software & Stack",
    readTime: "3 min read",
    updatedDate: "Updated recently",
    coverImage: "/assets/images/pixel_opensource.jpg",
    description: "High-quality, privacy-first, zero-subscription alternatives to bloated and expensive creator software.",
    summary: "Swap expensive monthly licenses for freedom and ownership without sacrificing polish or speed.",
    keySteps: [
      {
        heading: "1. Design & Vector Tools",
        points: [
          "Penpot instead of Figma: browser-based, vector collaborative design with full SVG export and CSS code gen.",
          "Photopea instead of Photoshop: instant browser PSD editing with zero installation."
        ]
      },
      {
        heading: "2. Productivity & Knowledge Management",
        points: [
          "Obsidian / AppFlowy instead of Notion: local-first markdown, unlimited offline speed, complete data ownership."
        ]
      },
      {
        heading: "3. Automation & Webhooks",
        points: [
          "n8n instead of Zapier / Make: self-hostable workflow automation supporting 400+ nodes and unlimited multi-step executions."
        ]
      }
    ]
  },
  {
    id: "iphone-shortcuts",
    title: "iPhone shortcuts",
    category: "Productivity",
    readTime: "2 min read",
    updatedDate: "Updated recently",
    coverImage: "/assets/images/pixel_shortcuts.jpg",
    description: "High-leverage iOS automations for creators: instant voice transcription, Instagram media formatting, and clipboard cleaning.",
    summary: "Turn your phone into a quiet productivity powerhouse with one-tap native iOS shortcuts.",
    keySteps: [
      {
        heading: "1. Instant Voice-to-Text Idea Capture",
        points: [
          "Trigger a shortcut via Action Button or Back Tap: records audio, transcribes with Whisper API/local dictation, and appends into an ideas note."
        ]
      },
      {
        heading: "2. Instagram Bio Aspect-Ratio Crop & Resize",
        points: [
          "Single tap to resize batch images to crisp 1080x1350 (4:5) portrait or 1080x1920 (9:16) with optimized file compression."
        ]
      },
      {
        heading: "3. Clean Tracking URL Stripper",
        points: [
          "Removes ?utm_source, ?fbclid, ?igshid parameters from clipboard links automatically before sharing."
        ]
      }
    ]
  }
];

export const CHANNELS: ChannelItem[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@nirmal",
    platform: "Instagram",
    url: "https://instagram.com",
    metric: "Shorts & Behind-the-scenes",
    description: "Visual experiments, daily AI tips, and design breakdowns."
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "Nirmal / Zenthra Studios",
    platform: "YouTube",
    url: "https://youtube.com",
    metric: "In-depth tutorials & builds",
    description: "Step-by-step guides on building digital products and using modern AI tools."
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Nirmal",
    platform: "LinkedIn",
    url: "https://linkedin.com",
    metric: "Articles & Industry thoughts",
    description: "Case studies, business learnings, and product building strategy."
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@nirmal",
    platform: "GitHub",
    url: "https://github.com",
    metric: "Open-source tools & templates",
    description: "Starter kits, scripts, ComfyUI workflows, and web experiment repositories."
  }
];

export const EXPLORE_ITEMS = [
  {
    id: "work",
    label: "My work",
    subtitle: "Zenthra Studios, digital client work, apps, and video direction.",
    icon: "briefcase",
  },
  {
    id: "about",
    label: "About me",
    subtitle: "Creator, designer, builder from India. My background & philosophy.",
    icon: "user",
  },
  {
    id: "playground",
    label: "Playground",
    subtitle: "Interactive experiments, generative tests, and quick tools.",
    icon: "terminal",
  }
];

export const PLAYGROUND_TOOLS = [
  {
    id: "prompt-cleaner",
    name: "Pixel Prompt Enhancer",
    description: "Transforms rough one-liners into structured prompts with camera angle, lighting, and style parameters.",
    tags: ["Utility", "AI Prompting"]
  },
  {
    id: "store-calc",
    name: "₹0 Stack Cost Calculator",
    description: "Calculate how much you save moving from standard SaaS to modern headless free-tier stacks.",
    tags: ["Calculator", "Commerce"]
  },
  {
    id: "aspect-ratio",
    name: "Social Aspect Ratio Cheat Sheet",
    description: "Pixel-perfect dimensions for Instagram Reels, Stories, Bio covers, and YouTube Thumbnails.",
    tags: ["Reference", "Design"]
  }
];
