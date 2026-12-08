import { FormEvent, useState } from 'react'

type SubmissionStatus = 'idle' | 'sending' | 'sent' | 'error'

const mailServiceEndpoint = 'https://formsubmit.co/ajax/blemir02@gasos-ro.cz'

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionStatus>('idle')
  const [submissionError, setSubmissionError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const payload = Object.fromEntries(formData.entries())
    delete payload.consent
    payload._replyto = String(formData.get('email') ?? '')
    payload._subject = `Poptávka produktu MSI Cubi 5 1M-496EU – ${name}`
    payload._template = 'table'

    setStatus('sending')
    setSubmissionError('')

    try {
      const response = await fetch(mailServiceEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result: unknown = await response.json()
      const success =
        typeof result === 'object' &&
        result !== null &&
        'success' in result &&
        (result.success === true || result.success === 'true' || result.success === 'success')

      if (!response.ok || !success) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'message' in result &&
          typeof result.message === 'string'
            ? result.message
            : 'Služba e-mail nepřijala. Zkuste to prosím později.'
        throw new Error(message)
      }

      form.reset()
      setStatus('sent')
    } catch (error) {
      setStatus('error')
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'E-mail se nepodařilo odeslat. Zkontrolujte připojení a zkuste to znovu.',
      )
    }
  }

  return (
    <section id="kontakt" className="scroll-mt-20 py-20">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="eyebrow">Poptávka</p>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Kontakt a poptávka</h2>
            <p className="mt-5 max-w-md leading-7 text-slate-400">
              Vyplňte formulář a odešlete jej. Zpráva se pošle na{' '}
              <a className="text-[#ff69b4] underline underline-offset-4" href="mailto:blemir02@gasos-ro.cz">
                blemir02@gasos-ro.cz
              </a>
              {' '}přes zabezpečenou formulářovou službu. E-mailovou aplikaci není potřeba otevírat.
            </p>
          </div>
          <form className="card grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
            <div className="form-trap" aria-hidden="true">
              <label htmlFor="website">Nevyplňujte toto pole</label>
              <input id="website" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label className="form-label" htmlFor="name">Jméno</label>
              <input className="form-input" id="name" name="name" type="text" autoComplete="name" />
            </div>
            <div>
              <label className="form-label" htmlFor="email">E-mail</label>
              <input className="form-input" id="email" name="email" type="email" autoComplete="email" />
            </div>
            <div>
              <label className="form-label" htmlFor="phone">Telefon</label>
              <input className="form-input" id="phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div>
              <label className="form-label" htmlFor="company">Firma</label>
              <input className="form-input" id="company" name="company" type="text" autoComplete="organization" />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="message">Zpráva</label>
              <textarea className="form-input min-h-32 resize-y" id="message" name="message" />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                <input className="mt-1 h-4 w-4 accent-[#ff1493]" name="consent" type="checkbox" />
                Souhlasím se zpracováním osobních údajů pro vyřízení poptávky prostřednictvím formulářové služby FormSubmit.
              </label>
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="button button-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Odesílám…' : 'Odeslat poptávku'}
              </button>
              {status === 'sent' && (
                <p className="mt-4 rounded-lg border border-[#ff69b4]/30 bg-[#ff1493]/10 px-4 py-3 text-sm text-[#ff69b4]" role="status">
                  Poptávka byla úspěšně odeslána. Děkujeme.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 rounded-lg border border-[#ff69b4]/30 bg-[#ff1493]/10 px-4 py-3 text-sm text-[#ff69b4]" role="alert">
                  {submissionError} Můžete napsat přímo na{' '}
                  <a className="font-bold underline underline-offset-2" href="mailto:blemir02@gasos-ro.cz">
                    blemir02@gasos-ro.cz
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
