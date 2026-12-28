import { useCallback, useState } from "react";
import { validate } from "./validate";
export function useFormValidation({ initialValues = {}, schema = {}, onValidSubmit, validateOnChange = false, validateOnBlur = true } = {}) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const validateForm = useCallback((next = values) => { const result = validate(next, schema); setErrors(result); return result; }, [schema, values]);
  const setFieldValue = useCallback((name, value) => setValues(current => {
    const next = { ...current, [name]: value };
    if (validateOnChange) setErrors(validate(next, schema));
    return next;
  }), [schema, validateOnChange]);
  const setFieldTouched = useCallback((name, value = true) => setTouched(current => ({ ...current, [name]: value })), []);
  const handleChange = useCallback(event => {
    const { name, type, checked, value } = event.target;
    setFieldValue(name, type === "checkbox" ? checked : value);
  }, [setFieldValue]);
  const handleBlur = useCallback(event => {
    setFieldTouched(event.target.name);
    if (validateOnBlur) setErrors(validate(values, schema));
  }, [schema, setFieldTouched, validateOnBlur, values]);
  const handleSubmit = useCallback(async event => {
    event?.preventDefault?.();
    setTouched(Object.fromEntries(Object.keys(values).map(key => [key, true])));
    const result = validate(values, schema); setErrors(result);
    if (Object.keys(result).length) return false;
    setIsSubmitting(true); setIsSubmitted(false);
    try { await onValidSubmit?.(values); setIsSubmitted(true); return true; }
    finally { setIsSubmitting(false); }
  }, [onValidSubmit, schema, values]);
  const resetForm = useCallback((next = initialValues) => {
    setValues(next); setTouched({}); setErrors({}); setIsSubmitting(false); setIsSubmitted(false);
  }, [initialValues]);
  return { values, touched, errors, isSubmitting, isSubmitted, handleChange, handleBlur, handleSubmit, setFieldValue, setFieldTouched, validateForm, resetForm };
}
