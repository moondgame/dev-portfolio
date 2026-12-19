import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { SectionSlide } from './SectionSlide'
import { contactData, siteConfig } from '../data/profile'
import type { ToastMessage } from './ToastContainer'

interface ContactSectionProps {
  onNotify: (toast: Omit<ToastMessage, 'id'>) => void
}

interface FormState {
  name: string
  email: string
  topic: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string }

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    topic: contactData.form.topics[0] ?? 'General Collaboration',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ type: 'idle' })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const validateForm = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {}
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter at least 2 characters.'
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.'
    }
    return nextErrors
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitStatus({ type: 'idle' })

    const validationErrors = validateForm(formState)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          email: formState.email.trim(),
          _subject: `[Portfolio] ${formState.topic} — ${formState.name.trim()}`,
          topic: formState.topic,
          message: formState.message.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      setFormState({
        name: '',
        email: '',
        topic: contactData.form.topics[0] ?? 'General Collaboration',
        message: '',
      })
      setSubmitStatus({
        type: 'success',
        text: contactData.form.successToastDescription,
      })
      onNotify({
        title: contactData.form.successToastTitle,
        description: contactData.form.successToastDescription,
        variant: 'success',
      })
    } catch {
      setSubmitStatus({
        type: 'error',
        text: contactData.form.errorToastDescription,
      })
      onNotify({
        title: contactData.form.errorToastTitle,
        description: contactData.form.errorToastDescription,
        variant: 'info',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = siteConfig.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopiedEmail(true)
    onNotify({
      title: 'Email copied to clipboard',
      description: `${siteConfig.email} is ready to paste.`,
      variant: 'info',
    })
    window.setTimeout(() => setCopiedEmail(false), 2200)
  }

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `[Portfolio] ${formState.topic}`
  )}&body=${encodeURIComponent(formState.message)}`

  return (
    <SectionSlide id="contact" accent="cyan" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-widest text-[#06B6D4]">
            {contactData.sectionTag}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {contactData.sectionTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {contactData.sectionSubtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Direct Email & Info */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#27272A] bg-[#121216] p-6 lg:col-span-5 sm:p-8">
            <div className="space-y-5">
              <div className="rounded-xl border border-[#27272A] bg-[#09090B] p-5">
                <span className="font-mono text-[11px] tracking-wider text-zinc-400">
                  {contactData.directEmailLabel}
                </span>
                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-zinc-100 sm:text-base">
                  <Mail className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span className="truncate font-mono">{siteConfig.email}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#06B6D4]/50 bg-[#06B6D4]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#06B6D4] transition-colors hover:border-[#06B6D4] hover:bg-[#06B6D4]/20"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{contactData.copiedButtonLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>{contactData.copyButtonLabel}</span>
                      </>
                    )}
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#121216] px-3.5 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Email App</span>
                  </a>
                </div>
              </div>

              <div className="space-y-3 text-sm text-zinc-300">
                <div className="flex items-center gap-3 rounded-xl border border-[#27272A] bg-[#09090B]/80 px-4 py-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#6366F1]" />
                  <span>{siteConfig.location}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-[#27272A] bg-[#09090B]/80 px-4 py-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                  <span className="font-mono text-xs">{contactData.responseNote}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#27272A] pt-5">
              <p className="font-mono text-[11px] tracking-wider text-zinc-400">PROFILES</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[#06B6D4]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={siteConfig.socials.linktree}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#09090B] px-3.5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:border-[#06B6D4]/50 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#6366F1]" />
                  <span>Linktree</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#27272A] bg-[#121216] p-6 lg:col-span-7 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium text-zinc-200"
                >
                  {contactData.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(event) => {
                    setFormState((prev) => ({ ...prev, name: event.target.value }))
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  placeholder={contactData.form.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-[#09090B] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:outline-none ${
                    errors.name
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-[#27272A] focus:border-[#06B6D4]'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 font-mono text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium text-zinc-200"
                >
                  {contactData.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(event) => {
                    setFormState((prev) => ({ ...prev, email: event.target.value }))
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                  placeholder={contactData.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-[#09090B] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:outline-none ${
                    errors.email
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-[#27272A] focus:border-[#06B6D4]'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 font-mono text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-topic"
                className="block font-mono text-xs font-medium text-zinc-200"
              >
                {contactData.form.topicLabel}
              </label>
              <select
                id="contact-topic"
                value={formState.topic}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, topic: event.target.value }))
                }
                className="mt-2 w-full rounded-xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm text-zinc-100 transition-colors focus:border-[#06B6D4] focus:outline-none"
              >
                {contactData.form.topics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs font-medium text-zinc-200"
              >
                {contactData.form.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formState.message}
                onChange={(event) => {
                  setFormState((prev) => ({ ...prev, message: event.target.value }))
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
                }}
                placeholder={contactData.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`mt-2 w-full resize-none rounded-xl border bg-[#09090B] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:outline-none ${
                  errors.message
                    ? 'border-rose-500/80 focus:border-rose-400'
                    : 'border-[#27272A] focus:border-[#06B6D4]'
                }`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 font-mono text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            {submitStatus.type !== 'idle' && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                  submitStatus.type === 'success'
                    ? 'border-[#06B6D4]/40 bg-[#06B6D4]/10 text-cyan-200'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                }`}
              >
                {submitStatus.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                )}
                <span>{submitStatus.text}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06B6D4] px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-[#06B6D4]/20 transition-all hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>
                  {isSubmitting
                    ? contactData.form.submittingLabel
                    : contactData.form.submitLabel}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </SectionSlide>
  )
}
