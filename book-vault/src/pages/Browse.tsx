import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ALL_GENRES, CATALOG } from '../data/catalog'
import { useBookStore } from '../store/bookStore'
import { Badge, Button, Input, Panel, Select, Stars } from '../components/ui'
import { cn } from '../lib/cn'

export default function Browse() {
  const addToVault = useBookStore((s) => s.addToVault)
  const hasBook = useBookStore((s) => s.hasBook)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState<string>('All')

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CATALOG.filter((b) => {
      const matchesQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        (b.author ?? '').toLowerCase().includes(q)
      const matchesGenre = genre === 'All' || b.genre === genre
      return matchesQ && matchesGenre
    })
  }, [query, genre])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <Badge className="border-cyan-500/20 bg-cyan-500/10 text-cyan-100">
            Browse Catalog
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Find your next read</h1>
          <p className="text-sm text-slate-300">
            Search titles/authors and add books to your vault.
          </p>
        </div>
        <Link to="/vault">
          <Button variant="secondary">Go to Vault</Button>
        </Link>
      </div>

      <Panel className="p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or author…"
            />
          </div>
          <div className="relative">
            <Select value={genre} onChange={(e) => setGenre(e.target.value)}>
              <option value="All">All genres</option>
              {ALL_GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </Select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white/40">
              ▾
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b) => {
          const inVault = hasBook(b.id)
          return (
            <Panel key={b.id} className="group relative overflow-hidden">
              <div
                className={cn(
                  'absolute inset-0 opacity-20 blur-2xl transition group-hover:opacity-30',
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
                    variant={inVault ? 'secondary' : 'primary'}
                    onClick={() => addToVault(b)}
                    disabled={inVault}
                  >
                    {inVault ? 'In Vault' : 'Add to Vault'}
                  </Button>
                </div>
              </div>
            </Panel>
          )
        })}
      </div>

      {items.length === 0 ? (
        <Panel className="p-8 text-center">
          <div className="text-lg font-semibold">No results</div>
          <div className="mt-1 text-sm text-slate-300">
            Try a different search term or genre.
          </div>
          <div className="mt-4 flex justify-center">
            <Button variant="secondary" onClick={() => (setQuery(''), setGenre('All'))}>
              Reset filters
            </Button>
          </div>
        </Panel>
      ) : null}
    </div>
  )
}