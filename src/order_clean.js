/**
 * FILE REFACTOR SAU KHI SĂN VÀ LOẠI BỎ TOÀN BỘ CODE SMELL
 */

// 1. Loại bỏ Magic Numbers bằng hằng số rõ nghĩa
const MIN_ADULT_AGE = 18;
const HIGH_VALUE_ORDER_THRESHOLD = 1000000;
const DISCOUNT_RATE = 0.1; // Giảm giá 10%

function sendEmail(email, message) {
    console.log(`[Email Sent to ${email}]: ${message}`);
}

/**
 * Tính số tiền giảm giá cho đơn hàng (Hàm nguyên chất - Pure Function, không gây side-effect)
 */
function calculateDiscount(user, order) {
    if (!user || !order) return 0;
    if (user.age <= MIN_ADULT_AGE) return 0;
    if (order.totalAmount <= HIGH_VALUE_ORDER_THRESHOLD) return 0;

    return order.totalAmount * DISCOUNT_RATE;
}

/**
 * Xử lý đơn hàng: Sử dụng Guard Clause làm phẳng code, tên biến tường minh
 */
function processOrder(user, order) {
    // Guard Clause 1: Không có user hoặc không có đơn hàng -> trả về 0
    if (!user || !order) {
        return 0;
    }

    const totalAmount = order.totalAmount;
    const discount = calculateDiscount(user, order);
    const finalPrice = totalAmount - discount;

    // Tách riêng luồng thông báo, chỉ gửi khi có giảm giá thực sự
    if (discount > 0 && user.email) {
        sendEmail(user.email, `Bạn được giảm: ${discount} VNĐ`);
    }

    return finalPrice;
}

module.exports = {
    processOrder,
    calculateDiscount,
    MIN_ADULT_AGE,
    HIGH_VALUE_ORDER_THRESHOLD,
    DISCOUNT_RATE
};
