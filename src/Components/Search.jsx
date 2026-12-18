

const Search = ({ selectedCategory, setSelectedCategory }) => {
    return <>
        <div className="col-lg-10 mx-auto mt-5 px-2 ">
            <p className="fs-3 fw-bold py-4"> Products</p>
            <div className="col-lg-9   mx-auto   " >
                <div className="row mx-auto">
                    <div className="col-7">
                    <input className=" form-control" type="search" placeholder='Search for Products'></input>

                    </div>
                    <div className="col-5 d-flex align-content-center  ">
                        <select
                        
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="All Available Products">All Categories</option>
                            <option value="Fashion & Apparel">Fashion</option>
                            <option value="Electronics & Gadgets">Gadgets</option>
                            <option value="Beauty & Personal Care">Beauty</option>
                            <option value="Home & Kitchen">Home & Kitchen</option>
                        </select>

                    </div>
                </div>
            </div>
        </div>
    </>
}
export default Search