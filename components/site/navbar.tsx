'use client'

import { useState } from 'react'
import { Menu, X, Package } from 'lucide-react'
import { navLinks, site } from '@/lib/site'
import Image from 'next/image'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Package className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-primary">{site.name}</span>
            <span className="hidden text-xs font-medium text-muted-foreground sm:block">
              Industrial Woven Packaging
            </span>
          </span>
        </a> */}

        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label={`${site.name} home`}
        >
          <Image
            src="/shakti-logo.png"
            alt={site.name}
            width={180}
            height={60}
            priority
            className="h-11 w-auto object-contain lg:h-12"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="#quote" className="inline-flex h-11 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90">Request a Quote</a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-foreground/90 hover:bg-secondary"
              >
                {link.label}
              </a>
            ))}
            <a href="#quote" onClick={() => setOpen(false)} className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-xl bg-accent font-semibold text-accent-foreground transition hover:bg-accent/90">Request a Quote</a>
          </nav>
        </div>
      )}
    </header>
  )
}
