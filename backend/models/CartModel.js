import mongoose from "mongoose";


const cartSchema = mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.ObjectId,
            ref: "User",
            required: true
        },
        items: [
            {
                item_id: {
                    type: mongoose.Schema.ObjectId,
                    ref: "Product",
                    required: true
                },

                title: {
                    type: String,
                    required: true
                },
                description: {
                    type: String,
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true
                },
                images: [],
                price: {
                    type: Number,
                    required: true
                },
                total_price: {
                    type: Number,
                    required: true
                },
                category: {
                    type: String
                }
            }
        ]

    }
)

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;