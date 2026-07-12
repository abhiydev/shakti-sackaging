import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/site/section-heading'
const faqs = [
  ['What is the Minimum Order Quantity (MOQ)?', 'Minimum order quantities can be confirmed here once the product scope, print requirement, and order volume are available.'],
  ['Do you offer custom printing and branding?', 'Use this space to outline verified printing capabilities, artwork requirements, and approval process.'],
  ['What is the typical delivery timeline?', 'Add delivery guidance based on confirmed specifications, production planning, and destination.'],
  ['Do you ship across India?', 'Shipping regions and logistics terms can be confirmed here once service coverage is defined.'],
  ['Can products be customized?', 'List the supported materials, sizes, finishing options, and consultation approach once verified.'],
]
export function Faq() { return <section id="faq" className="bg-background py-20 sm:py-24 lg:py-32"><div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"><SectionHeading eyebrow="Frequently asked questions" title="Helpful answers, ready for verification" description="This FAQ framework is ready to be filled with approved product and service information." /><div className="mx-auto mt-12 max-w-3xl lg:mt-16"><Accordion className="w-full">{faqs.map(([question, answer], index) => <AccordionItem key={question} value={`item-${index}`} className="mb-3 rounded-xl border border-border bg-card px-5 last:mb-0"><AccordionTrigger className="py-5 text-left text-base font-semibold text-primary hover:no-underline">{question}</AccordionTrigger><AccordionContent className="pb-5 text-base leading-7 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></div></section> }
