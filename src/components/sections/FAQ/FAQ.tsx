import { Minus, Plus } from 'lucide-react'
import { Container } from '../../ui/Container'
import { questions } from './questions'

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-light py-[clamp(4rem,9vw,9rem)] text-dark [overflow-wrap:anywhere]"
    >
      <Container>
        <div className="grid items-start gap-9 lg:grid-cols-[2fr_3fr] lg:gap-[6%]">
          <h2
            id="faq-heading"
            className="max-w-[16ch] font-display text-[clamp(2.125rem,4vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.04em] text-balance"
          >
            Frequently asked questions
          </h2>
          <div className="divide-y divide-gray-light border-y border-gray-light">
            {questions.map(({ question, answer }, index) => (
              <details key={question} open={index === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg leading-snug font-semibold tracking-tight transition-colors group-open:text-primary hover:text-primary focus-visible:outline-primary sm:py-6 sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="text-pretty">{question}</span>
                  <Plus aria-hidden="true" className="shrink-0 text-primary group-open:hidden" />
                  <Minus aria-hidden="true" className="hidden shrink-0 group-open:block" />
                </summary>
                <div className="max-w-[64ch] space-y-4 pb-6 leading-relaxed text-dark/75 sm:pr-10 sm:text-lg">
                  {answer.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
