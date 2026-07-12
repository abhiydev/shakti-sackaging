import Image from 'next/image'
import { Check } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { QuoteTrigger } from '@/components/site/quote-trigger'

const products = [
  { title: 'HDPE Woven Bags', description: 'Durable sacks for demanding material handling and bulk storage applications.', image: '/images/product-hdpe-woven-bags.png' },
  { title: 'PP Woven Bags', description: 'Printed and laminated bag solutions developed around your product and brand needs.', image: '/images/product-pp-woven-bags.png' },
  { title: 'HDPE Fabric Rolls', description: 'Versatile woven roll material for tailored conversion and packaging workflows.', image: '/images/product-hdpe-fabric-rolls.png' },
  { title: 'Stretch Film', description: 'Pallet and unit-load wrapping material for stable, protected movement.', image: '/images/product-stretch-film.png' },
]

export function Products() {
  return <section id="products" className="bg-background py-20 sm:py-24 lg:py-32"><div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Product range" title="Packaging options built around your operation" description="Explore a demo range of industrial packaging formats, with specifications and availability to be confirmed during a consultation." /><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">{products.map((product) => <article key={product.title} className="group flex min-h-[510px] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/10"><div className="relative aspect-[4/3] overflow-hidden bg-secondary"><Image src={product.image} alt={`${product.title} demo product visual`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" /></div><div className="flex flex-1 flex-col p-6"><h3 className="text-xl font-bold tracking-tight text-primary">{product.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{product.description}</p><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-primary/70"><Check className="h-4 w-4 text-accent" /> Specification-led consultation</div><QuoteTrigger product={product.title} className="mt-auto h-12 w-full rounded-xl bg-accent text-sm font-semibold text-accent-foreground hover:bg-accent/90">Get quote</QuoteTrigger></div></article>)}</div></div></section>
}
