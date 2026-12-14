import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type ChapterHeadingProps = {
  id: string
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'center' | 'left'
}

export function ChapterHeading({ id, eyebrow, title, lead, align = 'center' }: ChapterHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
      )}
    >
      <p className="text-base font-semibold text-silver md:text-lg">{eyebrow}</p>
      <h2
        id={id}
        className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance md:text-6xl"
      >
        {title}
      </h2>
      {lead ? (
        <p className="max-w-2xl text-lg leading-relaxed text-silver text-pretty md:text-xl">{lead}</p>
      ) : null}
    </Reveal>
  )
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
          <Check className="mt-1 size-4 shrink-0 text-link" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Benefit({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-1.5 border-t border-border pt-5', className)}>
      <p className="text-xs font-semibold tracking-wide text-link uppercase">Manfaat bagi pengguna</p>
      <p className="leading-relaxed text-foreground text-pretty">{children}</p>
    </div>
  )
}
