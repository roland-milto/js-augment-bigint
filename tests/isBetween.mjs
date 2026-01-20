import { isBetween, strictIsBetween } from '../dist/index.mjs';

console.log(isBetween(1, 2, 3)); // -> false

console.log(isBetween(2, 2, 3)); // -> true

try {
	console.log(strictIsBetween(1, 5, 5)); // -> error
} catch (e) {
	console.error(e);
}

try {
	console.log(strictIsBetween(2, 4, 3)); // -> error
} catch (e) {
	console.error(e);
}