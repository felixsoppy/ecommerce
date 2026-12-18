import { useEffect, useState } from "react"
import Navbar from "../Components/Navbar"
import { push, ref, set } from "firebase/database"
import { database } from "../Firebase"
import { useNavigate } from "react-router-dom"
import { object } from "yup"

const Shipping = ({ user }) => {
    const states = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi",
        "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
        "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo",
        "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
        "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger",
        "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers",
        "Sokoto", "Taraba", "Yobe", "Zamfara",
        "Federal Capital Territory (FCT)"
    ]
    const [Name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [Address, setAddress] = useState("")
    const [City, setCity] = useState("")
    const [state, setState] = useState("")
    const [Postal, setPostal] = useState("")
    const ship = Object.entries(user?.Shipping || {})
    const cart = Object.entries(user?.cart || {})
    const navigate = useNavigate()
    const [address, setaddress] = useState("")
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (user) {
            if (address) {
                const addressref = ref(database, `users/${user.id}/address`)
                await set(addressref, address)
            } else {
                const shipInfo = { Name, Email, Address, City, state, Postal }
                const shipref = ref(database, `users/${user.id}/Shipping`)
                await push(shipref, shipInfo)

                const addressref = ref(database, `users/${user.id}/address`)
                await set(addressref, shipInfo)
            }
        } else {
            console.log("user doesn't exist")
        }

    }

    useEffect(() => {
        if (!user) {
            navigate("/login")
        }
    }, [user, navigate])

    const Payment = async () => {
        if (!address) {
            alert("please select an address")
        } else {
            const shipAddressref = ref(database, `users/${user.id}/shipAdress`)
            await push(shipAddressref, address)
            console.log(address)

        }


    }


    return <>
        <Navbar user={user} />
        <div className="px-2" style={{ paddingTop: "70px" }}>
            <p className="fw-bold fs-4 mb-4 ">
                Shipping Info / form
            </p>

            <form className="col-10 col-lg-6 mx-auto px-4 py-4" onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text" value={Name} onChange={(e) => setName(e.target.value)} placeholder="Oke Isaiah" className="w-100 mb-3 border border-2" />
                <label>Email</label>
                <input type="email" value={Email} onChange={(e) => setEmail(e.target.value)} placeholder="okeisaiah1gmail.com" className="w-100 mb-3 border border-2" />
                <label>Address</label>
                <input type="text" value={Address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Main Street  " className="w-100 mb-3 border border-2" />
                <label>City</label>
                <input type="text" value={City} onChange={(e) => setCity(e.target.value)} placeholder="Ogbomoso" className="w-100 mb-3 border border-2" />
                <div className="d-flex  justify-content-between">
                    <div className="col-5 ">
                        <label>State</label>
                        <select className="w-100 border border-2" value={state} onChange={(e) => setState(e.target.value)} >
                            <option>Select your State</option>
                            {states.map((state) => <option key={state} value={state}  >
                                {state}
                            </option>)}
                        </select>
                    </div>
                    <div className=" col-5">
                        <label>Postal Code</label>
                        <input type="text" value={Postal} onChange={(e) => setPostal(e.target.value)} placeholder="21011" className="w-100 border border-1 " />
                    </div>
                </div>
                <button type="submit" className=" w-100 mx-auto text-white mt-5  border-0 rounded-3 " style={{ background: "#8C1AF6" }} >Save</button>

            </form>
            <p className="fs-4 fw-bold ">Shiping Info</p>
            {ship.map(([id, shipping]) =>
                <div key={id} className="   ">
                    <label className="col-lg-10 mx-auto d-block">
                        <input type="radio" name="shippingAddress" className="me-4 " value={address} checked={address.id === id} onChange={(() => setaddress({ ...shipping, id,cart }))} />

                        <span className="fw-medium fs-4 fw-bold">{shipping.Name},<span className="fw-medium" >{shipping.Email}</span></span>
                        <span className="fw-medium fs-5 d-block">
                            {shipping.Postal}, {shipping.Address}, {shipping.City}, {shipping.state}.
                        </span>
                    </label>
                </div>
            )}
            <div className=" d-flex justify-content-center">
                <button className=" w-50 mx-auto text-white mt-5  border-0 rounded-3 " onClick={Payment} style={{ background: "#8C1AF6" }} >Continue to payment</button>

            </div>


            <div>
                <p className="fs-4 fw-bold">
                    Payment provider
                </p>
                <div>
                    <input type="radio" />
                    <label>PayStack</label>
                </div>
            </div>
        </div>

    </>
}
export default Shipping