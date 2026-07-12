import Image from 'next/image'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

const items = [
  { src: '/images/gallery-drone-factory.png', alt: 'Aerial view of the manufacturing facility', span: 'lg:col-span-2 lg:row-span-2' },
  { src: '/images/gallery-production-line.png', alt: 'Circular weaving loom production line', span: '' },
  { src: '/images/gallery-machinery.png', alt: 'Extrusion machinery producing tape yarn', span: '' },
  { src: '/images/gallery-warehouse.png', alt: 'Warehouse storing finished woven bags', span: '' },
  { src: '/images/gallery-dispatch.png', alt: 'Loading finished goods for dispatch', span: '' },
  { src: '/images/gallery-finished-products.png', alt: 'Stacks of finished printed woven bags', span: 'lg:col-span-2' },
]

export function Gallery() {
  return (
    <section id="factory" className="bg-secondary py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inside Our Factory"
          title="A modern facility built for scale"
          description="Placeholder visuals establish the intended scale and structure. Replace with approved factory photography before launch."
        />

        <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[250px] lg:mt-16 lg:auto-rows-[280px] lg:grid-cols-4 lg:gap-5">
          {items.map((item) => (
            <div
              key={item.src}
              className={cn(
                'group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/15',
                item.span,
              )}
            >
              <Image
                src={item.src || '/placeholder.svg'}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-90" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-sm font-semibold text-white transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                  {item.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
