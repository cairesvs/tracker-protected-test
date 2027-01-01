// ABOUTME: Tests for the greeting, as a function and as a program.
// ABOUTME: The program is really started.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { greet } from './greet.mjs';

test('greets by name', () => assert.equal(greet('Ada'), 'Hello, Ada!'));
test('the program greets', () => assert.equal(execFileSync('node', ['greet.mjs', 'Ada'], { encoding: 'utf8' }), 'Hello, Ada!\n'));
test('shouts the greeting', () => assert.equal(greet('Ada', { shout: true }), 'HELLO, ADA!'));
for (const args of [['--shout', 'Ada'], ['Ada', '--shout'], ['-s', 'Ada'], ['Ada', '-s']]) {
  test(`the program shouts with "${args.join(' ')}"`, () => assert.equal(execFileSync('node', ['greet.mjs', ...args], { encoding: 'utf8' }), 'HELLO, ADA!\n'));
}
test('the program shouts at the world without a name', () => assert.equal(execFileSync('node', ['greet.mjs', '--shout'], { encoding: 'utf8' }), 'HELLO, WORLD!\n'));
