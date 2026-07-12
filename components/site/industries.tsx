import {
  Wheat,
  Building2,
  Sprout,
  Warehouse,
  Wind,
  FlaskConical,
  UtensilsCrossed,
  Shirt,
  Factory,
} from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const industries = [
  { label: 'Agriculture', icon: Wheat },
  { label: 'Cement', icon: Building2 },
  { label: 'Fertilizer', icon: Sprout },
  { label: 'Rice Mills', icon: Warehouse },
  { label: 'Flour Mills', icon: Wind },
  { label: 'Chemical Industry', icon: FlaskConical },
  { label: 'Food Packaging', icon: UtensilsCrossed },
  { label: 'Textile Industry', icon: Shirt },
  { label: 'Industrial Manufacturing', icon: Factory },
]

export function Industries() {
  return (
    <section id="industries" className="bg-secondary py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Packaging solutions for every sector"
          description="From farm produce to heavy industrials, our woven packaging is engineered for the demands of diverse Indian industries."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {industries.map((industry) => (
            <div
              key={industry.label}
              className="group flex min-h-28 items-center gap-5 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <industry.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold text-primary">{industry.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
