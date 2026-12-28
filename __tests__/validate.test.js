import { validate, hasErrors } from "../src/validate";
import { required, email, minLength } from "../src/validators";
const schema={email:[required(),email()],password:[required(),minLength(8)]};
test("returns empty object for valid values",()=>expect(validate({email:"a@b.com",password:"12345678"},schema)).toEqual({}));
test("returns first error per field by default",()=>expect(validate({email:"",password:"x"},schema)).toEqual({email:"This field is required.",password:"Must be at least 8 characters."}));
test("collects all field errors when abortEarly is false",()=>expect(validate({email:"",password:""},schema,{abortEarly:false}).password).toEqual(["This field is required.","Must be at least 8 characters."]));
test("accepts a single validator",()=>expect(validate({name:""},{name:required()}).name).toBeTruthy());
test("detects errors",()=>{expect(hasErrors({})).toBe(false);expect(hasErrors({x:"bad"})).toBe(true);});
