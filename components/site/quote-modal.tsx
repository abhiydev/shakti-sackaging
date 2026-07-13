'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const products = ['HDPE Woven Bags', 'PP Woven Bags', 'HDPE Fabric Rolls', 'Stretch Film', 'Other / Not sure yet']

export function QuoteModal() {
  const [open, setOpen] = useState(false)
  const [product, setProduct] = useState('')
  const [submitted, setSubmitted] = useState(false)
  useEffect(() => {
    const handler = (event: Event) => { const detail = (event as CustomEvent<{ product?: string }>).detail; setProduct(detail?.product ?? ''); setSubmitted(false); setOpen(true) }
    window.addEventListener('open-quote', handler)
    return () => window.removeEventListener('open-quote', handler)
  }, [])
  useEffect(() => {
    if (!open) return
    const escape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/55 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <button className="absolute inset-0 cursor-default" aria-label="Close quote form" onClick={() => setOpen(false)} />
      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-2xl bg-background p-5 shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:p-8">
        <button onClick={() => setOpen(false)} aria-label="Close" className="sticky float-right -mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-background text-muted-foreground hover:bg-secondary hover:text-primary"><X className="h-5 w-5" /></button>
        {submitted ? <div className="flex min-h-80 flex-col items-center justify-center text-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent"><CheckCircle2 className="h-8 w-8" /></span><h2 id="quote-title" className="mt-6 text-2xl font-bold text-primary">Quote request captured</h2><p className="mt-3 max-w-sm text-muted-foreground">This is a demo form. Connect it to your preferred email or CRM workflow when business details are available.</p><Button className="mt-8 h-12 rounded-xl bg-primary px-6" onClick={() => setOpen(false)}>Close</Button></div> : <><p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">Demo enquiry form</p><h2 id="quote-title" className="mt-2 text-3xl font-bold tracking-tight text-primary">Request a tailored quote</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Share your requirement and we&apos;ll prepare a tailored packaging recommendation. Form delivery is intentionally disabled for this preview.</p><form className="mt-7 grid gap-4 sm:grid-cols-2" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><Field label="Name" required /><Field label="Company" required /><Field label="Phone" type="tel" required /><Field label="Email" type="email" required /><label className="grid gap-2 text-sm font-semibold text-primary"><span>Product</span><select value={product} onChange={(e) => setProduct(e.target.value)} required className="h-12 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"><option value="" disabled>Select a product</option>{products.map((item) => <option key={item}>{item}</option>)}</select></label><Field label="Quantity" placeholder="e.g. 10,000 bags" required /><label className="grid gap-2 text-sm font-semibold text-primary sm:col-span-2"><span>Message <span className="font-normal text-muted-foreground">(optional)</span></span><textarea rows={3} placeholder="Tell us about size, material, printing, or delivery" className="rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" /></label><div className="mt-2 flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-end"><Button type="button" variant="outline" className="h-12 rounded-xl" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" className="h-12 rounded-xl bg-accent px-6 font-semibold hover:bg-accent/90">Submit demo request</Button></div></form></>}
      </div>
    </div>
  )
}

function Field({ label, type = 'text', placeholder, required = false }: { label: string; type?: string; placeholder?: string; required?: boolean }) {
  return <label className="grid gap-2 text-sm font-semibold text-primary"><span>{label}</span><input type={type} required={required} placeholder={placeholder} className="h-12 rounded-xl border border-border bg-background px-3 text-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" /></label>
}
