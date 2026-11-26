const test = require('node:test');
const assert = require('node:assert');
const { add, subtract, multiply, divide } = require('../src/calc');

test('add: 2 + 3 = 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('subtract: 5 - 3 = 2', () => {
  assert.strictEqual(subtract(5, 3), 2);
});

test('multiply: 4 * 3 = 12', () => {
  assert.strictEqual(multiply(4, 3), 12);
});

test('divide: 10 / 2 = 5', () => {
  assert.strictEqual(divide(10, 2), 5);
});

test('divide: ділення на нуль викидає помилку', () => {
  assert.throws(() => divide(1, 0), /Division by zero/);
});
