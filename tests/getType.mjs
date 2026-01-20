import {getType} from "../dist/index.mjs";

let var1 = 42;
let var2 = 'Hello, World!';
let var3 = true;
let var4 = null;
let var5 = 0b101010;

console.log(getType(var1));
console.log(getType(var2));
console.log(getType(var3));
console.log(getType(var4));
console.log(getType(var5));