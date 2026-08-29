import { forwardRef } from 'react'
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react'

const fieldBase =
  'w-full rounded-lg border bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-accent/40'

function fieldBorder(error?: boolean) {
  return error ? 'border-error focus:border-error' : 'border-border-strong focus:border-accent'
}

interface FieldWrapProps {
  label?: string
  htmlFor: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactNode
}

export function FieldWrap({ label, htmlFor, error, hint, required, children }: FieldWrapProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={htmlFor} className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          {label} {required && <span className="text-accent">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-error" role="alert">{error}</p>
      ) : hint ? (
        <p className="text-xs text-ink-faint">{hint}</p>
      ) : null}
    </div>
  )
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, error, hint, id, required, className = '', ...props }, ref) {
  const fieldId = id ?? props.name ?? label
  return (
    <FieldWrap label={label} htmlFor={fieldId!} error={error} hint={hint} required={required}>
      <input
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={!!error}
        className={`${fieldBase} ${fieldBorder(!!error)} ${className}`}
        {...props}
      />
    </FieldWrap>
  )
})

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, hint, id, required, className = '', ...props }, ref) {
  const fieldId = id ?? props.name ?? label
  return (
    <FieldWrap label={label} htmlFor={fieldId!} error={error} hint={hint} required={required}>
      <textarea
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={!!error}
        className={`${fieldBase} ${fieldBorder(!!error)} resize-y min-h-[120px] ${className}`}
        {...props}
      />
    </FieldWrap>
  )
})

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  hint?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, error, hint, id, required, className = '', children, ...props }, ref) {
  const fieldId = id ?? props.name ?? label
  return (
    <FieldWrap label={label} htmlFor={fieldId!} error={error} hint={hint} required={required}>
      <select
        ref={ref}
        id={fieldId}
        required={required}
        aria-invalid={!!error}
        className={`${fieldBase} ${fieldBorder(!!error)} appearance-none bg-[image:none] ${className}`}
        {...props}
      >
        {children}
      </select>
    </FieldWrap>
  )
})
