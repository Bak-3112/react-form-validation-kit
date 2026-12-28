# React Form Validation Kit

A small, beginner-friendly React example showing reusable validation functions and a custom form hook. It includes a runnable demo and Jest tests.

## Features

- Reusable `required`, `email`, `minLength`, and `matches` validators
- Schema-based `validate(values, schema)` helper
- `useFormValidation` hook for values, touched state, errors, and submit handling
- Accessible labels and inline error announcements in the demo
- Jest unit tests

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run start
```

Open the local URL printed by Vite.

## Run tests and build

```bash
npm test
npm run build
```

## Example

```js
import { required, email, minLength, validate } from "./src";

const schema = {
  email: [required(), email()],
  password: [required(), minLength(8)]
};

const errors = validate(
  { email: "hello@example.com", password: "strong-password" },
  schema
);
```

A validator receives `(value, allValues)` and should return an error message string or `null`. The hook calls `onValidSubmit(values)` only when the schema has no errors.

## Important security note

These checks improve user experience; they do not replace server-side validation, authentication, rate limiting, or secure password handling. The demo does not transmit or store submitted data.

## Roadmap

- Add async validators
- Add configurable validation timing
- Add TypeScript types
- Add more integration tests

## Contributing

Issues and pull requests are welcome. Please include tests for behavior changes and describe how you verified them.

## License

MIT. See [LICENSE](./LICENSE).
