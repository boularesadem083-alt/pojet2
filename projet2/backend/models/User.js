// داخل backend/models/User.js
const mongoose = require('mongoose'); // استدعاء مكتبة mongoose

// تعريف الـ Schema الخاص بالمستخدم
const userSchema = new mongoose.Schema({
    username: { 
        type: String, 
        required: true 
    }, // حقل الاسم
    email: { 
        type: String, 
        required: true, 
        unique: true 
    }, // حقل البريد الإلكتروني مع خاصية عدم التكرار
    password: { 
        type: String, 
        required: true 
    }, // حقل كلمة المرور
    
    // حقل الرتبة (Role) - هذا هو الجزء الذي يحدد الصلاحيات
    role: {
        type: String,
        enum: ['client', 'admin'], // القيم المسموح بها فقط
        default: 'client' // أي مستخدم جديد سيكون Client تلقائياً
    }
}, { 
    timestamps: true // إضافة تاريخ الإنشاء والتحديث تلقائياً
});

// تصدير الموديل لاستخدامه في الملفات الأخرى
module.exports = mongoose.model('User', userSchema);