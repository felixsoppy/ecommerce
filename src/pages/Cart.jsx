
import { useNavigate } from "react-router-dom"
import Navbar from "../Components/Navbar"
import { useEffect, useState } from "react"
import del from "../images/delete.svg"
import { ref, remove } from "firebase/database"
import { database } from "../Firebase"


const Cart = ({ user }) => {
    const Carted = Object.entries(user?.cart || [])
    const [number, setNumber] = useState({})
    const navigate = useNavigate()
    const [Shipfee, setShipFee] = useState()
    const Add = (id) => {

        setNumber({ ...number, [id]: (number[id] || 1) + 1 })

    }
    const Minus = (id) => {
        if ((number[id] || 1) > 1) {
            setNumber({
                ...number,
                [id]: number[id] - 1
            })
        }
    }
    const Del = (CartKey) => {
        const delRef = ref(database, `users/${user.id}/cart/${CartKey}/`)
        remove(delRef)


    }
    const Sub = Carted.reduce((total, [Cartkey, cart]) => {
        return total + cart.priceCents * (number[cart.id] || 1)
    }, 0)



    return <>
        <div>
            <Navbar user={user} />
            <div className="px-3">
                <p className="fw-medium fs-4 " style={{ paddingTop: "70px" }}>Your cart ({Carted.length || 0})</p>

                {
                    user ?
                        (
                            Carted.map(([CartKey, Cart]) =>
                                <div className="d-flex mb-3 border col-lg-8 mx-auto" key={CartKey}>

                                    <div style={{ background: "#F8F9FA", height: "180px", width: "190px" }} className="d-flex  justify-content-center align-items-center ">
                                        <img src={Cart.image}
                                            className="card-img-top "
                                            style={{ width: "70px", height: "90px", objectFit: "contain", }}
                                        />
                                    </div>
                                    <div className=" ms-3 d-flex flex-column justify-content-center align-items-center">
                                        <p className="fw-bold fs-6">{Cart.keywords?.[0]}</p>
                                        <p className="fw-medium">${Cart.priceCents}</p>
                                        <div className="d-flex">
                                            <button style={{ width: "30px", height: "25px", background: "#8C1AF6" }} className="text-white border-0 " onClick={() => Minus(Cart.id)}>-</button>
                                            <p className="d-flex justify-content-center border fw-medium" style={{ width: "40px", height: "25px" }}>{number[Cart.id] || 1}</p>
                                            <button style={{ width: "30px", height: "25px", background: "#8C1AF6" }} className="text-white border-0 " onClick={() => Add(Cart.id)}>+</button>
                                        </div>

                                    </div>
                                    <div className=" my-4 ms-auto me-3">
                                        <img className="mb-5 mx-auto" onClick={() => Del(CartKey)} src={del} />
                                        <p className="mt-3 fw-medium">
                                            ${((number[Cart.id] || 1) * Cart.priceCents).toFixed(2)}

                                        </p>

                                    </div>
                                </div>))
                        : (<div className="d-flex justify-content-center ">
                            <button className="text-white mt-4 col-5 border-0 rounded-3 mx-auto" style={{ background: "#8C1AF6" }} onClick={() => navigate("/login")}>Login</button>
                        </div>)
                }

            </div>
            {user && <div className="col-lg-8 mx-auto px-2 ">
                <div className="border px-3 py-3" >
                    <div className="d-flex justify-content-between">
                        <p className="fw-medium">Subtotal</p>
                        <p className="fw-medium">${Sub}</p>
                    </div>
                    <div className="d-flex justify-content-between">
                        <p className="fw-medium">Shipping</p>
                        <p className="fw-medium">{Shipfee?.price || "free"}</p>
                    </div>
                </div>

                <div className="d-flex px-2 justify-content-between border mt-2">
                    <p className="fw-bold">Total</p>
                    <p className="fw-bold">${Shipfee?.price || Sub}</p>
                </div>
                <div className="d-flex flex-column  justify-content-center">
                    <button className="col-7 mx-auto text-white mt-3  border-0 rounded-3 " style={{ background: "#8C1AF6" }} onClick={()=>navigate("/shipping")}>Proceed to checkout</button>
                    <button className="col-7 mx-auto mt-3 border-0 rounded-3 " onClick={()=> navigate("/products")} style={{ color: "#8C1AF6" }}>Continue Shopping</button>
                </div>
            </div>}
        </div>

    </>
}
export default Cart
