# React Form Validation Kit

A lightweight React form-validation toolkit with composable validators, schema-based validation, a form-state hook, and an accessible demo.

## Features
- Reusable rules: `required`, `email`, `minLength`, `maxLength`, `matches`, `pattern`, `oneOf`, and `custom`.
- Schema validation with first-error or all-errors modes.
- `useFormValidation` hook for values, errors, touched fields, submission state, and reset.
- Optional validation on change and blur.
- Accessible React demo, Jest tests, and GitHub Actions CI.

## Requirements
Node.js 18+ and npm.

## Run locally
```bash
npm install
npm run start
```

## Test and build
```bash
npm test
npm run build
npm run preview
```

## Validation example
```js
import { required, email, minLength, validate } from "react-form-validation-kit";
const schema = { email: [required(), email()], password: [required(), minLength(8)] };
const errors = validate({ email: "person@example.com", password: "long-enough" }, schema);
```

Each validator receives `(value, allValues)` and returns an error string or `null`. Use `validate(values, schema, { abortEarly: false })` to collect every error for each field.

## React hook example
```jsx
const form = useFormValidation({
  initialValues: { email: "" },
  schema: { email: [required(), email()] },
  onValidSubmit: async (values) => save(values)
});
```

The hook exposes `values`, `errors`, `touched`, `isSubmitting`, `isSubmitted`, `handleChange`, `handleBlur`, `handleSubmit`, `setFieldValue`, `setFieldTouched`, `validateForm`, and `resetForm`.

## Security
Client-side validation is for user experience, not security. Validate untrusted input on your server too. The demo does not transmit or persist submitted data.

## License
MIT. See [LICENSE](./LICENSE).
