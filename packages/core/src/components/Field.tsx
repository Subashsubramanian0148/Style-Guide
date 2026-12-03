import React, { useId } from "react";
import { InlineMessage } from "./Misc";
import { Tooltip } from "./Overlays";

export interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  /** Extra detail shown in a tooltip from an info icon beside the label. */
  info?: string;
  required?: boolean;
  children: (fieldProps: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean; "aria-required"?: boolean }) => React.ReactNode;
}

export function Field({ label, hint, error, info, required, children }: FieldProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="cds-field">
      <div className="cds-label-row">
        <label className="cds-label" htmlFor={id}>
          {label}
          {required && <span className="cds-required-mark" aria-hidden="true"> *</span>}
        </label>
        {info && (
          <Tooltip label={info}>
            <button type="button" className="cds-label-info" aria-label={`More info: ${label}`}>
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
            </button>
          </Tooltip>
        )}
      </div>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": !!error,
        "aria-required": required,
      })}
      {hint && !error && (
        <span id={hintId} className="cds-hint">{hint}</span>
      )}
      {error && (
        <InlineMessage id={errorId} tone="error">{error}</InlineMessage>
      )}
    </div>
  );
}

export type FieldVisualStyle = "default" | "solid" | "flush";
export type InputSize = "sm" | "md" | "lg";

export const Input = React.forwardRef<HTMLInputElement, Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & { variant?: FieldVisualStyle; size?: InputSize }>(
  ({ className = "", variant = "default", size = "md", ...rest }, ref) => (
    <input ref={ref} className={`cds-input cds-input--${size} cds-field-style--${variant} ${className}`} {...rest} />
  )
);
Input.displayName = "Input";

export interface InputWithIconProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: InputSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}
/** Input with a first-class leading/trailing icon slot (e.g. a search or currency icon). */
export const InputWithIcon = React.forwardRef<HTMLInputElement, InputWithIconProps>(
  ({ className = "", size = "md", leadingIcon, trailingIcon, ...rest }, ref) => (
    <div className="cds-input-affix-wrap">
      {leadingIcon && <span className="cds-input-icon cds-input-icon--leading" aria-hidden="true">{leadingIcon}</span>}
      <input
        ref={ref}
        className={`cds-input cds-input--${size} ${className}`}
        data-has-leading={!!leadingIcon}
        data-has-trailing={!!trailingIcon}
        {...rest}
      />
      {trailingIcon && <span className="cds-input-icon cds-input-icon--trailing" aria-hidden="true">{trailingIcon}</span>}
    </div>
  )
);
InputWithIcon.displayName = "InputWithIcon";
