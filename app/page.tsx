'use client'

import { useState, useEffect } from 'react'

const phases = [
  { id: 'phase-1', label: 'Phase 1: YouTube Engine', status: 'done', emoji: '✅' },
  { id: 'phase-2', label: 'Phase 2: Instagram Engine', status: 'pending', emoji: '⏳' },
  { id: 'phase-3', label: 'Phase 3: AI Analysis', status: 'pending', emoji: '⏳' },
  { id: 'phase-4', label: 'Phase 4: TikTok', status: 'pending', emoji: '⏳' },
  { id: 'phase-5', label: 'Phase 5: Watchlist', status: 'pending', emoji: '⏳' },
  { id: 'phase-6', label: 'Phase 6: Script Gen', status: 'pending', emoji: '⏳' },
  { id: 'phase-7', label: 'Phase 7: Dashboard', status: 'pending', emoji: '⏳' },
]

const toc = [
  { id: 'vision', label: 'Vision & Problem' },
  { id: 'competitor', label: 'Competitor Analysis' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'constraints', label: 'Technical Constraints' },
  { id: 'schemas', label: 'Data Schemas' },
  { id: 'phase-1', label: 'Phase 1: YouTube Engine' },
  { id: 'phase-2', label: 'Phase 2: Instagram Engine' },
  { id: 'phase-3', label: 'Phase 3: AI Analysis' },
  { id: 'phase-4', label: 'Phase 4: TikTok' },
  { id: 'phase-5', label: 'Phase 5: Watchlist' },
  { id: 'phase-6', label: 'Phase 6: Script Gen' },
  { id: 'phase-7', label: 'Phase 7: Dashboard' },
  { id: 'risks', label: 'Risk Register' },
  { id: 'metrics', label: 'Success Metrics' },
]

function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-800 my-4">
      {title && (
        <div className="bg-gray-800/50 px-4 py-2 text-xs text-gray-400 font-mono border-b border-gray-800">
          {title}
        </div>
      )}
      <pre className="bg-[#111827] p-4 overflow-x-auto">
        <code className="text-sm text-gray-300 font-mono leading-relaxed">{children}</code>
      </pre>
    </div>
  )
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto my-6 rounded-lg border border-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-800/50">
            {headers.map((h, i) => (
              <th key={i} className="text-left px-4 py-3 text-gray-300 font-semibold whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-gray-800/50 hover:bg-gray-800/20">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-gray-400 whitespace-nowrap">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'green' | 'yellow' | 'red' }) {
  const colors = {
    default: 'bg-gray-800 text-gray-300',
    green: 'bg-green-900/50 text-green-400 border border-green-800',
    yellow: 'bg-yellow-900/50 text-yellow-400 border border-yellow-800',
    red: 'bg-red-900/50 text-red-400 border border-red-800',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[variant]}`}>
      {children}
    </span>
  )
}

export default function PRDPage() {
  const [activeSection, setActiveSection] = useState('vision')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    toc.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">📡</span>
            <Badge variant="green">Phase 1 Complete</Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            ContentRadar
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-6">
            DIY Viral Content Intelligence — Free Alternative to Sandcastles.ai
          </p>
          <p className="text-lg text-green-400 font-mono">
            "Find what&apos;s going viral, understand why, create your own version — for $0/mo."
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 text-sm">Python 3.11+</span>
            <span className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 text-sm">yt-dlp</span>
            <span className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 text-sm">Groq Whisper</span>
            <span className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 text-sm">Claude AI</span>
            <span className="px-3 py-1 rounded-lg bg-gray-800 text-gray-300 text-sm">Google Sheets</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar TOC - desktop */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen overflow-y-auto py-8 px-4 border-r border-gray-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">On this page</p>
          <nav className="space-y-1">
            {toc.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`block text-sm py-1.5 px-3 rounded-md transition-colors border-l-2 ${
                  activeSection === id
                    ? 'text-green-400 border-green-400 bg-green-900/10'
                    : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-gray-600'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-gray-800">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Phase Status</p>
            {phases.map(({ id, label, emoji }) => (
              <div key={id} className="flex items-center gap-2 text-xs text-gray-500 py-1">
                <span>{emoji}</span>
                <span>{label.replace(/Phase \d: /, '')}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-6 md:px-12 py-12 space-y-16">
          
          {/* Vision */}
          <section id="vision">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">01</span> Vision & Problem
            </h2>
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">The Problem</h3>
              <p className="text-gray-400 leading-relaxed">
                Creators and marketers need to find <strong className="text-white">outlier content</strong> — videos that dramatically outperform a channel&apos;s average — to reverse-engineer what works. <strong className="text-white">Sandcastles.ai charges $39–499/mo</strong> for this. Most creators can&apos;t justify the cost.
              </p>
            </div>
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">The Vision</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                <strong className="text-green-400">ContentRadar</strong> is a free, self-hosted CLI tool that:
              </p>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start gap-2"><span className="text-green-400 mt-1">→</span> Scans YouTube, Instagram, and TikTok for outlier content</li>
                <li className="flex items-start gap-2"><span className="text-green-400 mt-1">→</span> Transcribes and AI-analyzes hooks, storytelling, CTAs, and style</li>
                <li className="flex items-start gap-2"><span className="text-green-400 mt-1">→</span> Generates new scripts based on proven patterns</li>
                <li className="flex items-start gap-2"><span className="text-green-400 mt-1">→</span> Outputs everything to Google Sheets for easy sharing</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-white mb-4">Cost Comparison</h3>
            <Table
              headers={['Capability', 'Sandcastles.ai', 'ContentRadar']}
              rows={[
                ['YouTube outlier detection', '✅ ($39/mo+)', '✅ (free, yt-dlp)'],
                ['Instagram scanning', '✅ ($99/mo+)', '✅ (~$5/mo, Apify)'],
                ['TikTok scanning', '✅ ($99/mo+)', '✅ (~$5/mo, Apify)'],
                ['AI transcription', '✅ (included)', '✅ (free, Groq Whisper)'],
                ['AI analysis', '✅ (included)', '✅ (free, Claude)'],
                ['Script generation', '✅ ($199/mo+)', '✅ (free, Claude)'],
                ['Dashboard', '✅ (web app)', '📋 Google Sheets'],
                ['Monthly cost', '$39–499', '$0–5'],
              ]}
            />
          </section>

          {/* Competitor */}
          <section id="competitor">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">02</span> Competitor Analysis
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-2">Sandcastles.ai</h3>
                <p className="text-gray-500 text-sm mb-3">Primary competitor</p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><strong className="text-gray-300">Pricing:</strong> $39–$499/mo</li>
                  <li><strong className="text-gray-300">Users:</strong> ~22,000</li>
                  <li><strong className="text-gray-300">Founded by:</strong> Kallaway (#100DaysOfCode)</li>
                  <li><strong className="text-gray-300">Core feature:</strong> Outlier Score = views ÷ avg</li>
                  <li><strong className="text-gray-300">Strength:</strong> Polished UI, one-click analysis</li>
                  <li><strong className="text-gray-300">Weakness:</strong> Expensive, closed, no API</li>
                </ul>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-6 border border-green-900/50">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Our Moat</h3>
                <p className="text-gray-500 text-sm mb-3">Why ContentRadar wins</p>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2"><span className="text-green-400">🆓</span> Free & self-hosted — no vendor lock-in</li>
                  <li className="flex items-start gap-2"><span className="text-green-400">⌨️</span> CLI-first — scriptable, composable, cron-friendly</li>
                  <li className="flex items-start gap-2"><span className="text-green-400">🔓</span> Open analysis — Claude prompts visible & tweakable</li>
                  <li className="flex items-start gap-2"><span className="text-green-400">📊</span> Google Sheets output — zero learning curve</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Architecture */}
          <section id="architecture">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">03</span> Architecture
            </h2>
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 mb-6">
              <h3 className="text-lg font-semibold text-white mb-4">Data Flow Pipeline</h3>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {[
                  { step: 'Channel URL', color: 'bg-blue-900/50 text-blue-400 border-blue-800' },
                  { step: 'Fetch Metadata', color: 'bg-purple-900/50 text-purple-400 border-purple-800' },
                  { step: 'Calculate Avg', color: 'bg-purple-900/50 text-purple-400 border-purple-800' },
                  { step: 'Outlier Score', color: 'bg-yellow-900/50 text-yellow-400 border-yellow-800' },
                  { step: 'Filter ≥ 3.0x', color: 'bg-yellow-900/50 text-yellow-400 border-yellow-800' },
                  { step: 'Download Audio', color: 'bg-orange-900/50 text-orange-400 border-orange-800' },
                  { step: 'Transcribe', color: 'bg-orange-900/50 text-orange-400 border-orange-800' },
                  { step: 'AI Analysis', color: 'bg-red-900/50 text-red-400 border-red-800' },
                  { step: 'Output', color: 'bg-green-900/50 text-green-400 border-green-800' },
                ].map(({ step, color }, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`px-3 py-1.5 rounded-lg border ${color}`}>{step}</span>
                    {i < 8 && <span className="text-gray-600">→</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Sources', items: ['YouTube (yt-dlp)', 'Instagram (Apify)', 'TikTok (Apify)'], icon: '📡' },
                { title: 'Analysis', items: ['Groq Whisper (transcription)', 'Claude AI (analysis)', 'Pattern extraction'], icon: '🧠' },
                { title: 'Output', items: ['Google Sheets', 'JSON / CSV', 'Telegram alerts'], icon: '📊' },
              ].map(({ title, items, icon }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{icon}</span>
                    <h4 className="font-semibold text-white">{title}</h4>
                  </div>
                  <ul className="space-y-1.5 text-sm text-gray-400">
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-green-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-gray-900/50 rounded-xl p-5 border border-gray-800">
              <h4 className="font-semibold text-white mb-2">Runtime</h4>
              <p className="text-sm text-gray-400">
                GCP e2-medium · 4GB RAM · Python 3.11+ · SQLite · Cost: $0–5/mo
              </p>
            </div>
          </section>

          {/* Constraints */}
          <section id="constraints">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">04</span> Technical Constraints
            </h2>
            <Table
              headers={['Constraint', 'Detail', 'Mitigation']}
              rows={[
                ['RAM (4GB)', 'GCP e2-medium total', 'Python + SQLite. Sequential processing.'],
                ['yt-dlp rate limits', 'YouTube may throttle', '2-5s delays. Rotate user agents.'],
                ['Apify free tier', '$5/mo (~30 runs)', 'Batch requests. Cache aggressively.'],
                ['Groq Whisper', '20 req/min free', 'Queue transcriptions. Outliers only.'],
                ['Claude via OpenClaw', 'Depends on credits', 'Batch. Cache. Outliers only.'],
                ['Disk (~20GB)', 'Limited storage', 'Auto-delete audio after transcription.'],
              ]}
            />
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-4">Tech Stack</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Runtime', value: 'Python 3.11+' },
                  { label: 'Data Store', value: 'SQLite + JSON' },
                  { label: 'YouTube', value: 'yt-dlp' },
                  { label: 'IG/TikTok', value: 'Apify' },
                  { label: 'Transcription', value: 'Groq Whisper' },
                  { label: 'AI Analysis', value: 'Claude (OpenClaw)' },
                  { label: 'Output', value: 'Google Sheets' },
                  { label: 'Dashboard', value: 'Next.js (Phase 7)' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-900/50 rounded-lg p-3 border border-gray-800">
                    <p className="text-xs text-gray-500 mb-1">{label}</p>
                    <p className="text-sm font-medium text-gray-300">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Schemas */}
          <section id="schemas">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">05</span> Data Schemas
            </h2>
            <div className="space-y-6">
              {[
                { name: 'Channel', fields: ['id, platform, handle, name', 'subscriber_count, video_count', 'avg_views_30d / 90d / all', 'last_scraped, watchlist, tags'] },
                { name: 'Video/Post', fields: ['id, platform, channel_id, title, url', 'views, likes, comments, engagement_rate', 'outlier_score (30d / 90d / all)', 'analysis_status, transcript_path'] },
                { name: 'Transcript', fields: ['video_id, language, duration', 'segments[] with timestamps', 'full_text, word_count', 'model: whisper-large-v3'] },
                { name: 'Analysis', fields: ['hook (text, type, strength, pattern)', 'storytelling (structure, arc, pacing)', 'CTA (type, placement, effectiveness)', 'retention_signals, key_takeaways'] },
              ].map(({ name, fields }) => (
                <div key={name} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h3 className="text-lg font-semibold text-white mb-3">{name} Schema</h3>
                  <ul className="space-y-1.5 text-sm text-gray-400">
                    {fields.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-400 font-mono text-xs mt-0.5">→</span>
                        <code className="text-gray-300 bg-gray-800 px-1.5 py-0.5 rounded text-xs">{f}</code>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Phase 1 */}
          <section id="phase-1">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">06</span> Phase 1: YouTube Outlier Engine
              </h2>
              <Badge variant="green">✅ Complete</Badge>
            </div>
            <p className="text-gray-400 mb-6 text-lg">
              Scan any YouTube channel, calculate outlier scores, and surface content that dramatically outperforms the channel&apos;s average.
            </p>
            
            <h3 className="text-xl font-semibold text-white mb-4">CLI Usage</h3>
            <CodeBlock title="Terminal">{`# Basic scan
python3 -m contentradar scan youtube --channel @MrBeast

# With options
python3 -m contentradar scan youtube --channel @MrBeast \\
  --limit 100 --threshold 2.5 --window 90 --method median

# Multiple channels
python3 -m contentradar scan youtube \\
  --channel @MrBeast --channel @mkbhd --threshold 3.0

# Quick view (terminal only)
python3 -m contentradar scan youtube --channel @MrBeast --quick`}</CodeBlock>

            <h3 className="text-xl font-semibold text-white mb-4 mt-8">Sample Output</h3>
            <CodeBlock title="Terminal Output">{`📡 ContentRadar — YouTube Outlier Scan
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Channel: @MrBeast (MrBeast)
Videos scanned: 50 (last 90 days)
Channel average: 85,000,000 views
Method: mean | Threshold: 3.0x

🏆 OUTLIERS FOUND: 4

 #  Score   Views         Title
 1  5.2x    442,000,000   "I Spent 50 Hours Buried Alive"
 2  4.1x    348,500,000   "$1 vs $1,000,000 Hotel Room"
 3  3.8x    323,000,000   "Would You Swim With Sharks..."
 4  3.1x    263,500,000   "I Built 100 Wells in Africa"`}</CodeBlock>

            <h3 className="text-xl font-semibold text-white mb-4 mt-8">Core Components</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'Channel Metadata Fetcher', desc: 'yt-dlp wrapper for video metadata. Extracts id, title, views, date, duration, likes, comments.' },
                { title: 'Outlier Score Calculator', desc: 'outlier_score = views / avg_views. Supports mean/median, time-window filtering (30d/90d/all).' },
                { title: 'Output: Table / JSON / CSV', desc: 'Rich terminal tables, JSON export, CSV export. --output flag controls format.' },
                { title: 'Google Sheets Integration', desc: 'Service account auth, batch writes, dedup by video ID, formatted outlier scores.' },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h4 className="font-semibold text-green-400 mb-2">{title}</h4>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Phase 2 */}
          <section id="phase-2">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">07</span> Phase 2: Instagram Engine
              </h2>
              <Badge variant="yellow">Pending</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              Extend outlier detection to Instagram Reels and posts using Apify free tier. Same outlier math, same output pipeline.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: 'Apify Scraper', desc: 'Scrape posts, reels, carousels via Apify actor. Normalize to ContentRadar schema.' },
                { title: 'IG Outlier Scoring', desc: 'Engagement-based (likes + comments) + views-based for Reels. Takes the higher score.' },
                { title: 'Budget Tracker', desc: 'Track Apify free tier ($5/mo). Warn before exceeding. --force to override.' },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h4 className="font-semibold text-white mb-2">{title}</h4>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Phase 3 */}
          <section id="phase-3">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">08</span> Phase 3: AI Analysis Pipeline
              </h2>
              <Badge variant="yellow">Pending</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              The core intelligence layer. Download audio → Transcribe with Groq Whisper → Analyze with Claude → Structured insights.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: '🎵 Audio Downloader', desc: 'yt-dlp audio-only extraction. MP3 format, 50MB max. Auto-cleanup after transcription.' },
                { title: '🎤 Groq Whisper', desc: 'Free transcription with timestamps. 20 req/min. Verbose JSON output. Auto-caching.' },
                { title: '🧠 Claude Analysis', desc: 'Hook analysis, storytelling structure, CTA scoring, retention signals, replication notes.' },
                { title: '🔄 Pipeline Orchestrator', desc: 'Full pipeline with caching, progress tracking, graceful failures, batch processing.' },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h4 className="font-semibold text-white mb-2">{title}</h4>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-green-900/10 rounded-xl p-5 border border-green-900/30">
              <h4 className="font-semibold text-green-400 mb-2">Analysis Output Includes</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-gray-400">
                <div>📌 Hook type & strength (1-10)</div>
                <div>📖 Story structure & arc</div>
                <div>📣 CTA type & placement</div>
                <div>🔄 Pattern interrupt count</div>
                <div>❓ Curiosity gap count</div>
                <div>📝 Replication notes</div>
              </div>
            </div>
          </section>

          {/* Phase 4 */}
          <section id="phase-4">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">09</span> Phase 4: TikTok Support
              </h2>
              <Badge variant="yellow">Pending</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              Third platform via Apify. Includes shares in engagement calc (TikTok-specific). Auto-detect platform from URL.
            </p>
            <CodeBlock title="Terminal">{`# Auto-detect platform from URL
contentradar scan "https://tiktok.com/@khaby.lame"

# Multi-platform scan
contentradar scan \\
  "https://youtube.com/@MrBeast" \\
  "https://instagram.com/garyvee" \\
  "https://tiktok.com/@khaby.lame" \\
  --threshold 3.0`}</CodeBlock>
          </section>

          {/* Phase 5 */}
          <section id="phase-5">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">10</span> Phase 5: Watchlist & Scheduling
              </h2>
              <Badge variant="yellow">Pending</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              Track channels, auto-scan on schedule, diff detection (new outliers only), Telegram notifications.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: 'Watchlist Manager', desc: 'Add/remove/edit channels. Per-channel thresholds, frequency, tags.' },
                { title: 'Cron Scheduler', desc: 'Auto-install system cron. Daily/weekly. Lock file prevents concurrent runs.' },
                { title: 'Diff Detection', desc: 'SQLite tracks seen outliers. Only reports NEW ones since last scan.' },
                { title: 'Notifications', desc: 'Telegram alerts when new outliers found. Max 5 per notification, rest in Sheets.' },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h4 className="font-semibold text-white mb-2">{title}</h4>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Phase 6 */}
          <section id="phase-6">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">11</span> Phase 6: Script Generator
              </h2>
              <Badge variant="yellow">Pending</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              Extract patterns from outlier analyses → Generate new scripts in your style using Claude Opus.
            </p>
            <CodeBlock title="Terminal">{`contentradar generate \\
  --topic "Why most developers quit after 6 months" \\
  --patterns-from youtube/@MrBeast \\
  --style "casual, energetic, lots of cuts" \\
  --duration 8min \\
  --variations 3`}</CodeBlock>
          </section>

          {/* Phase 7 */}
          <section id="phase-7">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-green-400">12</span> Phase 7: Dashboard
              </h2>
              <Badge variant="yellow">Optional</Badge>
            </div>
            <p className="text-gray-400 mb-6">
              Lightweight Next.js web UI. Outlier browser, analysis viewer, watchlist manager, script generator UI.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {['/ → Dashboard', '/outliers → Browser', '/outliers/:id → Detail', '/watchlist → Manager', '/patterns → Insights', '/generate → Scripts'].map((route) => (
                <div key={route} className="bg-gray-900/50 rounded-lg p-3 border border-gray-800 text-gray-400 font-mono text-xs">
                  {route}
                </div>
              ))}
            </div>
          </section>

          {/* Risks */}
          <section id="risks">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">13</span> Risk Register
            </h2>
            <Table
              headers={['Risk', 'Likelihood', 'Impact', 'Mitigation']}
              rows={[
                ['YouTube blocks yt-dlp', 'Medium', 'High', 'Keep updated. Use cookies. Fallback to API.'],
                ['Apify free tier runs out', 'Medium', 'Medium', 'Budget tracker. Cache. Reduce frequency.'],
                ['Groq rate limits', 'Low', 'Medium', 'Queue. Off-peak processing. Local fallback.'],
                ['Claude costs spike', 'Low', 'Medium', 'Sonnet for analysis, Opus for scripts only.'],
                ['RAM exceeded (4GB)', 'Medium', 'High', 'Sequential processing. No concurrent scraping.'],
                ['Scraper breaks', 'High', 'Medium', 'Pin actor versions. Fallback actors.'],
              ]}
            />
          </section>

          {/* Metrics */}
          <section id="metrics">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-green-400">14</span> Success Metrics
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Phase 1 (MVP)',
                  items: ['Scan 10 channels in < 30 min', 'Correctly ID top 3 outliers per channel', 'Output matches manual calculation', 'Google Sheet populated'],
                },
                {
                  title: 'Phase 3 (Intelligence)',
                  items: ['Full pipeline < 5 min per video', 'Quality matches Sandcastles.ai', 'Hook type correct 80%+', 'Replication notes actionable'],
                },
                {
                  title: 'Phase 5 (Automation)',
                  items: ['Weekly scans run 4+ weeks unattended', 'Diff catches 100% new outliers', 'Telegram alerts < 5 min', 'Zero dupes in Sheets'],
                },
                {
                  title: 'Overall',
                  items: ['Monthly cost: $0–5', 'RAM usage: < 2GB', 'Replaces 80% of Sandcastles.ai at 0% cost'],
                },
              ].map(({ title, items }) => (
                <div key={title} className="bg-gray-900/50 rounded-xl p-5 border border-gray-800">
                  <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-400 mt-0.5">☐</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="pt-12 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              ContentRadar PRD v1.0 · February 2026
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Built by Divy · Powered by Mohana 🔥
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
