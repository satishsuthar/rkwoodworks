import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { FAQS } from "../lib/content";

export default function FAQ() {
  return (
    <section
      data-testid="faq-section"
      className="relative py-24 md:py-32 bg-background"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="overline mb-4">Common Questions</p>
            <h2 className="font-serif text-4xl md:text-5xl text-ink-primary leading-[1.05] tracking-tight">
              Considered answers.
            </h2>
            <p className="mt-6 text-ink-secondary text-sm leading-relaxed">
              Couldn't find it? Send your question with your enquiry — we
              respond personally.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion
              type="single"
              collapsible
              className="w-full"
              data-testid="faq-accordion"
            >
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-surfaceElevated"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left font-serif text-xl md:text-2xl text-ink-primary py-6 hover:text-brand hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-ink-secondary text-base leading-relaxed pb-6 pr-8">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
