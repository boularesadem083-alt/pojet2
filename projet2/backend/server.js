const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { isAdmin } = require('./middleware/authMiddleware');
const User = require('./models/User');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken');
const ShopFasModel = require('./models/ShopFas'); 

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "shopfas_secret_key_2026";

// Middlewares
app.use(cors());
app.use(express.json()); 

// 1. Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/ShopFas")
  .then(() => console.log("✅ ShopFas Connected to MongoDB"))
  .catch(err => console.log("❌ Database connection failed:", err));

// 2. Registration Route
app.post('/register', async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "Email already registered" });

        const hashedPassword = await bcrypt.hash(password, 10); 

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: role || 'client' 
        });

        await newUser.save();
        res.status(201).json({ message: "User created!", data: { username, email, role: newUser.role } });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ error: "Server error during registration" });
    }
});

// 3. Login Route
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user) return res.status(404).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: { id: user._id, username: user.username, role: user.role }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Product Routes

// GET all products
app.get('/api/products', async (req, res) => {
    try {
        const products = await ShopFasModel.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Could not fetch products" });
    }
});

// POST: Add Product Route
app.post('/api/products', async (req, res) => {
    try {
        const { name, price, description, image } = req.body;

        if (!name || !price || !image) {
            return res.status(400).json({ error: "Name, Price, and Image URL are required" });
        }

        const newProduct = new ShopFasModel({
            name,
            price,
            description: description || "Exclusive ABF BRANDING piece.",
            image
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        console.error("Add Product Error:", err);
        res.status(400).json({ error: "Failed to add product." });
    }
});

/**
 * DELETE: Remove Product Route
 * تم تحديث هذا المسار ليتضمن التحقق من صحة المعرف (Validation)
 */
app.delete('/api/products/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // التحقق مما إذا كان المعرف المرسل هو معرف MongoDB صحيح
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ 
                message: "Invalid ID format. This product might be static local data and cannot be deleted from the database." 
            });
        }

        const deletedProduct = await ShopFasModel.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found in database" });
        }

        res.json({ message: "Product deleted successfully from database", id });
    } catch (err) {
        console.error("Delete Error:", err);
        res.status(500).json({ error: "Server error while deleting product" });
    }
});

// Start Server
const PORT = 3001;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));