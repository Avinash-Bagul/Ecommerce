import Product from "../../models/ProductModel.js";


const getProductsService = async () => {

    const products = await Product.find();

    if(!products){
        throw new Error("PRODUCT_NOT_FOUND");
    }

    return products;
}

export default getProductsService;