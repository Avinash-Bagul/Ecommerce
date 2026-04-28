import { Link, useNavigate, useSearchParams } from 'react-router';
import heroimg from '../assets/heroImg.jpg';
import styled from 'styled-components';
import Products from './Products';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useGlobalData } from '../context/DataContext';

const ShopStyle = styled.header`
    background-color: gray;
    height: 100px;

    img{
        height: 60px;
        width: 60px;
    }
`

const Shop = () => {
    const [useParams, setSearchParams] = useSearchParams();
    const [productData, setProductData] = useState([]);
    const [cartData, setCartData] = useState([])
    // const [cat, setCat] = useState();
    const navigat = useNavigate();

    const categoryFromHome = useParams.get("category");
    // console.log(categoryFromHome);
    useEffect(() => {
        try {

            axios.get("http://localhost:7000/api/products")
                .then(res => setProductData(res.data.products));

            axios.get("http://localhost:7000/api/cart")
                .then(res => setCartData(res.data.items));

        } catch (error) {
            console.log(error);
        }
    }, []);




    const categories = [
        {
            id: 1,
            name: "Electronics",
            icon: "desktop-outline"
        },
        {
            id: 2,
            name: "Accessories",
            icon: "glasses-outline"
        },
        {
            id: 3,
            name: "Wearables",
            icon: "watch-outline"
        },
        {
            id: 4,
            name: "Cloths",
            icon: "shirt-outline"
        },
        {
            id: 5,
            name: "Footwear",
            icon: "footsteps-outline"
        },
        {
            id: 6,
            name: "Home Appliances",
            icon: "home-outline"
        }
    ]

    const filteredProducts = useMemo(() => {
        if (!categoryFromHome) return productData;
        return productData.filter(
            p => p.category === categoryFromHome
        );
    }, [productData, categoryFromHome]);


    return (
        <>
            <ShopStyle className="container">
                <div className="Cbanner h-100">
                    <div className="row h-100">
                        {categories.map((cat) => (
                            <div
                                key={cat.id}
                                className="col-2 d-flex flex-column justify-content-center align-items-center"
                            >
                                <Link
                                    to={`/shop?category=${cat.name}`}
                                    className="text-center"
                                >
                                    <ion-icon
                                        name={cat.icon}
                                        className="fs-2 text-dark"
                                    ></ion-icon>
                                    <p className=' text-capitalize'>{!cat.name ? "All" : cat.name}</p>
                                </Link>
                            </div>
                        ))}
                    </div>

                </div>
            </ShopStyle>

            <div className="container text-center my-5">
                <div className="content">
                    <div className="head my-5">
                        <p className="fs-1 fw-bold">{categoryFromHome}</p>
                    </div>
                    <div className="row products">
                        {filteredProducts.map((item, index) => {

                            return <Products
                                key={index}
                                category="Electronics"
                                title={item.title}
                                price={item.price}
                                img={item.images[0]}
                                // quantity={itemI.quantity}
                                itemId={item._id}
                                cartItems={cartData}
                                id={item._id}
                            />
                        })
                        }

                    </div>
                </div>
            </div>
        </>
    )

}

export default Shop;