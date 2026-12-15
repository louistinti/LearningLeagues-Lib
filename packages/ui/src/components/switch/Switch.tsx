import React from "react";

export interface SwitchProps {
  label: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  help?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  help,
  disabled = false,
  name,
  id,
}: SwitchProps) {
  const autoId = React.useId();
  const controlId = id ?? autoId;
  const labelId = `${controlId}-label`;
  const helpId = `${controlId}-help`;
  // With a help text the name is narrowed to the label: the wrapping label
  // would put the help in it too.
  return (
    <label className="ll-switch">
      <input
        className="ll-switch-control"
        type="checkbox"
        role="switch"
        id={controlId}
        name={name}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        aria-labelledby={help ? labelId : undefined}
        aria-describedby={help ? helpId : undefined}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      <span className="ll-switch-text">
        <span className="ll-switch-label" id={labelId}>
          {label}
        </span>
        {help && (
          <span className="ll-switch-help" id={helpId}>
            {help}
          </span>
        )}
      </span>
    </label>
  );
}
