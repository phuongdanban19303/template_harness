const assert = require('assert');
const { add } = require('../src/calculator');

// Test 1: Cộng 2 số hợp lệ
assert.strictEqual(add(2, 3), 5, '2 + 3 phải bằng 5');
assert.strictEqual(add(-1, 5), 4, '-1 + 5 phải bằng 4');

// Test 2: Báo lỗi khi truyền sai kiểu dữ liệu
assert.throws(() => add('2', 3), TypeError, 'Phải ném lỗi TypeError khi truyền chuỗi');
assert.throws(() => add(null, 5), TypeError, 'Phải ném lỗi TypeError khi truyền null');

console.log('✅ Tất cả test case của calculator đã PASS!');
