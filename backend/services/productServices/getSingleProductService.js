import Product from "../../models/ProductModel.js";


const getSingleProductService =  async (id) => {

    const singleProduct = await Product.findById(id);
    console.log(singleProduct);

    if(!singleProduct){
        throw new Error("PRODUCT_NOT_FOUND");
    }

    return singleProduct;
} 

export default getSingleProductService;