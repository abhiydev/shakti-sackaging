import {
  Boxes,
  Layers,
  Grid3x3,
  Combine,
  Printer,
  Scissors,
  SearchCheck,
  PackageCheck,
  Truck,
} from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'

const steps = [
  { label: 'Raw Material', icon: Boxes },
  { label: 'Extrusion', icon: Layers },
  { label: 'Weaving', icon: Grid3x3 },
  { label: 'Lamination', icon: Combine },
  { label: 'Printing', icon: Printer },
  { label: 'Stitching', icon: Scissors },
  { label: 'Quality Inspection', icon: SearchCheck },
  { label: 'Packaging', icon: PackageCheck },
  { label: 'Dispatch', icon: Truck },
]

export function Process() {
  return (
    <section id="process" className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Manufacturing Process"
          title="A precision-controlled production journey"
          description="Every bag passes through nine tightly monitored stages, ensuring consistent strength, print quality, and reliability."
        />

        <div className="relative mt-12 rounded-2xl border border-border bg-secondary/55 p-6 sm:p-8 lg:mt-16 lg:p-10">
          <span
            className="absolute left-16 right-16 top-[4.9rem] hidden h-px bg-primary/15 lg:block"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-9 lg:gap-x-3">
            {steps.map((step, index) => (
              <li key={step.label} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-primary shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent sm:h-20 sm:w-20">
                  <step.icon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground ring-4 ring-secondary">
                    {index + 1}
                  </span>
                </div>
                <span className="mt-4 text-sm font-semibold leading-snug text-primary">
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
