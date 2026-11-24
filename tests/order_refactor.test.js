const assert = require('assert');
const { process: processDirty } = require('../src/order_dirty');
const { processOrder: processClean } = require('../src/order_clean');

console.log('🧪 Bắt đầu kiểm chứng hành vi giữa Code Bẩn vs Code Sạch...\n');

// Test Case 1: Khách đủ tuổi (>18) và mua đơn hàng lớn (>1.000.000) -> Được giảm 10%
const user1 = { a: 25, age: 25, e: 'user1@test.com', email: 'user1@test.com' };
const order1 = { t: 2000000, totalAmount: 2000000 };
assert.strictEqual(
    processClean(user1, order1),
    processDirty(user1, order1),
    'Test 1 Failed: Cả 2 hàm phải trả về cùng kết quả 1.800.000'
);

// Test Case 2: Khách dưới 18 tuổi -> Không giảm giá
const user2 = { a: 16, age: 16, e: 'user2@test.com', email: 'user2@test.com' };
const order2 = { t: 2000000, totalAmount: 2000000 };
assert.strictEqual(
    processClean(user2, order2),
    processDirty(user2, order2),
    'Test 2 Failed: Dưới 18 tuổi giữ nguyên giá'
);

// Test Case 3: Đơn hàng nhỏ (<= 1.000.000) -> Không giảm giá
const user3 = { a: 30, age: 30, e: 'user3@test.com', email: 'user3@test.com' };
const order3 = { t: 500000, totalAmount: 500000 };
assert.strictEqual(
    processClean(user3, order3),
    processDirty(user3, order3),
    'Test 3 Failed: Đơn dưới 1 triệu giữ nguyên giá'
);

// Test Case 4: User rỗng (null/undefined)
assert.strictEqual(
    processClean(null, order1),
    processDirty(null, order1),
    'Test 4 Failed: User null phải trả về 0'
);

console.log('🎉 TẤT CẢ TEST CASES ĐÃ PASS 100%!');
console.log('-> Chứng minh: Việc Refactor làm sạch code hoàn toàn KHÔNG làm thay đổi hành vi cũ của phần mềm.');
