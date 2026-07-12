'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuoteTriggerProps {
  product?: string
  children?: React.ReactNode
  className?: string
  variant?: 'default' | 'outline'
}

export function QuoteTrigger({ product, children = 'Request a Quote', className, variant = 'default' }: QuoteTriggerProps) {
  return (
    <Button type="button" variant={variant} className={className} onClick={() => window.dispatchEvent(new CustomEvent('open-quote', { detail: { product } }))}>
      {children}<ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  )
}
