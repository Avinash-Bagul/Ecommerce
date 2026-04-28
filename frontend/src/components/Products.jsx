import styled from "styled-components";
import heroimg from '../assets/heroImg.jpg'
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";

const ProductStyle = styled.header`
    .col-3{
        height: 350px;
    }
    img{
        height: 200px;
        width: 200px;
    }
    button{
        border-radius: 0;
    }
    .btn-outline-dark{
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
`


const Products = (props) => {
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);

    const cartItem = props.cartItems
        ?.flatMap(cart => cart.items)
        .find(item => item.item_id === props.itemId);

    // console.log(cartItem);

    useEffect(() => {
        if (cartItem) {
            setQuantity(cartItem.quantity);
        }
    }, [cartItem]);


    const userId = "6969f34fa02e2604ac8b2d84";
    const changeQuantity = async (newquantity) => {
        try {
            console.log(cartItem.item_id);
            // console.log(quantity);
            const res = await axios.post(`http://localhost:7000/api/cart/add/${cartItem.item_id}`, { userId, quantity: newquantity }, { withCredentials: true });
            console.log(res);
            // navigate('/cart')
        } catch (error) {
            console.log(error);
        }
    }

    const addToCart = async (id) => {
        try {
            console.log(id);
            console.log(quantity);
            const res = await axios.post(`http://localhost:7000/api/cart/add/${id}`, { userId, quantity }, { withCredentials: true });
            console.log(res);
            // navigate('/cart')
        } catch (error) {
            console.log(error);
        }
    }

    const decrement = () => {
        const newquantity = quantity - 1;
        if (quantity > 1) {
            setQuantity(newquantity);
            changeQuantity(newquantity);
        }
    }

    const increment = () => {
        const newquantity = quantity + 1;
        setQuantity(newquantity);
        changeQuantity(newquantity);
    }

    const singlePage = (id) => {
        console.log(id);
        navigate(`/shop/${id}`)
    }



    return (
        <>
            <ProductStyle className="col-3 d-flex flex-column justify-content-between align-items-center my-5" onClick={() => {
                singlePage(props.id);
            }}>
                <img src={props.img} alt="" />
                <p>{props.title}</p>
                <p className="my-2">Rs. {props.price}</p>

                {cartItem ? (
                    <div
                        className="btn btn-outline-dark d-flex justify-content-between align-items-center fw-bold"
                        onClick={(e) => e.stopPropagation()} // prevent navigation
                    >
                        <button className="bg-transparent" onClick={decrement}>-</button>
                        <p>{quantity}</p>
                        <button className="bg-transparent" onClick={increment}>+</button>
                    </div>
                ) : (
                    <button
                        className="btn bg-dark text-light"
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(props.itemId);
                        }}

                    >
                        ADD TO CART
                    </button>
                )}
            </ProductStyle>
        </>
    )
}

export default Products;