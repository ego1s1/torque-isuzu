import { useEffect, useRef, useState } from 'react'

export default function ContactSection() {
  const [status, setStatus] = useState({ ok: false, message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState({ visible: false, ok: false, message: '' })
  const startRef = useRef('')
  const honeypotRef = useRef('')

  useEffect(() => {
    startRef.current = String(Date.now())
  }, [])

  useEffect(() => {
    if (!toast.visible) return
    const t = setTimeout(() => setToast({ visible: false, ok: false, message: '' }), 2000)
    return () => clearTimeout(t)
  }, [toast.visible])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setStatus({ ok: false, message: '' })
    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: formData.get('name')?.toString().trim() || '',
      email: formData.get('email')?.toString().trim() || '',
      phone: formData.get('phone')?.toString().trim() || '',
      message: formData.get('message')?.toString().trim() || '',
      website: formData.get('website')?.toString().trim() || '',
      startTime: formData.get('startTime')?.toString().trim() || ''
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      const data = await res.json()
      if (res.ok) {
        setStatus({ ok: true, message: 'Thanks, we will contact you soon.' })
        setToast({ visible: true, ok: true, message: 'Message sent' })
        form.reset()
        startRef.current = String(Date.now())
      } else {
        setStatus({ ok: false, message: data?.error || 'Submission failed.' })
        setToast({ visible: true, ok: false, message: data?.error || 'Submission failed' })
      }
    } catch (err) {
      setStatus({ ok: false, message: 'Network error. Try again.' })
      setToast({ visible: true, ok: false, message: 'Network error. Try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-900">Contact Us</h2>
          <p className="text-gray-600 mt-2">Have a question or want a test drive? Send us a message.</p>
        </div>
        <form onSubmit={handleSubmit} className="relative bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-lg">
          {toast.visible ? (
            <div aria-live="polite" className="absolute top-4 right-4">
              <div className={(toast.ok ? 'bg-green-600' : 'bg-red-600') + ' text-white px-4 py-2 rounded-md shadow-md transition-opacity duration-300'}>
                {toast.message}
              </div>
            </div>
          ) : null}
            <input type="text" name="website" defaultValue="" tabIndex="-1" autoComplete="off" className="hidden" ref={honeypotRef} />
            <input type="text" name="startTime" defaultValue={startRef.current} readOnly className="hidden" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Name</label>
                <input name="name" required minLength={2} maxLength={100} className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-isuzu-red" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Email <span className="text-red-600">*</span></label>
                <input name="email" type="email" required className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-isuzu-red" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-1">Phone <span className="text-red-600">*</span></label>
                <input name="phone" type="tel" required pattern="[0-9+\-() ]{7,20}" className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-isuzu-red" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-1">Message</label>
                <textarea name="message" rows={5} required minLength={10} maxLength={1000} className="w-full rounded-md border border-gray-300 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-isuzu-red" />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? 'Submitting...' : 'Send Message'}
              </button>
              {status.message && !toast.visible ? (
                <span className={(status.ok ? 'text-green-600' : 'text-red-600') + ' text-sm self-center'}>{status.message}</span>
              ) : null}
            </div>
          </form>
      </div>
    </section>
  )
}
