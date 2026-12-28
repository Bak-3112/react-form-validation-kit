import { required, email, minLength, maxLength, matches, pattern, oneOf, custom } from "../src/validators";
test("required handles whitespace and values",()=>{expect(required()(" ")).toBeTruthy();expect(required()(0)).toBeNull();});
test("email accepts valid addresses and ignores empty values",()=>{expect(email()("a@example.com")).toBeNull();expect(email()("bad")).toBeTruthy();expect(email()("")).toBeNull();});
test("length validators enforce boundaries",()=>{expect(minLength(3)("ab")).toBeTruthy();expect(minLength(3)("abc")).toBeNull();expect(maxLength(3)("abcd")).toBeTruthy();});
test("matches compares another field",()=>{expect(matches("password")("x",{password:"x"})).toBeNull();expect(matches("password")("x",{password:"y"})).toBeTruthy();});
test("pattern and oneOf validate values",()=>{expect(pattern(/^AB/)("AB1")).toBeNull();expect(oneOf(["a","b"])("c")).toBeTruthy();});
test("custom rejects non-functions",()=>{expect(custom(()=>null)("x")).toBeNull();expect(()=>custom("no")).toThrow(TypeError);});
