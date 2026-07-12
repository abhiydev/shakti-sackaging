'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
        <CheckCircle2 className="h-8 w-8 text-accent" aria-hidden="true" />
        <p className="text-sm font-semibold text-white">Thank you!</p>
        <p className="text-xs text-white/60">
          Demo submission recorded. Connect this form to your preferred email or CRM workflow.
        </p>
      </div>
    )
  }

  const fieldClass =
    'w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/30'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="inq-name" className="sr-only">
          Your name
        </label>
        <input id="inq-name" name="name" required placeholder="Your name" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="inq-phone" className="sr-only">
          Phone number
        </label>
        <input
          id="inq-phone"
          name="phone"
          type="tel"
          required
          placeholder="Phone number"
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="inq-message" className="sr-only">
          Requirement details
        </label>
        <textarea
          id="inq-message"
          name="message"
          rows={3}
          placeholder="Tell us your requirement (product, quantity)"
          className={fieldClass}
        />
      </div>
      <Button
        type="submit"
        className="w-full rounded-xl bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Inquiry
      </Button>
    </form>
  )
}
