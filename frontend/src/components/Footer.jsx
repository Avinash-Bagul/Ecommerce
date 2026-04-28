import { useState } from "react";
import styled from "styled-components";

const FooterStyle = styled.header`
    button{
        outline: none;
        height: 50px;
    }
`


const Footer = () => {
    return (
        <>

            <FooterStyle className="container">
                <div className="row my-5">
                    <div className="col-6">
                        <div className="head">
                            <p className="fs-1">NewsLetter</p>
                            <p className="fs-5 ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse culpa alias, recusandae vitae sequi fugit officia odio impedit quasi temporibus?</p>
                        </div>
                    </div>
                    <div className="col-6 d-flex justify-content-evenly align-items-center">
                        <button className="btn bg-light w-50 border border-3 text-uppercase">Email Address</button>
                        <button className="btn bg-light w-25 border border-3 text-uppercase bg-dark text-light">Subscribe</button>
                    </div>
                </div>
                <div className="row my-5">
                    <div className="fhead col-3">
                        <p className="fs-5 fw-bold">Category</p>
                        <ul type='none'>
                            <li>Category1</li>
                            <li>Category2</li>
                            <li>Category3</li>
                            <li>Category4</li>
                        </ul>
                    </div>
                    <div className="fhead col-3">
                        <p className="fs-5 fw-bold">Customer Service</p>
                        <ul type='none'>
                            <li>Menu1</li>
                            <li>Menu2</li>
                            <li>Menu3</li>
                            <li>Menu4</li>
                        </ul>
                    </div>
                     <div className="fhead col-3">
                        <p className="fs-5 fw-bold">My Account</p>
                        <ul type='none'>
                            <li>Order Status</li>
                            <li>Saved Products</li>
                            <li>My Returns</li>
                            <li>Menu4</li>
                        </ul>
                    </div>
                     <div className="fhead col-3">
                        <p className="fs-5 fw-bold">Others</p>
                        <ul type='none'>
                            <li>Find store</li>
                            <li>Terms & Conditions</li>
                            <li>Privacy Policy FAQ</li>
                            <li>Menu4</li>
                        </ul>
                    </div>
                </div>
            </FooterStyle>
        </>
    )
}

export default Footer;