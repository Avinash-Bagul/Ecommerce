import axios from "axios";
import { useEffect, useState } from "react";
import styled from "styled-components";
import { useGlobalData } from "../context/DataContext";

const CartStyle = styled.header`
    .btn{
        width: 100px;
    }
    .btn:hover{
        background-color: white;
        color: black;
    }
    button{
        border: none;
    }
    .deletebtn{
        width: max-content;
    }
    img{
        width: 80px;
    }
`

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [cartTotal, setCartTotal] = useState(1);
    const [productId, setProductId] = useState();
    const { isLogin, setIsLogin } = useGlobalData();


    const decrement = (cartId, itemId) => {
        // console.log(cartId, itemId);
        setCartItems(prev =>
            prev.map(cart =>
                cart._id === cartId
                    ? {
                        ...cart,
                        items: cart.items.map(i =>

                            i.item_id === itemId && i.quantity > 1
                                ? {
                                    ...i,
                                    quantity: i.quantity - 1,
                                    total_price: (i.quantity - 1) * i.price
                                }
                                : i
                        )
                    }
                    : cart
            )
        );
        // console.log(cartItems);
    };


    const increment = (cartId, itemId) => {
        // console.log(cartId, itemId);
        setCartItems(prev =>
            prev.map(cart => {
                // console.log(cart._id);
                if (cart._id === cartId) {
                    // console.log("cart found");

                    return cart._id === cartId
                        ? {
                            ...cart,
                            items: cart.items.map(i => {
                                if (i.item_id === itemId) {
                                    // console.log("item found");
                                    setProductId(i.item_id);
                                    setCartTotal(cartTotal + i.total_price);

                                    return i.item_id === itemId
                                        ? {
                                            ...i,
                                            quantity: i.quantity + 1,
                                            total_price: (i.quantity + 1) * i.price
                                        }
                                        : i
                                } else {
                                    // console.log("item not found");
                                    // console.log(i._id, itemId);
                                    return i;
                                }
                            }
                            )

                        }
                        : cart
                } else {
                    console.log("item not found");
                    return cart;
                }
            }
            )
        );
        // console.log(cartItems);
    };

    const fetchCart = async () => {
        const res = await axios.get("http://localhost:7000/api/cart", {
            withCredentials: true
        });
        console.log(res.data);
        setCartItems(res.data.items);
        // console.log(cartTotal);
    };

    useEffect(() => {
        const total = cartItems.reduce((sum, cart) => {
            return sum + cart.items.reduce((acc, item) => {
                return acc + item.total_price;
            }, 0);
        }, 0);

        setCartTotal(total);
    }, [cartItems]);


    useEffect(() => {
        fetchCart();
    }, []);

    const userid = "6969f34fa02e2604ac8b2d84";
    const updateQuantityServer = async (userId, product_id, quantity) => {
        // console.log(quantity);

        try {
            if (quantity > 0) {

                //  throw new Error("Error throwed")
                await axios.put(
                    `http://localhost:7000/api/cart/updateCart/${userId}`,
                    {
                        product_id,
                        quantity
                    },
                    {
                        withCredentials: true
                    }
                );

            }

        } catch (err) {
            console.error(err.message);
            fetchCart();
        }
    }

    const deleteItem = async (userid, itemId) => {
        try {
            await axios.delete(
                `http://localhost:7000/api/cart/delete/${itemId}`,
                {
                    data: {
                        userid
                    }
                },
                {
                    withCredentials: true
                }

            );

            fetchCart();

        } catch (error) {
            console.log("error", error);
        }
    }

    useEffect(() => {
        // console.log(cartItems);
    }, [cartItems]);


    return (
        <CartStyle className="container ">
            {cartItems.map((cart) =>
                cart.items.map((item) =>
                    <div className="row align-items-center mb-3 my-3" key={item._id}>
                        <div className="col-2">
                            <img
                                src={item.images?.[0] || "/placeholder.png"}
                                alt={item.title}
                            // className="img-fluid"
                            />
                        </div>

                        <div className="col-4">
                            <p className="fw-bold">{item.title}</p>
                            <small className="text-muted">{item.description}</small>
                        </div>

                        <div className="col-2 d-flex justify-content-center align-items-center">
                            <p>₹{item.price}</p>
                        </div>

                        <div className="col-2 d-flex justify-content-center align-items-center">
                            <div className="btn btn-outline-dark d-flex justify-content-between align-items-center fw-bold">
                                <button className=" bg-transparent"
                                    onClick={() => {
                                        decrement(cart._id, item.item_id);
                                        updateQuantityServer(cart.user_id, item.item_id, item.quantity - 1)
                                    }}>
                                    -</button>
                                <p>{item.quantity}</p>
                                <button className=" bg-transparent" onClick={() => {
                                    increment(cart._id, item.item_id);
                                    updateQuantityServer(cart.user_id, item.item_id, item.quantity + 1)
                                }}>+</button>
                            </div>
                        </div>

                        <div className=" col-2 d-flex justify-content-around align-items-center">
                            <p className="fw-bold">₹{item.total_price}</p>
                            <button className="btn deletebtn fs-2 fw-bold" onClick={() => deleteItem(cart.user_id, item.item_id)}><ion-icon name="close-circle-outline"></ion-icon></button>
                        </div>
                        <hr className="mt-3" />

                    </div>


                )
            )}
            <p className="text-end">SubTotal: {cartTotal}</p>
        </CartStyle>
    );
};

export default Cart;
