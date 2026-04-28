import styled from 'styled-components';
import heroimg from '../assets/heroImg1.jpg'
import { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router';
const API = import.meta.env.VITE_BACKEND_API;
// console.log(API);

const Hero = styled.header`
    background-image: url(${heroimg});
    background-size: cover;
    background-repeat: no-repeat;

    button{
        border-radius: 0%;
        background-color: white;
    }

`

const Featured = styled.header`
    .img{
        height: 200px;
        width: 200px;
    }
     .category{
        cursor: pointer;
    }
`

const Home = () => {
    const navigate = useNavigate();
    const [isloading, setLoading] = useState(true)
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const res = await axios.get(`http://localhost:7000/api/products`);
            // console.log(res.data.products);
            setData(res.data.products);
            setLoading(false);
        }
        fetchData();
    }, [isloading])

    const categoryFilter = (cat) => {
        console.log(cat);
        navigate(`/shop?category=${cat}`);
    }


    if (isloading) {
        return (
            <>
                <h1 className='text-center h-100vh align-content-center'>Loading.....</h1>
            </>
        )
    } else {


        return (
            <>
                <Hero className="container h-100vh d-flex flex-column justify-content-center my-5">
                    <div className="head h-25 text-light px-3">
                        <div className="title">
                            <h1>Flipcart</h1>
                        </div>
                        <div className="desc py-3">
                            <p className='fs-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non asperiores sit laboriosam similique, incidunt quae?</p>
                        </div>
                        <div className="btn p-0">
                            <button className='btn text-uppercase'>Buy 1 Get 1</button>
                        </div>
                    </div>
                </Hero>

                <Featured className='container d-flex flex-column justify-content-center align-items-center my-5'>
                    <div className="subHead">
                        <h2 className='fw-bold text-uppercase'>Featured Products</h2>
                    </div>

                    <div className="row w-100 my-5 text-center category">

                        {data.map((item, index) => {
                            if (index <= 3) {
                                return <div className="col-3" key={index} onClick={ () => {categoryFilter(item.category)}}>
                                    <div className="image">
                                        <img src={item.images[0]} alt="productImg" className='img' />
                                        <div className="category mt-3">
                                            <p className='fs-5 text-uppercase fw-bold'>{item.category}</p>
                                        </div>
                                    </div>
                                </div>
                            }
                            return
                        })}
                    </div>

                </Featured>
            </>
        )
    }
}

export default Home;