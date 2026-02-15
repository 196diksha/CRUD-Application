import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { UserField } from '../config/userFields';
import type { FormErrors, UserValues } from '../types/user';

type UserFormProps = {
  fields: UserField[];
  initialValues: UserValues;
  submitting: boolean;
  submitLabel: string;
  onSubmit: (values: UserValues) => Promise<void>;
  onCancel?: () => void;
};

const validateForm = (fields: UserField[], values: UserValues): FormErrors => {
  const nextErrors: FormErrors = {};

  fields.forEach((field) => {
    const errorMessage = validateField(field, values[field.name] ?? '');
    if (errorMessage) {
      nextErrors[field.name] = errorMessage;
    }
  });

  return nextErrors;
};

const validateField = (field: UserField, rawValue: string): string | null => {
  const value = rawValue.trim();

  if (field.required && !value) {
    return `${field.label} is required.`;
  }

  if (value && field.validator) {
    const errorMessage = field.validator(value);
    if (errorMessage) {
      return errorMessage;
    }
  }

  return null;
};

export const UserForm = ({
  fields,
  initialValues,
  submitting,
  submitLabel,
  onSubmit,
  onCancel,
}: UserFormProps) => {
  const [values, setValues] = useState<UserValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors]);

  const handleChange = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));

    if (touchedFields[name]) {
      const field = fields.find((entry) => entry.name === name);
      if (!field) {
        return;
      }

      const errorMessage = validateField(field, value);
      setErrors((current) => {
        const clone = { ...current };
        if (errorMessage) {
          clone[name] = errorMessage;
        } else {
          delete clone[name];
        }
        return clone;
      });
    }
  };

  const handleBlur = (name: string) => {
    setTouchedFields((current) => ({ ...current, [name]: true }));
    const field = fields.find((entry) => entry.name === name);
    if (!field) {
      return;
    }

    const errorMessage = validateField(field, values[name] ?? '');
    setErrors((current) => {
      const clone = { ...current };
      if (errorMessage) {
        clone[name] = errorMessage;
      } else {
        delete clone[name];
      }
      return clone;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedValues = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.trim()]),
    );

    const validationErrors = validateForm(fields, trimmedValues);
    setTouchedFields(
      fields.reduce<Record<string, boolean>>((accumulator, field) => {
        accumulator[field.name] = true;
        return accumulator;
      }, {}),
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await onSubmit(trimmedValues);
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>{submitLabel}</h2>

      <div className="form-grid">
        {fields.map((field) => {
          const fieldId = `field-${field.name}`;
          const error = errors[field.name];

          return (
            <div className="form-control" key={field.name}>
              <label htmlFor={fieldId}>
                {field.label}
                {field.required ? <span className="required"> *</span> : null}
              </label>
              <input
                id={fieldId}
                type={field.type}
                value={values[field.name] ?? ''}
                onChange={(event) => handleChange(field.name, event.target.value)}
                onBlur={() => handleBlur(field.name)}
                placeholder={field.placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${fieldId}-error` : undefined}
              />
              {error ? (
                <span id={`${fieldId}-error`} className="error-text" role="alert">
                  {error}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="button-row">
        <button type="submit" disabled={submitting || !isValid}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
        {onCancel ? (
          <button type="button" className="secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  );
};
