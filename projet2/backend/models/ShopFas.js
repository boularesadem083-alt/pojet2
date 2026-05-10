const mongoose = require('mongoose');

const ShopFasSchema = new mongoose.Schema({
    // Keeping your original style but adding product fields
    name: { type: String, required: true },         // Changed to lowercase to match React state
    price: { type: Number, required: true },        // Added for product pricing
    description: { type: String },                  // Added for product details
    image: { type: String, required: true },        // Added to store the Web URL
    
    // Original fields (if you still need them in the same model)
    Name: String, 
    Email: String,
    Password: String
});

const ShopFasModel = mongoose.model('ShopFass', ShopFasSchema);

module.exports = ShopFasModel;