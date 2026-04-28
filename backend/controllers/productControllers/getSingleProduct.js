import getSingleProductService from "../../services/productServices/getSingleProductService.js";


const getSingleProduct = async (req, res) => {

    try {
        console.log(req.params.id);
        const singleProduct = await getSingleProductService(req.params.id);
        // console.log(singleProduct);
        return res.status(200).json({msg: "Product found ", singleProduct});

    } catch (error) {
        if(error.message === "PRODUCT_NOT_FOUND"){
            return res.status(404).json({msg: "Product not found", error});
        }
        return res.status(500).json({msg: "Server error", error: error.message});
    }
}

export default getSingleProduct;