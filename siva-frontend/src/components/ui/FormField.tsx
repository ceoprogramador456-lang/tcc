import { useId } from 'react';

import { cn } from '../../utils/cn';
import { fieldErrorStyles, fieldHintStyles, fieldLabelStyles, fieldStyles } from './form-styles';
import { NativeSelect } from './NativeSelect';

interface BaseFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  name: string;
  className?: string;
}

interface InputFieldProps extends BaseFieldProps {
  type?: 'text' | 'email' | 'password' | 'number';
  autoComplete?: string;
  min?: number;
  max?: number;
}

export function InputField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  disabled,
  placeholder,
  name,
  type = 'text',
  autoComplete,
  min,
  max,
  className,
}: InputFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelStyles}>
        {label}
        {required ? <span className="ml-0.5 text-danger-text">*</span> : null}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        min={min}
        max={max}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(error ? errorId : undefined, hint ? hintId : undefined) || undefined}
        className={fieldStyles(Boolean(error))}
      />

      {error ? (
        <p id={errorId} className={fieldErrorStyles}>
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={fieldHintStyles}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface SelectFieldProps extends Omit<BaseFieldProps, 'placeholder'> {
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
}

export function SelectField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  disabled,
  placeholder,
  name,
  options,
  className,
}: SelectFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelStyles}>
        {label}
        {required ? <span className="ml-0.5 text-danger-text">*</span> : null}
      </label>

      <NativeSelect
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        required={required}
        hasError={Boolean(error)}
        aria-describedby={cn(error ? errorId : undefined, hint ? hintId : undefined) || undefined}
      >
        {placeholder ? (
          <option value="" disabled={required}>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </NativeSelect>

      {error ? (
        <p id={errorId} className={fieldErrorStyles}>
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={fieldHintStyles}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface TextAreaFieldProps extends BaseFieldProps {
  rows?: number;
}

export function TextAreaField({
  label,
  value,
  onChange,
  error,
  hint,
  required,
  disabled,
  placeholder,
  name,
  rows = 3,
  className,
}: TextAreaFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={className}>
      <label htmlFor={id} className={fieldLabelStyles}>
        {label}
        {required ? <span className="ml-0.5 text-danger-text">*</span> : null}
      </label>

      <textarea
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(error ? errorId : undefined, hint ? hintId : undefined) || undefined}
        className={cn(fieldStyles(Boolean(error), true), 'resize-y')}
      />

      {error ? (
        <p id={errorId} className={fieldErrorStyles}>
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={fieldHintStyles}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

interface CheckboxFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  name: string;
  className?: string;
}

export function CheckboxField({
  label,
  checked,
  onChange,
  disabled,
  name,
  className,
}: CheckboxFieldProps) {
  const id = useId();

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 rounded-xs border-line-strong accent-accent"
      />
      <label htmlFor={id} className="text-base text-ink">
        {label}
      </label>
    </div>
  );
}
