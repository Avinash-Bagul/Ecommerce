import Cart from "../models/CartModel.js"
import Product from "../models/ProductModel.js";
import mongoose from "mongoose";


export const getCartService = async () => {
    const items = await Cart.find();
    console.log(items);
    if (!items) {
        throw new Error("CART_NOT_FOUND");
    }

    return items;
}


export const addItemToCartService = async (user_id, product_id, quantity) => {

    if (!quantity || quantity <= 0) {
        throw new Error("INVALID_QUANTITY");
    }

    const product = await Product.findById(product_id);
    if (!product) {
        throw new Error("PRODUCT_NOT_FOUND");
    }

    const existingCart = await Cart.findOne({ user_id });

    if (!existingCart) {
        const cart = await Cart.create({
            user_id,
            items: [{
                item_id: product._id,
                title: product.title,
                description: product.description,
                quantity,
                price: product.price,
                total_price: quantity * product.price,
                category: product.category,
                images: product.images[0]
            }]
        });
        return cart;
    }

    const itemIndex = existingCart.items.findIndex(
        item => item.item_id.toString() === product_id
    );

    if (itemIndex > -1) {
        existingCart.items[itemIndex].quantity = quantity;
        existingCart.items[itemIndex].total_price =
            existingCart.items[itemIndex].quantity *
            existingCart.items[itemIndex].price;
    } else {
        existingCart.items.push({
            item_id: product._id,
            title: product.title,
            description: product.description,
            quantity,
            price: product.price,
            total_price: quantity * product.price,
            category: product.category,
            images: product.images[0]
        });
    }

    await existingCart.save();
    return existingCart;
};



export const updateCartService = async (user_id, product_id, quantity) => {
    const updatedCart = await Cart.findOne({ user_id });
    // console.log(updatedCart.items);

    if (!updatedCart) {
        throw new Error("CART_NOT_FOUND");
    }

    let itemIndex = 1;
    for (let i = 0; i <= updatedCart.items.length; i++) {

        if (updatedCart.items[i].item_id.equals(product_id)) {
            itemIndex = i
            break;
        }
    }
    // console.log(itemIndex);


    if (itemIndex < 0) {
        throw new Error("CAN_NOT_BE_UPDATED");
    }

    if (itemIndex > -1) {
        updatedCart.items[itemIndex].quantity = quantity;
        updatedCart.items[itemIndex].total_price = updatedCart.items[itemIndex].quantity * updatedCart.items[itemIndex].price;
    }
    // console.log(updatedCart);
    await updatedCart.save();

    return updatedCart;
}


export const deleteCartService = async ( userId, product_id,) => {
    const cart1 = await Cart.findOne({ user_id: userId });
    console.log(product_id);
    // console.log(cart1);

    if (!cart1) {
        throw new Error("CART_NOT_FOUND");
    }

     if (!mongoose.Types.ObjectId.isValid(product_id)) {
        throw new Error("INVALID_PRODUCT_ID");
    }

    const cart = await Cart.findOneAndUpdate(
        { user_id: userId },
        {
            $pull: {
                items: {
                    item_id: new mongoose.Types.ObjectId(product_id)
                }
            }
        },
        { new: true }
    );
    console.log(cart);

    return cart;
}