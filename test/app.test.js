// test/app.test.js
const assert = require('chai').assert;
const app = require('../index');

describe('App', function() {
  it('greet() should return "Hello, World!" for name "World"', function() {
    let result = app.greet('World');
    assert.equal(result, 'Hello, World!');
  });

  it('greet() should return "Hello, Guest!" for no name provided', function() {
    let result = app.greet();
    assert.equal(result, 'Hello, Guest!');
  });

  // Додаємо один тест, який "падає", щоб перевірити if: always() для артефактів
  it('Should fail intentionally to test artifact upload on failure', function() {
    assert.equal(1, 2, 'Intentional failure to test CI flow.');
  });
});
