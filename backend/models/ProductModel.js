import mongoose from "mongoose";


const productSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        images: [],
        stock: {
            type: Number,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        rating: {
            type: Number,
        },
        category: {
            type: String
        }

    }
)


const Product = mongoose.model('Product', productSchema);

export default Product;