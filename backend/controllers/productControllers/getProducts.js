import getProductsService from "../../services/productServices/getProductService.js";


const getProducts = async (req, res) => {
    // console.log(req);

    try {

        const products = await getProductsService();
        // console.log(products);
        return res.status(200).json({ msg: "Products fetched successfully", products });

    } catch (error) {

        if (error.message === "PRODUCT_NOT_FOUND") {
            return res.status(404).json({ msg: "Products not found" });
        }
        return res.status(500).json({ msg: "Server error", error })
    }
}

export default getProducts;