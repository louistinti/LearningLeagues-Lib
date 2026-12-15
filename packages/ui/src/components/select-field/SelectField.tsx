import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface SelectFieldOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps {
  label: string;
  options: SelectFieldOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  help?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export function SelectField({
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder,
  help,
  error,
  required = false,
  disabled = false,
  name,
  id,
}: SelectFieldProps) {
  const autoId = React.useId();
  const controlId = id ?? autoId;
  const errorId = `${controlId}-error`;
  const helpId = `${controlId}-help`;
  const describedBy = [error ? errorId : null, help ? helpId : null].filter(Boolean).join(" ");
  // Nothing chosen yet and nothing to say it: an empty option keeps the screen
  // and the state in agreement.
  const hasEmpty = options.some((option) => option.value === "");
  const hasPlaceholder = placeholder !== undefined || (value === "" && !hasEmpty);
  return (
    <div className="ll-select-field">
      <label className="ll-select-field-label" htmlFor={controlId}>
        {label}
        {required && <span className="ll-select-field-required"> (required)</span>}
      </label>
      <span className="ll-select-field-box">
        {/* Without the "" start value the browser skips the disabled
            placeholder and silently picks the first real option. */}
        <select
          className="ll-select-field-control"
          id={controlId}
          name={name}
          value={value}
          defaultValue={value === undefined && hasPlaceholder ? (defaultValue ?? "") : defaultValue}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onChange={(e) => onChange?.(e.target.value)}
        >
          {hasPlaceholder && (
            <option className="ll-select-field-placeholder" value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              className="ll-select-field-option"
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        <span className="ll-select-field-icon">
          <Icon name="chevron-down" />
        </span>
      </span>
      {/* Always in the page, so a screen reader hears the error appear. */}
      <span className="ll-select-field-live" aria-live="polite">
        {error && (
          <span className="ll-select-field-error" id={errorId}>
            <span className="ll-select-field-error-word">Error:</span> {error}
          </span>
        )}
      </span>
      {help && (
        <span className="ll-select-field-help" id={helpId}>
          {help}
        </span>
      )}
    </div>
  );
}
