import { object } from "yup"
import cart from "../images/cart.svg"
import favorite from "../images/favorite.svg"
import logo from "../images/logo2.png"
import search from "../images/search.svg"
import { Link, useNavigate } from "react-router-dom"


const Navbar = ({ user }) => {
    const navigate = useNavigate()
    const carts = Object.entries(user?.cart || [])
    const likes = Object.entries(user?.like || [])
    


    return (
        <>
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top top-0">
                    <div className="container-fluid">
                        <div className="d-flex  align-content-center">
                            <img style={{ height: "30px" }} src={logo}></img>
                            <Link className="navbar-brandb fs-4 ms-1 fw-medium text-decoration-none " style={{ color: "purple" }} to="/">Shop Ease</Link>
                        </div>

                          <div className="collapse navbar-collapse" id="navbarText">
                            <ul className="navbar-nav me-auto ms-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link className="nav-link " aria-current="page" to='/'>Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/products">Products</Link>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="#">Orders</a>
                                </li>
                            </ul>

                        </div>

    
                            <span className="navbar-text d-flex gap-4  " style={{}}>
                                <div onClick={() => navigate("/favourite")}>
                                    <img src={favorite} alt="" id="" style={{ position: "relative" }}></img>
                                    <p style={{ position: "absolute", minWidth: "16px", padding: "2px", fontSize: "12px", fontWeight: "bold", marginTop: "-10px", marginLeft: "10px" }}>{likes.length || 0}</p>
                                </div>
                                <div onClick={() => navigate("/cart")}>
                                    <img style={{ position: "relative" }} src={cart} alt="" id="" ></img>
                                    <p style={{ position: "absolute", marginTop: "-11px", marginLeft: "12px", minWidth: "16px", height: "16px", padding: "2px", fontSize: "12px", fontWeight: "bold", textAlign: "center", }}>
                                        {carts.length || 0}
                                    </p>
                                </div>

                            </span>
                             <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>
                      
                </nav>
            </div>

        </>
    )
}

export default Navbar
