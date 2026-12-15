import React from "react";

export interface CheckboxProps {
  label: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  help?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  value?: string;
  id?: string;
  variant?: "plain" | "row";
}

export function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  help,
  disabled = false,
  name,
  value,
  id,
  variant = "plain",
}: CheckboxProps) {
  const autoId = React.useId();
  const controlId = id ?? autoId;
  const labelId = `${controlId}-label`;
  const helpId = `${controlId}-help`;
  // The wrapping label makes the whole line clickable. With a help text the
  // name is narrowed to the label, or it would contain the help too.
  return (
    <label className={`ll-checkbox ll-checkbox--${variant}`}>
      <input
        className="ll-checkbox-control"
        type="checkbox"
        id={controlId}
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        aria-labelledby={help ? labelId : undefined}
        aria-describedby={help ? helpId : undefined}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="ll-checkbox-text">
        <span className="ll-checkbox-label" id={labelId}>
          {label}
        </span>
        {help && (
          <span className="ll-checkbox-help" id={helpId}>
            {help}
          </span>
        )}
      </span>
    </label>
  );
}
