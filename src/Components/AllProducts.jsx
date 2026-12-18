import { useEffect, useState } from "react"
import cart from "../images/cart.svg"
import cart2 from "../images/cart2.svg"
import favorite from "../images/favorite.svg"
import favorite2 from "../images/favorite2.svg"
import { database } from "../Firebase"
import { ref, set, push, remove } from "firebase/database"


const AllProducts = ({ filteredProducts, selectedCategory, user }) => {
    const [like, setLike] = useState({})
    const [carted, setCart] = useState({})
    const addLike = async (product) => {

        if (user) {
            const productRef = ref(database, `users/${user.id}/like/${product.id}`)
            if (like?.[product.id]) {
                await remove(productRef)
                setLike({ ...like, [product.id]: false })

            } else {
                await set(productRef, product)
                setLike({ ...like, [product.id]: true })

            }

        }



    }

    const addCart = async (product) => {
        if (user) {
            const cartRef = ref(database, `users/${user.id}/cart/${product.id}`)

            if (carted?.[product.id]) {
                await remove(cartRef)
                setCart({ ...carted, [product.id]: false })
            } else {
                await set(cartRef, product)
                setCart({ ...carted, [product.id]: true })


            }


        }
    }
    useEffect(() => {
        if (user?.cart || user?.like) {
            const cartItem = {}
            const likeItem = {}
            Object.values(user.cart ).forEach((product) => {
                cartItem[product.id] = true
            })
            Object.values( user.like).forEach((product) => {
                likeItem[product.id] = true
            })
            setCart(cartItem) 
            setLike(likeItem)

        } else {
            setCart({}) 
             setLike({})
        }
    }, user)


    return <>
        <div className="">
            <p className="fs-5 fw-medium text-center py-5">{selectedCategory}</p>
            <div className="row col-lg-10 mx-auto pb-5">
                {filteredProducts.map((product) => (
                    <div className="col-6 col-lg-3 py-3 d-flex" key={product.id}>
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
                                <p>{ }</p>
                            </div>
                            <div className="d-flex px-3">
                                <p className=" fw-medium">${product?.priceCents}</p>
                                <div className="ms-auto d-flex ">
                                    <div>
                                        <img
                                            onClick={() => addLike(product)}
                                            src={like[product.id] ? favorite2 : favorite}
                                            alt=""
                                        />
                                    </div>
                                    <div>
                                        <img
                                            onClick={() => addCart(product)}
                                            className="ms-2"
                                            src={carted[product.id] ? cart : cart2}
                                            alt="cart"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </>
}
export default AllProducts