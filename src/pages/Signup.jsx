import { useFormik } from "formik"
import { database } from "../Firebase";
import { ref, set } from "firebase/database";

const Signup = () => {
    const LogIn = useFormik ({
        initialValues:{
            firstName:"",
            lastName:"",
            gmail:"",
            password:''
        },
        onSubmit:async(values)=>{
            
            try {
                await set(ref(database, "users/user1"),values);

                console.log("User saved");

            } catch (error) {
                console.error("Unable to save user", error);
            }
        }

})
    return <>
        <div className=" min-vh-100 d-flex flex-column justify-content-center align-items-center mx-3">
            <div className="col-lg-5 mx-auto  border border-2 rounded-5 bg-body-tertiary py-3">
                <div clcassName="text-center py-4">
                    <p className="fs-3 fw-bold">Welcome Back </p>
                    <p className="fs-6 fw-medium"  style={{ color: "#8C1AF6" }}>Log In</p>
                </div>
                <form className="px-3 text-center" onSubmit={LogIn.handleSubmit}>
                    <input className="mb-4 w-100" name="firstName" placeholder="First Name" onChange={LogIn.handleChange} value={LogIn.values.firstName} />
                    <input className="mb-4 w-100" name="lastName" placeholder="Last Name" onChange={LogIn.handleChange} value={LogIn.values.lastName} />
                    <input className="mb-4 w-100" type="email" name="gmail" placeholder="Gmail" onChange={LogIn.handleChange} value={LogIn.values.gmail} />
                    <input className="mb-4 w-100" type="password" name="password" placeholder="Password" onChange={LogIn.handleChange} value={LogIn.values.password} />
                    <button type="submit" className="mb-4 w-50 text-white fw-medium" style={{ backgroundColor: "#8C1AF6" }}>Log In</button>
                    <p>Didn't have an accout? <span style={{ color: "#8C1AF6" }}>sign up</span></p>
                </form>
            </div>
        </div>

    </>
}
export default Signup