import { Link } from '@tanstack/react-router'
import { useMemo } from 'react'
import { useBookStore } from '../store/bookStore'
import { Badge, Button, Panel, Stars } from '../components/ui'

export default function Home() {
  const vault = useBookStore((s) => s.vault)

  const stats = useMemo(() => {
    const total = vault.length
    const totalRead = vault.filter((b) => b.isRead).length
    const avg = total ? vault.reduce((s, b) => s + b.rating, 0) / total : 0
    const byGenre = new Map<string, number>()
    for (const b of vault) byGenre.set(b.genre, (byGenre.get(b.genre) ?? 0) + 1)
    const topGenre = [...byGenre.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
    return { total, totalRead, avg, topGenre, genres: byGenre.size }
  }, [vault])

  return (
    <div className="space-y-8">
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <Badge className="border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-100">
            Personal Library Dashboard
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Your <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">beautiful</span>{' '}
            book vault.
          </h1>
          <p className="max-w-xl text-pretty text-slate-300">
            You have {stats.total} books in your vault, {stats.totalRead} are marked as
            Read.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/browse">
              <Button>Browse catalog</Button>
            </Link>
            <Link to="/vault">
              <Button variant="secondary">Open my vault</Button>
            </Link>
          </div>
        </div>

        <Panel className="relative overflow-hidden p-6">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-violet-500/30 to-fuchsia-500/10 blur-2xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 blur-2xl" />

          <div className="relative space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Vault snapshot</h2>
              <Badge>{new Date().toLocaleDateString()}</Badge>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label="Books saved" value={stats.total} accent="from-violet-500 to-fuchsia-500" />
              <Stat label="Books read" value={stats.totalRead} accent="from-emerald-500 to-cyan-500" />
              <Stat label="Avg rating" value={stats.avg ? stats.avg.toFixed(1) : '—'} accent="from-amber-500 to-rose-500" />
              <Stat label="Genres" value={stats.genres} accent="from-cyan-500 to-blue-500" />
              <Stat label="Top genre" value={stats.topGenre ?? '—'} accent="from-indigo-500 to-violet-500" />
            </div>

            <Panel className="p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-slate-200">Reading score</div>
                <Stars value={stats.avg} />
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                  style={{ width: `${Math.min(100, (stats.avg / 5) * 100)}%` }}
                />
              </div>
              <div className="mt-2 text-xs text-slate-400">
                Based on your vault’s average rating.
              </div>
            </Panel>
          </div>
        </Panel>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Feature
          title="Vibrant UI"
          body="Gradient cards, glass panels, and smooth hover states."
          icon="✨"
        />
        <Feature
          title="Fast browsing"
          body="Search + filter the catalog in real time."
          icon="🔎"
        />
        <Feature
          title="Persistent vault"
          body="Your saved books stay stored with Zustand + localStorage."
          icon="💾"
        />
      </section>
    </div>
  )
}

function Stat(props: { label: string; value: React.ReactNode; accent: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-slate-400">{props.label}</div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="text-2xl font-semibold">{props.value}</div>
        <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${props.accent} opacity-80 shadow-lg`} />
      </div>
    </div>
  )
}

function Feature(props: { title: string; body: string; icon: string }) {
  return (
    <Panel className="p-6">
      <div className="flex items-start gap-3">
        <div className="animate-floaty flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-xl shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
          {props.icon}
        </div>
        <div className="space-y-1">
          <div className="font-semibold">{props.title}</div>
          <div className="text-sm text-slate-300">{props.body}</div>
        </div>
      </div>
    </Panel>
  )
}
