import Carousel from "../Components/Carousel"
import Category from "../Components/Category"
import Footer from "../Components/Footer"
import Navbar from "../Components/Navbar"

const Home = ({ products, user}) =>{
    return<>
    <div>
        <Navbar user={user}  />
        <  Carousel user={user} />
        <Category products={products} />
        <Footer />
    </div>
    </>
}
export default Home