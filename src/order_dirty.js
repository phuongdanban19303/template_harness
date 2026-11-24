// File code "bẩn" ban đầu chứa nhiều Code Smell
function sendEmail(email, message) {
    // Giả lập gửi email
    console.log(`[Email Sent to ${email}]: ${message}`);
}

function process(u, o) {
    if (u != null) {
        if (u.a > 18) {
            if (o.t > 1000000) {
                // Giảm 10% cho khách lớn tuổi mua nhiều
                let d = o.t * 0.1;
                let f = o.t - d;
                console.log("Discount: " + d);
                sendEmail(u.e, "Ban duoc giam: " + d);
                return f;
            } else {
                return o.t;
            }
        } else {
            return o.t;
        }
    } else {
        return 0;
    }
}

module.exports = { process, sendEmail };
