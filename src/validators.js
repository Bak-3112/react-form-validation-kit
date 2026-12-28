const empty = v => v === undefined || v === null || (typeof v === "string" && v.trim() === "");
export const required = (message = "This field is required.") => value => empty(value) ? message : null;
export const email = (message = "Enter a valid email address.") => value => empty(value) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim()) ? null : message;
export const minLength = (min, message = `Must be at least ${min} characters.`) => value => empty(value) || String(value).length >= min ? null : message;
export const maxLength = (max, message = `Must be no more than ${max} characters.`) => value => empty(value) || String(value).length <= max ? null : message;
export const matches = (field, message = "Values do not match.") => (value, values = {}) => value === values[field] ? null : message;
export const pattern = (regex, message = "Invalid format.") => value => { if (empty(value)) return null; const re = regex instanceof RegExp ? regex : new RegExp(regex); re.lastIndex = 0; return re.test(String(value)) ? null : message; };
export const oneOf = (choices, message = "Select a valid option.") => value => empty(value) || choices.includes(value) ? null : message;
export const custom = fn => { if (typeof fn !== "function") throw new TypeError("custom() expects a function."); return fn; };
