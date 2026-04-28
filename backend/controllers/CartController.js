import { addItemToCartService, deleteCartService, getCartService, updateCartService } from "../services/cartServices.js";


export const getCart = async (req, res) => {
    try {
        console.log(req.user);
        const items = await getCartService();

        return res.status(200).json({ msg: "Cart items fetched successfully", items });
    } catch (error) {
        if (error.message === "CART_NOT_FOUND") {
            return res.status(404).json({ msg: "Cart items not found" });
        }
        return res.status(500).json({ msg: "Server Error", error: error.message });
    }
}

export const additem = async (req, res) => {
   console.log(req.body);
   console.log(req.user);

    
    try {
        const cart = await addItemToCartService(req.body.userId, req.params.id, req.body.quantity);

        return res.status(200).json({ msg: "Item added successfully", cart });
    } catch (error) {
        if (error.message === "PRODUCT_NOT_FOUND") {
            return res.status(404).json("Product not found");
        }
        else if(error.message === "INVALID_QUANTITY"){
            return res.status(400).json({msg: "Invalid quantity"})
        }
        else if(error.message === "CANNOT_BE_UPDATED"){
             return res.status(400).json({ msg: "Cannot be updated" });
        }
        else if (error.message === "CART_NOT_FOUND") {
            return res.status(404).json({ msg: "Cart items not found" });
        }
        return res.status(500).json({ msg: "Server Error", error: error.message });
    }
}


export const updateCart = async (req, res) => {
    const product_id = req.body.product_id;
    // const q = req.body.quantity;
    try {

        const updatedCart = await updateCartService(req.params.id, product_id,  req.body.quantity);
        console.log(updatedCart);
        return res.status(200).json({ msg: "Cart updated successfully", updatedCart })

    } catch (error) {

        if (error.message === "CART_NOT_FOUND") {
            return res.status(404).json({ msg: "Cart not found for update" });
        }
        else if(error.message === "CAN_NOT_BE_UPDATED"){
            return res.status(400).json({msg: "Can not be updated"});
        }

        console.log(error);
        return res.status(500).json({ msg: "Server error", error : error.message});
    }
}



export const deleteCart = async (req, res) => {
    console.log(req.body);
    console.log(req.params.id);
    try {
        const deletedItem = await deleteCartService(req.body.userid , req.params.id);

        return res.status(200).json({ msg: "Cart item delted successfully", deletedItem });
    } catch (error) {
        if (error.message === "CART_NOT_FOUND") {
            return res.status(404).json({ msg: "Cart not found for update" });
        }
        return res.status(500).json({ msg: "Server error", error: error.message });
    }
}