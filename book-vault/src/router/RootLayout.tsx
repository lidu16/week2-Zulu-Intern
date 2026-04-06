import React from 'react'
import { Link, Outlet } from '@tanstack/react-router'

export function RootLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[34rem] w-[34rem] rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-xl px-2 py-1 text-lg font-semibold tracking-tight hover:bg-white/5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
              <span className="text-xl">📚</span>
            </span>
            <span className="bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              Book Vault
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/browse">Browse</NavLink>
            <NavLink to="/vault">Vault</NavLink>
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-4 py-10">
        <Outlet />
      </main>
    </div>
  )
}

function NavLink(props: { to: '/' | '/browse' | '/vault'; children: React.ReactNode }) {
  return (
    <Link
      to={props.to}
      activeProps={{
        className:
          'bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)]',
      }}
      inactiveProps={{
        className: 'text-slate-300 hover:bg-white/5 hover:text-white',
      }}
      className="rounded-xl px-3 py-2 text-sm font-medium transition"
    >
      {props.children}
    </Link>
  )
}

