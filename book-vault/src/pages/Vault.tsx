import { Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Button, Input, Panel, Select, Stars, Badge } from '../components/ui'
import { cn } from '../lib/cn'
import { useBookStore } from '../store/bookStore'

type SortMode = 'recent' | 'title' | 'rating'

export default function Vault() {
  const vault = useBookStore((s) => s.vault)
  const removeFromVault = useBookStore((s) => s.removeFromVault)
  const toggleRead = useBookStore((s) => s.toggleRead)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortMode>('recent')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = vault.filter((b) => {
      if (!q) return true
      return (
        b.title.toLowerCase().includes(q) ||
        (b.author ?? '').toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q)
      )
    })

    if (sort === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title))
    }
    if (sort === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating)
    }
    return list
  }, [vault, query, sort])

  const avg = useMemo(() => {
    if (vault.length === 0) return 0
    return vault.reduce((s, b) => s + b.rating, 0) / vault.length
  }, [vault])

  const totalRead = useMemo(() => vault.filter((b) => b.isRead).length, [vault])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <Badge className="border-violet-500/20 bg-violet-500/10 text-violet-100">
            My Vault
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Your saved books</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span>
              <span className="font-semibold text-slate-100">{vault.length}</span> saved
            </span>
            <span className="text-white/20">•</span>
            <span>
              <span className="font-semibold text-slate-100">{totalRead}</span> read
            </span>
            <span className="text-white/20">•</span>
            <span className="inline-flex items-center gap-2">
              Avg rating <Stars value={avg} />
            </span>
          </div>
        </div>
        <Link to="/browse">
          <Button variant="secondary">Add more books</Button>
        </Link>
      </div>

      <Panel className="p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your vault…"
            />
          </div>
          <div className="relative">
            <Select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
              <option value="recent">Sort: Recently added</option>
              <option value="title">Sort: Title</option>
              <option value="rating">Sort: Rating</option>
            </Select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/40">
              ▾
            </div>
          </div>
        </div>
      </Panel>

      {vault.length === 0 ? (
        <Panel className="p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl">
            📦
          </div>
          <div className="mt-4 text-xl font-semibold">Your vault is empty</div>
          <div className="mt-1 text-sm text-slate-300">
            Browse the catalog and start saving your favorites.
          </div>
          <div className="mt-5 flex justify-center">
            <Link to="/browse">
              <Button>Browse catalog</Button>
            </Link>
          </div>
        </Panel>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <Panel key={b.id} className="group relative overflow-hidden">
              <div
                className={cn(
                  'absolute inset-0 opacity-15 blur-2xl transition group-hover:opacity-25',
                  `bg-gradient-to-br ${b.coverGradient ?? 'from-violet-500 to-fuchsia-500'}`,
                )}
              />
              <div className="relative space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-lg font-semibold leading-tight">{b.title}</div>
                    <div className="text-sm text-slate-300">
                      {b.author ? b.author : '—'}
                      {b.year ? <span className="text-slate-500"> · {b.year}</span> : null}
                    </div>
                  </div>
                  <Badge className="border-white/10 bg-white/5">{b.genre}</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-300">Rating</div>
                  <Stars value={b.rating} />
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    className="w-full"
                    variant={b.isRead ? 'secondary' : 'primary'}
                    onClick={() => toggleRead(b.id)}
                  >
                    {b.isRead ? 'Mark as Unread' : 'Mark as Read'}
                  </Button>
                  <Button
                    className="w-full"
                    variant="danger"
                    onClick={() => removeFromVault(b.id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      )}

      {vault.length > 0 && filtered.length === 0 ? (
        <Panel className="p-8 text-center">
          <div className="text-lg font-semibold">No matches</div>
          <div className="mt-1 text-sm text-slate-300">
            Try a different search term.
          </div>
          <div className="mt-4 flex justify-center">
            <Button variant="secondary" onClick={() => setQuery('')}>
              Clear search
            </Button>
          </div>
        </Panel>
      ) : null}
    </div>
  )
}
