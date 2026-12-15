import React from "react";
import { Icon } from "../icon/Icon.tsx";

export interface TextFieldProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  type?: "text" | "search" | "email" | "url" | "tel" | "number" | "password";
  placeholder?: string;
  help?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  id?: string;
  autoComplete?: string;
  multiline?: boolean;
  rows?: number;
}

export function TextField({
  label,
  value,
  defaultValue,
  onChange,
  type = "text",
  placeholder,
  help,
  error,
  required = false,
  disabled = false,
  name,
  id,
  autoComplete,
  multiline = false,
  rows = 4,
}: TextFieldProps) {
  const autoId = React.useId();
  const controlId = id ?? autoId;
  const errorId = `${controlId}-error`;
  const helpId = `${controlId}-help`;
  const describedBy = [error ? errorId : null, help ? helpId : null].filter(Boolean).join(" ");
  const search = type === "search" && !multiline;
  const control = {
    id: controlId,
    name,
    value,
    defaultValue,
    placeholder,
    required,
    disabled,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange?.(e.target.value),
  };
  return (
    <div className="ll-text-field">
      <label className="ll-text-field-label" htmlFor={controlId}>
        {label}
        {required && <span className="ll-text-field-required"> (required)</span>}
      </label>
      {multiline ? (
        <textarea
          className="ll-text-field-control ll-text-field-control--multiline"
          rows={rows}
          {...control}
        />
      ) : (
        <span className="ll-text-field-box">
          <input
            className={`ll-text-field-control${search ? " ll-text-field-control--search" : ""}`}
            type={type}
            {...control}
          />
          {search && (
            <span className="ll-text-field-icon">
              <Icon name="search" />
            </span>
          )}
        </span>
      )}
      {/* Always in the page, so a screen reader hears the error appear. */}
      <span className="ll-text-field-live" aria-live="polite">
        {error && (
          <span className="ll-text-field-error" id={errorId}>
            <span className="ll-text-field-error-word">Error:</span> {error}
          </span>
        )}
      </span>
      {help && (
        <span className="ll-text-field-help" id={helpId}>
          {help}
        </span>
      )}
    </div>
  );
}
