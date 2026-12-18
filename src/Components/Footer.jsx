import facebook from "../images/facebook.png"
import group from "../images/group.png"
import insta from "../images/insta.png"
import x from "../images/x.png"
import logo from "../images/logo2.png"


const Footer = () => {
    return <div className=" " style={{background:"#8C1AF6"}}>
        <div className=" row col-lg-10 mx-auto pt-4 pb-3">
            <div className="col-lg-6 py-2 ">
                <div className="  d-flex align-items-center text-white  pb-3">
                    <img
                        src={logo}
                        className=" d-block"
                        style={{ width: "22px", objectFit: "contain" }}
                        alt="Kio Web Solutions logo"
                    />
                    <p className="mb-0 ms-2 fw-medium" style={{ fontSize: '20px' }}>Shop Ease</p>
                </div>
                <p className="text-white col-8" style={{fontSize:"17px"}}>High quality products less quantity in price</p>
                <div className="d-flex gap-4">
                    <img className="" style={{width:"20px", height:"20px"}}  src={facebook} alt="" />
                    <img style={{width:"20px", height:"20px"}} src={x} alt="" />
                    <img style={{width:"20px", height:"20px"}} src={group} alt="" />
                    <img style={{width:"20px", height:"20px"}} src={insta} alt="" />
                </div>
            </div>
            <div className="col-lg-3 fs-5 py-2">
                <ul className=" list-unstyled text-white">
                    <li className="pb-3 fw-medium">Explore</li>
                    <li>Our Service</li>
                    <li>Team</li>
                    <li>Partners</li>

                </ul>
            </div>
            <div className="col-lg-3 py-2">
                <ul className=" list-unstyled text-white">
                    <li  className="pb-3 fs-5 fw-medium">Support</li>
                    <li>Contact Us</li>
                    <li>Give Us Feedback</li>
                    <li>About Us</li>
                </ul>
            </div>
        </div>
        <hr className="w-100 border border-1 border-secondary opacity-100 my-2" />
        <p className="text-center py-2 text-white">&copy; 2026 Kio Web Solution. All rights reserved.</p>
    </div>
}
export default Footer