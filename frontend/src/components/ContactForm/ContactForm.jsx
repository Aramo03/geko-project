import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Check, CircleAlert } from 'lucide-react'
import { api } from '../../api/client.js'
import { CONTACT_FIELDS, EMAIL_PATTERN, categoryOptions, contactPayload } from './contactForm.js'
import './contactForm.css'

export default function ContactForm({
  categories = [],
  categoryLoading = false,
  categoryError = false,
  initialCategory,
}) {
  const { t } = useTranslation()
  const statusRef = useRef(null)
  const busy = useRef(false)
  const [status, setStatus] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { full_name: '', email: '', whatsapp: '', country: '', category: '', message: '' },
  })

  const options = categoryOptions(categories)
  const selected = useWatch({ control, name: 'category' })
  const applied = useRef(null)

  // Resolve the URL only against live categories. A locale change with the
  // same IDs should leave a manual selection and the rest of the draft alone.
  useEffect(() => {
    if (categoryLoading) return
    const available = (value) => categories.some(({ id }) => String(id) === String(value))
    if (initialCategory && applied.current !== initialCategory && available(initialCategory)) {
      setValue('category', String(initialCategory))
      applied.current = initialCategory
    } else if (selected && !available(selected)) {
      setValue('category', '')
    }
  }, [categories, categoryLoading, initialCategory, selected, setValue])

  useEffect(() => {
    if (status) statusRef.current?.focus()
  }, [status])

  async function onSubmit(data) {
    if (busy.current) return
    busy.current = true
    setStatus(null)
    try {
      await api.post('/api/contact/', contactPayload(data))
      reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      busy.current = false
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit(onSubmit, () => setStatus(null))}
      aria-labelledby="contact-form-title"
      noValidate
    >
      <h2 className="contact-form-title" id="contact-form-title">{t('contacts.formTitle')}</h2>
      <div className="contact-form-grid">
        {CONTACT_FIELDS.map(({ name, label, required, ...input }) => {
          const id = `contact-${name.replace('_', '-')}`
          const error = errors[name]
          return (
            <div key={name} className="contact-field">
              <label htmlFor={id}>
                {t(`contacts.${label}`)}
                {required && <span className="contact-required" aria-hidden="true"> *</span>}
              </label>
              <input
                {...input}
                id={id}
                aria-required={required}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-error` : undefined}
                {...register(name, {
                  required,
                  pattern: name === 'email' ? EMAIL_PATTERN : undefined,
                  setValueAs: (value) => value?.trim(),
                })}
              />
              {error && (
                <span id={`${id}-error`} className="contact-error">
                  {t(error.type === 'pattern' ? 'contacts.invalidEmail' : 'contacts.required')}
                </span>
              )}
            </div>
          )
        })}

        <div className="contact-field contact-field-wide">
          <label htmlFor="contact-category">{t('contacts.category')}</label>
          <select
            id="contact-category"
            disabled={!options.length}
            value={selected}
            aria-busy={categoryLoading}
            aria-describedby={categoryError ? 'contact-category-error' : undefined}
            {...register('category')}
          >
            <option value="">
              {t(categoryLoading ? 'common.loading' : options.length ? 'contacts.selectCategory' : 'common.empty')}
            </option>
            {options.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
          {categoryError && (
            <span id="contact-category-error" className="contact-error" role="status">
              {t('contacts.categoriesUnavailable')}
            </span>
          )}
        </div>

        <div className="contact-field contact-field-wide">
          <label htmlFor="contact-message">
            {t('contacts.message')}
            <span className="contact-required" aria-hidden="true"> *</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            {...register('message', { required: true, setValueAs: (value) => value?.trim() })}
          />
          {errors.message && (
            <span id="contact-message-error" className="contact-error">{t('contacts.required')}</span>
          )}
        </div>
      </div>

      <button className="btn" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {t(isSubmitting ? 'contacts.sending' : 'contacts.send')} <ArrowUpRight size={20} aria-hidden="true" />
      </button>
      {status && (
        <p
          ref={statusRef}
          id="contact-form-status"
          className={`contact-status contact-status-${status}`}
          role={status === 'success' ? 'status' : 'alert'}
          tabIndex={-1}
        >
          {status === 'success' ? <Check aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
          {t(`contacts.${status}`)}
        </p>
      )}
    </form>
  )
}
