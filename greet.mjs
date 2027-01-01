// ABOUTME: Prints a greeting for the name given on the command line, in capitals with --shout or -s.
// ABOUTME: Exports greet() for the tests.
export const greet = (name, { shout = false } = {}) => {
  const greeting = `Hello, ${name}!`;
  return shout ? greeting.toUpperCase() : greeting;
};

if (import.meta.main) {
  const args = process.argv.slice(2);
  const isShoutFlag = (arg) => arg === '--shout' || arg === '-s';
  const [name = 'world'] = args.filter((arg) => !isShoutFlag(arg));
  console.log(greet(name, { shout: args.some(isShoutFlag) }));
}
