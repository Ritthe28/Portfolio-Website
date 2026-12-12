import { useState } from 'react'

export default function Contact() {
  const [result, setResult] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    setSending(true)
    setResult('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '6e277c9c-f45f-46d8-bc20-5bab1d177e7d',
          subject: 'New Submission from Web3Forms',
          botcheck: '',
          ...fields,
        }),
      })
      const data = await response.json()
      if (data.success) {
        form.reset()
        setResult('Your message was sent.')
      } else {
        setResult('Your message could not be sent. Please try again.')
      }
    } catch {
      setResult('Could not reach the contact service. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="Contact" className="border-t border-line bg-[#202633] text-white">
      <div className="page-width grid gap-8 py-12 sm:grid-cols-2 lg:py-20">
        <div>
          <h2 className="text-3xl tracking-tight sm:text-5xl">Let’s get in touch.</h2>
          <a className="mt-4 inline-block break-all text-[#d9edcb] hover:underline" href="mailto:rohitritthe11@gmail.com">rohitritthe11@gmail.com <span aria-hidden="true">↗</span></a>
        </div>
        <form className="grid justify-items-start gap-3.5 [&>label]:w-full [&>.grid]:w-full [&_.text-muted]:text-slate-300" onSubmit={handleSubmit}>
          <div className="grid gap-3 min-[401px]:grid-cols-2">
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          </div>
          <label>Phone <span className="font-normal text-muted">(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
          <label>Message<textarea name="message" rows="4" required /></label>
          <button className="button btn-primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button>
          {result && <p role="status">{result}</p>}
        </form>
      </div>
    </section>
  )
}
