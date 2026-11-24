/**
 * Hàm cộng 2 số có kiểm tra hợp lệ
 */
function add(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('Tham số truyền vào phải là số');
    }
    if (isNaN(a) || isNaN(b)) {
        throw new Error('Không chấp nhận giá trị NaN');
    }
    return a + b;
}

module.exports = { add };
