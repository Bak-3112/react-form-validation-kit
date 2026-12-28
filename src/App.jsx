import React from "react";
import { email, minLength, required, matches } from "./validators";
import { useFormValidation } from "./useFormValidation";
const schema = {
  name: [required("Please enter your name."), minLength(2, "Use at least 2 characters.")],
  email: [required(), email()],
  password: [required(), minLength(8, "Use at least 8 characters.")],
  confirmPassword: [required(), matches("password", "Passwords must match.")]
};
export default function App() {
  const form = useFormValidation({ initialValues: { name: "", email: "", password: "", confirmPassword: "" }, schema, validateOnChange: true, onValidSubmit: async () => {} });
  const field = (name, label, type = "text") => <div className="field" key={name}>
    <label htmlFor={name}>{label}</label>
    <input id={name} name={name} type={type} value={form.values[name]} onChange={form.handleChange} onBlur={form.handleBlur} aria-invalid={Boolean(form.touched[name] && form.errors[name])} />
    {form.touched[name] && form.errors[name] && <small role="alert">{form.errors[name]}</small>}
  </div>;
  return <main className="layout"><section className="intro"><span>OPEN-SOURCE REACT TOOLKIT</span><h1>Forms that feel <em>effortless.</em></h1><p>Composable validation rules and a tiny hook to keep form state predictable.</p><div className="tags">React 18+　·　Accessible　·　Lightweight</div></section>
  <section className="panel"><span className="eyebrow">LIVE DEMO</span><h2>Create your account</h2><form noValidate onSubmit={form.handleSubmit}>{field("name","Full name")}{field("email","Email address","email")}{field("password","Password","password")}{field("confirmPassword","Confirm password","password")}<button disabled={form.isSubmitting}>Validate form <b>→</b></button>{form.isSubmitted && <p role="status" className="success">All fields are valid. Demo submission successful!</p>}</form><small className="note">Demo only. Your information is not sent or stored.</small></section><footer>Built for clearer forms · <a href="https://github.com/Bak-3112/react-form-validation-kit">View source on GitHub</a></footer></main>;
}
