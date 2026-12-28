export function validate(values = {}, schema = {}, { abortEarly = true } = {}) {
  const errors = {};
  Object.entries(schema).forEach(([field, rules]) => {
    const messages = [];
    (Array.isArray(rules) ? rules : [rules]).filter(Boolean).forEach(rule => {
      const result = rule(values[field], values);
      if (typeof result === "string" && result) messages.push(result);
    });
    if (messages.length) errors[field] = abortEarly ? messages[0] : messages;
  });
  return errors;
}
export const hasErrors = errors => Boolean(errors && Object.keys(errors).length);
