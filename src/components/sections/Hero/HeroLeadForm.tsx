import { ArrowRight } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { hero } from './hero.config'

// Only an approved service that has saved the request may return 'persisted'.
export interface DemoRequestService {
  privacyNotice: string
  submit: (email: string) => Promise<'persisted' | 'invalid' | 'rateLimited' | 'failed'>
  scheduleMeeting?: (email: string) => void
}

const copy = hero.form
type FormState = 'idle' | 'sending' | 'confirmed' | keyof typeof copy.feedback

export function HeroLeadForm({ service }: { service?: DemoRequestService }) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const sending = state === 'sending'
  const invalid = state === 'missing' || state === 'invalid'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending || !input.current) return

    if (!input.current.validity.valid) {
      setState(input.current.validity.valueMissing ? 'missing' : 'invalid')
      input.current.focus()
      return
    }
    if (!service) {
      setState('disconnected')
      return
    }

    setState('sending')
    try {
      const result = await service.submit(email.trim())
      if (result === 'persisted') {
        setState('confirmed')
      } else if (result === 'invalid') {
        setState('invalid')
        input.current?.focus()
      } else {
        setState(result === 'rateLimited' ? 'rateLimited' : 'failed')
      }
    } catch {
      setState('failed')
    }
  }

  if (state === 'confirmed') {
    return (
      <div>
        <p tabIndex={-1} ref={(message) => message?.focus()}>
          {copy.success}
        </p>
        {service?.scheduleMeeting && (
          <button
            type="button"
            className="min-h-11 font-medium text-light underline underline-offset-4"
            onClick={() => service.scheduleMeeting?.(email.trim())}
          >
            {copy.schedule}
          </button>
        )}
      </div>
    )
  }

  const feedback = state === 'idle' || state === 'sending' ? null : copy.feedback[state]
  return (
    <form noValidate onSubmit={submit}>
      <div className="flex flex-col gap-3 sm:flex-row" aria-busy={sending}>
        <label className="sr-only" htmlFor={id}>
          {copy.label}
        </label>
        <input
          ref={input}
          id={id}
          type="email"
          name="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          readOnly={sending}
          value={email}
          placeholder={copy.placeholder}
          aria-invalid={invalid}
          aria-describedby={`${id}-feedback`}
          onChange={(event) => {
            setEmail(event.target.value)
            setState('idle')
          }}
          className="h-13 min-w-0 grow rounded-control border border-light bg-light px-5 text-base text-dark placeholder:text-secondary aria-invalid:ring-2 aria-invalid:ring-dark"
        />
        <button
          type="submit"
          disabled={sending}
          className="group demo-action min-h-13 min-w-0 shrink-0 border border-light/50 bg-dark px-4 sm:min-w-40 sm:px-6 disabled:cursor-wait"
        >
          {sending ? copy.sending : copy.submit}
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </button>
      </div>
      <p
        id={`${id}-feedback`}
        role="status"
        aria-atomic="true"
        className="mt-3 min-h-10 text-sm text-balance text-light sm:min-h-5"
      >
        {sending ? copy.sending : (feedback ?? service?.privacyNotice ?? copy.unavailable)}
      </p>
    </form>
  )
}
