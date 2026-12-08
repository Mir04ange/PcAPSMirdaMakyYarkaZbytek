import { FormEvent, useState } from 'react'

type FormErrors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>

export default function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({})
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const nextErrors: FormErrors = {}

    if (!String(formData.get('name') ?? '').trim()) {
      nextErrors.name = 'Zadejte jméno.'
    }

    const email = String(formData.get('email') ?? '').trim()
    if (!email) {
      nextErrors.email = 'Zadejte e-mail.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Zadejte platnou e-mailovou adresu.'
    }

    if (!String(formData.get('message') ?? '').trim()) {
      nextErrors.message = 'Zadejte zprávu.'
    }

    if (!formData.get('consent')) {
      nextErrors.consent = 'Potvrďte souhlas se zpracováním osobních údajů.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      const name = String(formData.get('name') ?? '').trim()
      const phone = String(formData.get('phone') ?? '').trim()
      const company = String(formData.get('company') ?? '').trim()
      const message = String(formData.get('message') ?? '').trim()
      const body = [
        `Jméno: ${name}`,
        `E-mail: ${email}`,
        ...(phone ? [`Telefon: ${phone}`] : []),
        ...(company ? [`Firma: ${company}`] : []),
        '',
        'Zpráva:',
        message,
      ]
        .join('\n')
      const subject = `Poptávka produktu MSI Cubi 5 1M-496EU – ${name}`

      setSent(true)
      window.location.href = `mailto:blemir02@gasos-ro.cz?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    } else {
      setSent(false)
      const firstInvalidFieldName = Object.keys(nextErrors)[0]
      const firstInvalidField = firstInvalidFieldName
        ? form.querySelector<HTMLElement>(`[name="${firstInvalidFieldName}"]`)
        : null
      firstInvalidField?.focus()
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
              Vyplněné údaje se vloží do e-mailu adresovaného na{' '}
              <a className="text-[#ff69b4] underline underline-offset-4" href="mailto:blemir02@gasos-ro.cz">
                blemir02@gasos-ro.cz
              </a>
              . K odeslání je potřeba potvrdit zprávu ve vašem e-mailovém klientovi.
            </p>
          </div>
          <form className="card grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
            <div>
              <label className="form-label" htmlFor="name">Jméno *</label>
              <input className="form-input" id="name" name="name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
              {errors.name && <p className="form-error" id="name-error" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label className="form-label" htmlFor="email">E-mail *</label>
              <input className="form-input" id="email" name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
              {errors.email && <p className="form-error" id="email-error" role="alert">{errors.email}</p>}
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
              <label className="form-label" htmlFor="message">Zpráva *</label>
              <textarea className="form-input min-h-32 resize-y" id="message" name="message" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />
              {errors.message && <p className="form-error" id="message-error" role="alert">{errors.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                <input className="mt-1 h-4 w-4 accent-[#ff1493]" name="consent" type="checkbox" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
                Souhlasím se zpracováním osobních údajů pro účely poptávky.
              </label>
              {errors.consent && <p className="form-error" id="consent-error" role="alert">{errors.consent}</p>}
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="button button-primary">Odeslat poptávku</button>
              {sent && (
                <p className="mt-4 rounded-lg border border-[#ff69b4]/30 bg-[#ff1493]/10 px-4 py-3 text-sm text-[#ff69b4]" role="status">
                  Otevírá se e-mailová aplikace se zprávou pro blemir02@gasos-ro.cz. Zprávu odešlete potvrzením v aplikaci.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
