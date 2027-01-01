// ABOUTME: Tests for the greeting, as a function and as a program.
// ABOUTME: The program is really started.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { greet } from './greet.mjs';

test('greets by name', () => assert.equal(greet('Ada'), 'Hello, Ada!'));
test('the program greets', () => assert.equal(execFileSync('node', ['greet.mjs', 'Ada'], { encoding: 'utf8' }), 'Hello, Ada!\n'));
