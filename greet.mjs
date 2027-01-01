// ABOUTME: Prints a greeting for the name given on the command line.
// ABOUTME: Exports greet() for the tests.
export const greet = (name) => `Hello, ${name}!`;

if (import.meta.main) console.log(greet(process.argv[2] ?? 'world'));
