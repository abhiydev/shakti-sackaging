import { MessageCircle, Phone } from 'lucide-react'
import { site } from '@/lib/site'

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-5">
      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#22c35e] text-white shadow-lg shadow-black/20 transition hover:scale-105 sm:h-14 sm:w-14"><MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" /></a>
      <a href={site.phoneHref} aria-label="Call us" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-black/20 transition hover:scale-105 sm:h-14 sm:w-14"><Phone className="h-5 w-5 sm:h-6 sm:w-6" /></a>


      <button type="button" tabindex="0" data-slot="button" class="group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0 [&amp;_svg:not([class*='size-'])]:size-4 [a]:hover:bg-primary/80 gap-1.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 h-12 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-lg shadow-black/20 hover:bg-accent/90">Get quote<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right h-4 w-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></button>

    </div>
  )
}
