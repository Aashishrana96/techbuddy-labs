export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PROJECT_TYPES = [
  'Web App',
  'Landing Page',
  'API/Backend',
  'Redesign',
  'Maintenance',
  'Other',
];

export const INITIAL_FORM_VALUES = {
  fullName: '',
  email: '',
  projectType: '',
  message: '',
};

export function validateField(name, value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';

    case 'email':
      if (!trimmed) return 'Please enter your work email.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
      return '';

    case 'projectType':
      if (!trimmed) return 'Please select a project type.';
      if (!PROJECT_TYPES.includes(trimmed)) return 'Select a valid project type.';
      return '';

    case 'message':
      if (!trimmed) return 'Please tell us briefly about your project.';
      if (trimmed.length < 10) {
        return 'Message must be at least 10 characters.';
      }
      return '';

    default:
      return '';
  }
}

export function validateForm(values) {
  const errors = {};
  for (const key of Object.keys(INITIAL_FORM_VALUES)) {
    const error = validateField(key, values[key]);
    if (error) errors[key] = error;
  }
  return errors;
}

export function getFirstName(fullName) {
  const trimmed = fullName.trim();
  if (!trimmed) return 'there';
  return trimmed.split(/\s+/)[0];
}
