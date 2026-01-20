import '../dist/register-global.mjs';

console.log('Hello world!');

console.log(Number.isGreater(5, 4));

console.log(Number.Strict.isGreater(5, 4));

try {
	console.log(Number.isGreater("5", 4));

	console.log(Number.Strict.isGreater("5", 4));
} catch (e) {
    console.log(e);
}
