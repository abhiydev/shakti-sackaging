import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  invert?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  invert = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-accent">
        <span className="h-px w-6 bg-accent" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          'mt-4 text-balance text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl',
          invert ? 'text-white' : 'text-primary',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-pretty text-base leading-7 sm:text-lg sm:leading-8',
            invert ? 'text-white/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
