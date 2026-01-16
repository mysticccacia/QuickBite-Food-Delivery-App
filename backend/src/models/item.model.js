import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        min:0,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    category:{
        type: String,
        required: true,
        enum : ['Snacks', 'main course', 'dessert', 'beverages','Salads','Appetizers','Soups','Sides','Breakfast','Lunch','Dinner','Vegan','Vegetarian','Gluten-Free','Seafood','Pasta','Pizza','Burgers','Sandwiches' ]
    },
    shop: {
        ref: 'Shop',
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },
    foodType:{
        type: String,
        required: true,
        enum : ['Vegetarian', 'Non-Vegetarian', 'Vegan']
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});
const Item = mongoose.model('Item', itemSchema);
export default Item;