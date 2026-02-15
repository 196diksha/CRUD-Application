export type FieldType = 'text' | 'email' | 'tel';

export type FieldValidator = (value: string) => string | null;

export type UserField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  validator?: FieldValidator;
};

const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
const emailPattern =
  /^(?=.{6,254}$)(?=.{1,64}@)[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const phoneAllowedCharsPattern = /^\+?[0-9()\-\s]+$/;

const validateName = (label: string): FieldValidator => (value) => {
  if (value.length < 2) {
    return `${label} must be at least 2 characters.`;
  }

  if (value.length > 50) {
    return `${label} must be 50 characters or fewer.`;
  }

  return namePattern.test(value)
    ? null
    : `${label} can only include letters, spaces, apostrophes, and hyphens.`;
};

const validateEmail: FieldValidator = (value) =>
  emailPattern.test(value) ? null : 'Enter a valid email address.';

const validatePhone: FieldValidator = (value) => {
  if (!phoneAllowedCharsPattern.test(value)) {
    return 'Phone number can only include digits, spaces, parentheses, hyphens, and an optional leading +.';
  }

  const digitsOnly = value.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return 'Phone number must contain 10 to 15 digits.';
  }

  return null;
};

export const userFields: UserField[] = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    required: true,
    placeholder: 'John',
    validator: validateName('First Name'),
  },
  {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    required: true,
    placeholder: 'Doe',
    validator: validateName('Last Name'),
  },
  {
    name: 'phoneNumber',
    label: 'Phone Number',
    type: 'tel',
    required: true,
    placeholder: '+1 555 123 4567',
    validator: validatePhone,
  },
  {
    name: 'emailAddress',
    label: 'Email Address',
    type: 'email',
    required: true,
    placeholder: 'john.doe@example.com',
    validator: validateEmail,
  },
];

export const createEmptyUserValues = (): Record<string, string> =>
  userFields.reduce<Record<string, string>>((accumulator, field) => {
    accumulator[field.name] = '';
    return accumulator;
  }, {});
