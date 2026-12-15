import React from "react";

export interface ChoiceGroupOption {
  value: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
}

export interface ChoiceGroupProps {
  label: string;
  hideLabel?: boolean;
  options: ChoiceGroupOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  markers?: boolean;
  name?: string;
  layout?: "rows" | "cards";
  help?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
  id?: string;
}

export function ChoiceGroup({
  label,
  hideLabel = false,
  options,
  value,
  defaultValue,
  onChange,
  markers = false,
  name,
  layout = "rows",
  help,
  error,
  required = false,
  id,
}: ChoiceGroupProps) {
  const autoId = React.useId();
  const legendId = `${autoId}-legend`;
  const errorId = `${autoId}-error`;
  const helpId = `${autoId}-help`;
  const describedBy = [error ? errorId : null, help ? helpId : null].filter(Boolean).join(" ");
  // role="radiogroup" is what lets the fieldset carry aria-invalid.
  return (
    <fieldset
      className={`ll-choice-group ll-choice-group--${layout}`}
      role="radiogroup"
      id={id}
      aria-labelledby={legendId}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy || undefined}
    >
      <legend
        className={`ll-choice-group-legend${hideLabel ? " ll-choice-group-legend--hidden" : ""}`}
        id={legendId}
      >
        {label}
        {required && <span className="ll-choice-group-required"> (required)</span>}
      </legend>
      {help && (
        <span className="ll-choice-group-help" id={helpId}>
          {help}
        </span>
      )}
      <div className="ll-choice-group-options">
        {options.map((option, i) => {
          const labelId = `${autoId}-${i}-label`;
          const descriptionId = `${autoId}-${i}-description`;
          return (
            <label
              className={`ll-choice-group-option${option.disabled ? " ll-choice-group-option--disabled" : ""}`}
              key={option.value}
            >
              <input
                className="ll-choice-group-control"
                type="radio"
                name={name ?? autoId}
                value={option.value}
                checked={value === undefined ? undefined : option.value === value}
                defaultChecked={value === undefined ? option.value === defaultValue : undefined}
                required={required}
                disabled={option.disabled}
                aria-labelledby={option.description ? labelId : undefined}
                aria-describedby={option.description ? descriptionId : undefined}
                onChange={() => onChange?.(option.value)}
              />
              {markers && (
                <span className="ll-choice-group-marker" aria-hidden="true">
                  {String.fromCharCode(65 + i)}
                </span>
              )}
              <span className="ll-choice-group-text">
                <span className="ll-choice-group-label" id={labelId}>
                  {option.label}
                </span>
                {option.description && (
                  <span className="ll-choice-group-description" id={descriptionId}>
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {/* Always in the page, so a screen reader hears the error appear. */}
      <span className="ll-choice-group-live" aria-live="polite">
        {error && (
          <span className="ll-choice-group-error" id={errorId}>
            <span className="ll-choice-group-error-word">Error:</span> {error}
          </span>
        )}
      </span>
    </fieldset>
  );
}
