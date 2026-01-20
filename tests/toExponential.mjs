import { toExponential, strictToExponential } from '../dist/index.mjs';

console.log(toExponential(1234567890));

console.log(toExponential(1234567890, 2));

console.log(toExponential(1234567890, 101));

try {
	console.log(strictToExponential(1234567890, 1));
	console.log(strictToExponential(1234567890, 101)); // -> error
} catch (e) {
	console.error(e);
}