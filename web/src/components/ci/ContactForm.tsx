import { useState, type FormEvent } from 'react'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
type Status = 'idle' | 'sending' | 'success' | 'error'

const field =
  'w-full rounded-md border border-[color-mix(in_srgb,currentColor_25%,transparent)] bg-transparent px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary,#64ffda)] disabled:opacity-50'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const configured = Boolean(ENDPOINT)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!ENDPOINT) return
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) { setStatus('success'); return } // bot: pretend success
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const disabled = !configured || status === 'sending'
  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-describedby="contact-status">
      <div className="grid gap-1">
        <label htmlFor="cf-name" className="text-sm font-medium">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required disabled={disabled} className={field} />
      </div>
      <div className="grid gap-1">
        <label htmlFor="cf-email" className="text-sm font-medium">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required disabled={disabled} className={field} />
      </div>
      <div className="grid gap-1">
        <label htmlFor="cf-message" className="text-sm font-medium">Message</label>
        <textarea id="cf-message" name="message" rows={5} required disabled={disabled} className={field} />
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px' }}>
        <label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button
        type="submit"
        disabled={disabled}
        className="inline-flex w-fit items-center rounded-md border border-[var(--primary,#64ffda)] px-5 py-2 text-sm font-medium text-[var(--primary,#64ffda)] transition-colors hover:bg-[color-mix(in_srgb,var(--primary,#64ffda)_12%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p id="contact-status" role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
        {!configured && 'The contact form is not configured yet. Please use the email or LinkedIn links instead.'}
        {status === 'success' && 'Thanks! Your message was sent.'}
        {status === 'error' && 'Something went wrong sending your message. Please try again or email me directly.'}
      </p>
    </form>
  )
}
