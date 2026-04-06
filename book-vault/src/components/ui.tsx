import React from 'react'
import { cn } from '../lib/cn'

export function Panel(props: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur',
        props.className,
      )}
    >
      {props.children}
    </div>
  )
}

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md'
  },
) {
  const { className, variant = 'primary', size = 'md', ...rest } = props
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/60 disabled:pointer-events-none disabled:opacity-50'
  const sizes =
    size === 'sm' ? 'px-3 py-2 text-sm' : 'px-4 py-2.5 text-sm'
  const variants =
    variant === 'primary'
      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/15 hover:brightness-110'
      : variant === 'secondary'
        ? 'bg-white/10 text-white hover:bg-white/15'
        : variant === 'danger'
          ? 'bg-rose-500/90 text-white hover:bg-rose-500'
          : 'bg-transparent text-slate-200 hover:bg-white/10'

  return <button className={cn(base, sizes, variants, className)} {...rest} />
}

export function Badge(props: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200',
        props.className,
      )}
    >
      {props.children}
    </span>
  )
}

export function Input(
  props: React.InputHTMLAttributes<HTMLInputElement> & { className?: string },
) {
  const { className, ...rest } = props
  return (
    <input
      className={cn(
        'h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-slate-100 placeholder:text-slate-400 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] outline-none transition focus:border-fuchsia-400/40 focus:ring-2 focus:ring-fuchsia-400/20',
        className,
      )}
      {...rest}
    />
  )
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement> & { className?: string },
) {
  const { className, ...rest } = props
  return (
    <select
      className={cn(
        'h-11 w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-slate-100 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] outline-none transition focus:border-fuchsia-400/40 focus:ring-2 focus:ring-fuchsia-400/20',
        className,
      )}
      {...rest}
    />
  )
}

export function Stars(props: { value: number; className?: string }) {
  const full = Math.max(0, Math.min(5, Math.round(props.value)))
  return (
    <span className={cn('inline-flex items-center gap-1', props.className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < full ? 'text-amber-300' : 'text-white/20'}>
          ★
        </span>
      ))}
    </span>
  )
}

