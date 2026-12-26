import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, formatResult } from '../src/calculator.mjs';

test('respects precedence, parentheses and whitespace', () => {
  assert.equal(calculate('2 + 3 * 4'), 14);
  assert.equal(calculate('(2 + 3) * 4'), 20);
  assert.equal(calculate(' 18 / (2 + 1) '), 6);
});
test('evaluates operators of equal precedence from left to right unless grouped', () => {
  assert.equal(calculate('24 ÷ 6 × 2'), 8);
  assert.equal(calculate('24 ÷ (6 × 2)'), 2);
  assert.equal(calculate('24 / 6 / 2'), 2);
  assert.equal(calculate('24 / (6 / 2)'), 8);
  assert.equal(calculate('10 − 3 − 2'), 5);
  assert.equal(calculate('10 − (3 − 2)'), 9);
});
test('accepts decimal point, decimal comma and unary signs', () => {
  assert.equal(calculate('1,5 + .5'), 2);
  assert.equal(calculate('-(2 + 3) * -2'), 10);
  assert.equal(calculate('5 - -2'), 7);
  assert.equal(calculate('-0'), 0);
});
test('accepts the operators shown on the keypad in pasted expressions', () => {
  assert.equal(calculate('−(6 × 2) ÷ 3'), -4);
  assert.equal(calculate('9 − 1,5 × 2'), 6);
});
test('respects parentheses and precedence with decimal commas', () => {
  assert.equal(calculate('(1,5 + 2,5) * 2'), 8);
  assert.equal(calculate('1,5 + 2,5 * 2'), 6.5);
  assert.equal(calculate('8 ÷ (1,5 + 2,5)'), 2);
  assert.throws(() => calculate('8 ÷ (1,5 − 1.5)'), /dividir por zero/);
});
test('reports malformed expressions and division by zero', () => {
  for (const input of ['', ' ', '2 +', '1..2', '()', '(1 + 2', '1 2', '2(3)', '0 / 0', '5 / 0']) {
    assert.throws(() => calculate(input), Error, input);
  }
});
test('rejects executable code and unsupported notation', () => {
  for (const input of ['globalThis.process.exit()', 'Math.max(1,2)', '0x20', '1e3', '2 ** 3', '1;2', '<script>']) {
    assert.throws(() => calculate(input), Error, input);
  }
});
test('limits input length and rejects non-string input', () => {
  assert.throws(() => calculate('1'.repeat(161)), /160/);
  assert.throws(() => calculate(null), Error);
  assert.throws(() => calculate(42), Error);
});
test('formats floating-point output for Brazilian Portuguese', () => {
  assert.equal(formatResult(calculate('0.1 + 0.2')), '0,3');
  assert.equal(formatResult(1234.5), '1.234,5');
});

test('formats copied results with display precision and no thousands separator', () => {
  for (const [input, expected] of [
    ['0,1 + 0,2', '0,3'],
    ['1234,5', '1234,5'],
    ['1 / 10000000', '0,0000001'],
    ['1 / 3', '0,333333333333'],
  ]) {
    const result = calculate(input);
    const copied = formatResult(result, { useGrouping: false });
    assert.equal(copied, expected);
    assert.equal(formatResult(calculate(copied)), formatResult(result));
  }
});
