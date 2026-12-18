import caro1 from '../images/caro1.jpg'
import caro2 from '../images/caro2.jpg'
import caro3 from '../images/caro 3.jpg'
import delivery from "../images/delivery.svg"
import payment from "../images/payment.svg"
import time from "../images/time.svg"
import { Link } from 'react-router-dom'


const Carousel = ({user}) => {
    return <>

        <div style={{marginTop:"80px"}}>
           {user && ( <div className='d-flex justify-content-end me-3'>
                <p className='fw-medium '>Welcome {user?.lastName}</p>
            </div>) || <div className='d-flex justify-content-end'><Link className=' me-3 border-0 px-4 py-1 my-2 text-white rounded-2  text-decoration-none' style={{backgroundColor:"#8C1AF6"  }} to='/login' >Login</Link></div>}
            <div id="carouselExampleAutoplaying" className="carousel slide " data-bs-ride="carousel">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={caro1} className="d-block w-100" alt="..."/>
                    </div>
                    <div className="carousel-item">
                        <img src={caro2} className="d-block w-100" alt="..."/>
                    </div>
                    <div className="carousel-item">
                        <img src={caro3} className="d-block w-100" alt="..."/>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
            <div>
                <div className='col-lg-10 mx-auto py-5 d-flex flex-wrap gap-3  px-5'>
                    <div className='d-flex flex-grow-1 bg-body-tertiary py-3 rounded-4 justify-content-center'>
                        <img style={{width:"60px", height:"auto"}} src={delivery} alt="Delivery" />
                        <div className='ms-3'>
                            <p className='fs-4 fw-medium'>Free Shipping</p>
                            <p> On orders of over $50</p>
                    
                        </div>
                    </div>
                     <div className='d-flex flex-grow-1 bg-body-tertiary py-3 px-2 rounded-4 justify-content-center' >
                        <img style={{width:"60px", height:"auto"}} src={payment} alt="Delivery" />
                        <div className='ms-3'>
                            <p className='fs-4 fw-medium'>Secure Payment</p>
                            <p> 100% secure </p>
                    
                        </div>
                    </div>
                     <div className='d-flex flex-grow-1 bg-body-tertiary py-3 px-2 rounded-4 justify-content-center' >
                        <img style={{width:"60px", height:"auto"}} src={time} alt="Delivery" />
                        <div className='ms-3'>
                            <p className='fs-4 fw-medium'>24/7 Support</p>
                            <p> We're to help</p>
                    
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}
export default Carousel