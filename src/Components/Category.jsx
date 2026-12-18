import arrow from "../images/arrow.svg"
import gadgets from "../images/gadgets.png"
import fashion from "../images/fashion.png"
import Home from "../images/Home.png"
import beauty from "../images/beauty.png"
import { useState } from "react"
import cart from "../images/cart.svg"
import cart2 from "../images/cart2.svg"
import favorite from "../images/favorite.svg"
import favorite2 from "../images/favorite2.svg"
import graphics from "../images/graphics.jpg"
import { Link } from "react-router-dom"



const Category = ({ products }) => {
    const [selectedActions, setSelectedActions] = useState({})
    const catgories = [

        "Beauty & Personal Care",
        "Fashion & Apparel",
        "Electronics & Gadgets",
        "Home & Kitchen"
    ]
    const toggleAction = (category, action) => {
        setSelectedActions((current) => ({
            ...current,
            [category]: {
                ...current[category],
                [action]: !current[category]?.[action]
            }
        }))
    }

    return (

        <>
            <div className="col-lg-10 px-3 mx-auto">
                <p></p>
                <div className="d-flex ">
                    <p className="fw-bold fs-4">Shop by Category</p>
                    <Link to='/products' className="ms-auto text-decoration-none" style={{ color: "#8C1AF6" }}>View All <img src={arrow} alt="" /></Link>
                </div>
                <div className="row g-2 py-4">
                    <Link to="/products?category=Electronics%20%26%20Gadgets" className="col-3 d-flex flex-column align-items-center text-decoration-none text-black ">
                        <div className="d-flex align-items-center justify-content-center" style={{ width: "min(150px, 100%)", aspectRatio: "1", borderRadius: "50%", background: "#cecece" }}>
                            <img style={{ width: "70%", height: "auto" }} src={gadgets} alt="Gadgets" />
                        </div>
                        <p className="fs-6 fw-bold ">GadGets</p>
                    </Link>
                    <Link to="/products?category=Fashion%20%26%20Apparel" className="col-3 d-flex flex-column align-items-center text-decoration-none text-black ">
                        <div className="d-flex align-items-center justify-content-center" style={{ width: "min(150px, 100%)", aspectRatio: "1", borderRadius: "50%", background: "#fce0e0" }}>
                            <img style={{ width: "70%", height: "auto" }} src={fashion} alt="Gadgets" />
                        </div>
                        <p className="fs-6 fw-bold ">Fashion</p>
                    </Link>
                    <Link to="/products?category=Home%20%26%20Kitchen" className="col-3 d-flex flex-column align-items-center text-decoration-none text-black ">
                        <div className="d-flex align-items-center justify-content-center" style={{ width: "min(150px, 100%)", aspectRatio: "1", borderRadius: "50%", background: "#fce2c3" }}>
                            <img style={{ width: "70%", height: "auto" }} src={Home} alt="Gadgets" />
                        </div>
                        <p className="fs-6 fw-bold ">Home and Living</p>
                    </Link>
                    <Link to="/products?category=Beauty%20%26%20Personal%20Care" className="col-3 d-flex flex-column align-items-center text-decoration-none text-black ">
                        <div className="d-flex align-items-center justify-content-center" style={{ width: "min(150px, 100%)", aspectRatio: "1", borderRadius: "50%", background: "#ffc78f" }}>
                            <img style={{ width: "50%", height: "auto" }} src={beauty} alt="Gadgets" />
                        </div>
                        <p className="fs-6 fw-bold ">Beauty</p>
                    </Link>

                </div>
                <div>
                    <div className="d-flex ">
                        <p className="fw-bold fs-4">Featured Products</p>
                        <Link to='/products' className="ms-auto text-decoration-none" style={{ color: "#8C1AF6" }}>View All <img src={arrow} alt="" /></Link>

                    </div>
                    <div className="row align-items-stretch">
                        {
                            catgories.map((category) => {
                                const product = products.find(
                                    (item) => item.category === category
                                );
                                let favoriteClass = "";
                                let favorite2Class = "d-none";
                                let cartClass = "ms-3 d-none";
                                let cart2Class = "ms-3";

                                if (selectedActions[category]?.favorite) {
                                    favoriteClass = "d-none";
                                    favorite2Class = "";
                                }

                                if (selectedActions[category]?.cart) {
                                    cartClass = "ms-3";
                                    cart2Class = "ms-3 d-none";
                                }

                                return <div className="col-6 col-lg-3 py-3 d-flex" key={category}>
                                    <div className="card h-100 w-100 d-flex flex-column">

                                        <div style={{ background: "#F8F9FA", height: "200px" }} className="d-flex justify-content-center align-items-center">
                                            <img
                                                src={product?.image}
                                                className="card-img-top "
                                                style={{ width: "90px", height: "120px", objectFit: "contain", }}
                                                alt={product?.title}
                                            />
                                        </div>

                                        <div className="card-body flex-grow-1">
                                            <h5>{product?.keywords[0]}</h5>
                                            <p>{category}</p>
                                        </div>
                                        <div className="d-flex px-3">
                                            <p className=" fw-medium">${product?.priceCents}</p>
                                            <div className="ms-auto d-flex ">
                                                <div>
                                                    <img onClick={() => toggleAction(category, "favorite")} className={favoriteClass} src={favorite} alt="" id=""></img>
                                                    <img onClick={() => toggleAction(category, "favorite")} className={favorite2Class} src={favorite2} alt="" id=""></img>
                                                </div>
                                                <div>
                                                    <img onClick={() => toggleAction(category, "cart")} className={cartClass} src={cart} alt="" id=""></img>
                                                    <img onClick={() => toggleAction(category, "cart")} className={cart2Class} src={cart2} alt="" id=""></img>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            })
                        }
                    </div>
                </div>

            </div>
            <div className="mx-0 py-5 px-1" >
                <img style={{ width: "100%" }} src={graphics} alt="" />
            </div>
        </>
    )
}
export default Category