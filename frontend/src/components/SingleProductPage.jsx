import { useNavigate, useParams } from "react-router";
import { useGlobalData } from "../context/DataContext"
import { useEffect, useState } from "react";
import styled from "styled-components";
import Products from "./Products";
import axios from "axios";


const Productstyle = styled.header`
    .mainImg{
        height: 400px;
        width: 400px;
    }
    .smallImg{
        height: 50px;
        width: 50px;
    }
    .quantity .btn{
        width: 100px;
    }

    .btn:hover{
        background-color: white;
        color: black;
    }
    button{
        outline: none;
        border: none;
    }
    .add{
        border-radius: 0;
    }
`


const SingleProductPage = () => {
    const { id } = useParams();
    // const { data } = useGlobalData();
    const [data, setData] = useState([]);
    const [quantity, setQuantity] = useState(1);
    const navigate = useNavigate();
    const [relatedProducts, setRelatedProducts] = useState([]);


    useEffect(() => {
        const fetchProducts = async () => {
            const res = await axios.get(`http://localhost:7000/api/product/${id}`);
            // console.log(res);
            // setData(res.data)
            setData(res.data.singleProduct);
        }

        fetchProducts();
    }, [id])


     useEffect(() => {
        const fetchProducts = async () => {
            const res = await axios.get(`http://localhost:7000/api/products`);
            const filteredData = res.data.products.filter((item) => {
                // console.log(item.category, data.category);
                return item.category === data.category && item._id !== data._id;
            })
            // setData(res.data)
            // console.log(filteredData);
            setRelatedProducts(filteredData);
        }

        fetchProducts();
    }, [data])
    // const relatedProducts = data.filter((item) => {
    //     return item.category === data[0].category && item._id !== data[0]._id;
    // });
    const userId = "6969f34fa02e2604ac8b2d84";

    const addToCart = async (id) => {
        try {
            console.log(id);
            console.log(quantity);
            const res = await axios.post(`http://localhost:7000/api/cart/add/${id}`, { userId, quantity }, { withCredentials: true });
            console.log(res);
            navigate('/cart')
        } catch (error) {
            console.log(error);
        }
    }

    const decrement = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    }

    const increment = () => {
        setQuantity(quantity + 1);
    }

    return (
        <>
            <Productstyle className="container d-flex flex-column justify-content-evenly align-items-center my-5 ">
                <div className="row w-100">

                    <div className="img col-6 d-flex justify-content-center">
                        <img src={data?.images?.[0]} alt="" className="mainImg" />
                    </div>
                    <div className="details col-6">
                        <div className="head">
                            <h3>{data?.title}</h3>
                            <p>{data?.description}</p>
                        </div>
                        <div className="available d-flex align-items-center my-2">
                            <p className="fw-bold pe-4">Also Available in </p>
                            <img src={data?.images?.[0]} alt="" className="smallImg" />
                            <img src={data?.images?.[0]} alt="" className="smallImg" />
                        </div>
                        <div className="quantity d-flex align-items-center my-2">
                            <p className="pe-3">QTY:</p>
                            <div className="btn btn-outline-dark d-flex justify-content-between align-items-center fw-bold">
                                <button className=" bg-transparent" onClick={decrement}>-</button>
                                <p>{quantity}</p>
                                <button className=" bg-transparent" onClick={increment}>+</button>
                            </div>
                        </div>
                        <div className="price my-4 fw-bold fs-3">
                            <p>Rs {data?.price}</p>
                        </div>
                        <button className="btn btn-dark text-capitalize add" onClick={() => { addToCart(data[0]._id) }}

                        >Add to Cart</button>
                    </div>
                </div>
                <div className="row w-100 my-5 justify-content-center text-center">
                    <h3 className=" text-uppercase">Similar Products</h3>
                    {relatedProducts.map((item, index) => {
                        return <Products
                            key={index}
                            category="Electronics"
                            title={item.title}
                            price={item.price}
                            img={item.images[0]}
                            quantity=""
                            id={item._id}
                        />
                    })}
                </div>
            </Productstyle>
        </>
    )
}

export default SingleProductPage;