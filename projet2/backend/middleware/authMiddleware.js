const jwt = require('jsonwebtoken');
const JWT_SECRET = "shopfas_secret_key_2026"; // يجب أن يكون نفس المفتاح في server.js

const isAdmin = (req, res, next) => {
    // جلب التوكن من Header الطلب
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: "لا يوجد توكن، الوصول مرفوض" });
    }

    try {
        // فك تشفير التوكن والتأكد من صحته
        const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
        req.user = decoded;

        // التحقق هل المستخدم أدمن؟
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: "عذراً، هذه الصلاحية للأدمن فقط" });
        }

        next(); // إذا كان كل شيء تمام، أكمل العملية
    } catch (err) {
        res.status(401).json({ message: "التوكن غير صالح" });
    }
};

module.exports = { isAdmin };