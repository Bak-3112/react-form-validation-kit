import { renderHook, act } from "@testing-library/react";
import { useFormValidation } from "../src/useFormValidation";
import { required, email } from "../src/validators";
const schema={email:[required(),email()]};
test("initializes state and values",()=>{const {result}=renderHook(()=>useFormValidation({initialValues:{email:""},schema}));expect(result.current.values.email).toBe("");expect(result.current.errors).toEqual({});});
test("validates values on change when enabled",()=>{const {result}=renderHook(()=>useFormValidation({initialValues:{email:""},schema,validateOnChange:true}));act(()=>result.current.setFieldValue("email","bad"));expect(result.current.errors.email).toBe("Enter a valid email address.");});
test("blocks invalid submissions",async()=>{const submit=jest.fn();const {result}=renderHook(()=>useFormValidation({initialValues:{email:""},schema,onValidSubmit:submit}));let ok;await act(async()=>{ok=await result.current.handleSubmit({preventDefault(){}})});expect(ok).toBe(false);expect(submit).not.toHaveBeenCalled();});
test("submits valid values and resets",async()=>{const submit=jest.fn();const {result}=renderHook(()=>useFormValidation({initialValues:{email:"a@b.com"},schema,onValidSubmit:submit}));await act(async()=>{await result.current.handleSubmit({preventDefault(){}})});expect(submit).toHaveBeenCalledWith({email:"a@b.com"});expect(result.current.isSubmitted).toBe(true);act(()=>result.current.resetForm());expect(result.current.isSubmitted).toBe(false);});
