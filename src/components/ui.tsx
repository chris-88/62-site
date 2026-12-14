import type { ReactNode } from 'react'

// The few shared pieces of layout. Kept here so every section sits on the same
// column, rule and type scale.

const variants = {
  primary: 'bg-sage text-on-sage hover:bg-sage-strong',
  secondary: 'border border-rule-strong text-ink hover:border-ink',
} as const

const sizes = {
  // 48px tall: the hero's two actions.
  large: 'min-h-12 px-5 text-[0.9375rem]',
  // 44px tall: the header, where a phone has least room.
  compact: 'min-h-11 px-3.5 text-[0.875rem] sm:px-4 sm:text-[0.9375rem]',
} as const

/** Class names for a link styled as a button. */
export function button(variant: keyof typeof variants, size: keyof typeof sizes = 'large'): string {
  return `inline-flex items-center justify-center rounded-[3px] font-medium leading-tight transition-colors duration-150 motion-reduce:transition-none ${variants[variant]} ${sizes[size]}`
}

/** The page column. Everything aligns to its left edge. */
export function Column({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[46rem] px-4 min-[22.5rem]:px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}

export function Section({
  id,
  labelledBy,
  children,
}: {
  id: string
  labelledBy: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="scroll-mt-4">
      <Column>
        <div className="border-rule border-t pt-12 pb-16 sm:pt-16 sm:pb-24">{children}</div>
      </Column>
    </section>
  )
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="max-w-[34rem] text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[2.25rem]"
    >
      {children}
    </h2>
  )
}
