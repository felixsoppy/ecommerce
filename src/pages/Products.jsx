import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar"
import Search from "../Components/Search"
import Footer from "../Components/Footer";
import { useSearchParams } from "react-router-dom";
import AllProducts from "../Components/AllProducts";
const Products = ({ products, user }) => {
    const [selectedCategory, setSelectedCategory] = useState("All Available Products");
    const [searchParams] = useSearchParams();
    useEffect(() => {
        const category = searchParams.get("category") || "All Available Products";
        setSelectedCategory(category);

    }, [searchParams])
    const filteredProducts =
        selectedCategory === "All Available Products"
            ? products
            : products.filter(
                (product) => product.category === selectedCategory
            );

    return <>
        <Navbar user={user} />
        <Search selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <AllProducts products={products} filteredProducts={filteredProducts} user={user} selectedCategory={selectedCategory} />
        <Footer />


    </>
}
export default Products