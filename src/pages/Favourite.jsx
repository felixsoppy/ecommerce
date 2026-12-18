import Navbar from "../Components/Navbar"
import { Link } from "react-router-dom"
import Del from "../images/delete.svg"
import { database } from "../Firebase"
import { ref, remove } from "firebase/database"

const Favourite = ({ user }) => {
    const like = Object.entries(user?.like || [])
    const del = (id) => {
       const delref = ref(database, `users/${user.id}/like/${id}/`)
        remove(delref)
    }
    return <>
        <Navbar user={user} />
        <div className="px-2 ">
            <div style={{ paddingTop: "70px" }}>
                <p >Your Favourite ({like.length || 0})</p>
            </div>

            {
                user ?
                    (
                        like.map(([likeKey, product]) =>
                            <div className="d-lg-flex col-10 mb-3 border col-lg-8 mx-auto" key={likeKey}>

                                <div style={{ background: "#F8F9FA", height: "220px", width: "auto", minWidth:"280px" }} className="d-flex col-4 justify-content-center align-items-center ">
                                    <img src={product.image}
                                        className="card-img-top "
                                        style={{ minwidth: "70px", height: "90px", objectFit: "contain", width:"120px" }}
                                    />
                                </div>
                                <div className=" ms-lg-3 px-2 d-flex flex-column col-lg-6  justify-content-center align-items-center">
                                    <p className="fw-bold fs-6">{product.keywords?.[0]}</p>
                                    <p className="col-lg-8 text-center fw-medium"> {product.description}</p>


                                </div>
                                <div className=" my-4 ms-lg-auto  flex-row-reverse px-2  d-flex  flex-lg-column justify-content-between justify-content-lg-center align-content-between ">
                                    <img className="mb-lg-5 " onClick={()=>del(likeKey)} src={Del} />
                                    <p className="fw-medium">${product.priceCents}</p>



                                </div>
                            </div>))
                    : (<div className="d-flex justify-content-center ">
                        <Link className=" mt-4 col-2  mx-auto text-decoration-none " style={{ color: "#8C1AF6" }} to="/login">Login</Link>
                    </div>)
            }
        </div>
    </>
}
export default Favourite