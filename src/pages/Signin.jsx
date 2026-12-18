import { useFormik } from "formik"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { database } from "../Firebase"
import { get, child, ref,  } from "firebase/database"

const Signin = ({setuser}) => {
    const navigate = useNavigate()
    const [loginErrror, setLoginError] = useState("")
    const dbRef = ref(database);
    const [users, setusers] = useState({})
    useEffect(() => {
        get(child(dbRef, `users`)).then((snapshot) => {
            if (snapshot.exists()) {
                const userInfo = snapshot.val()
                console.log(userInfo);
                setusers(userInfo)
            } else {
                console.log("No data available");
                

            }
        }).catch((error) => {
            console.error(error);
        });

    }, [])
    const LogIn = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        onSubmit: async (values) => {
            const found = Object.entries(users).find(
                ([id,u]) =>
                    u.gmail === values.email &&
                    u.password === values.password
            )

            if (found) {
               const [id,foundUser]=found
                setuser({id, ...foundUser})
                navigate("/")
            } else {
                setLoginError('Invalid Email or Password')
                setTimeout(() => {
                    setLoginError('')
                }, 5000)
            }



        }
    })




    return (<>
        <div>
            <div className=" min-vh-100 d-flex flex-column justify-content-center align-items-center mx-3">
                <div className="col-lg-5 mx-auto  border border-2 rounded-5 bg-body-tertiary py-3">
                    <div className="text-center py-4">
                        <p className="fs-3 fw-bold">Welcome Back </p>
                        <p className="fs-6 fw-medium" style={{ color: "#8C1AF6" }}>Log In</p>
                    </div>
                    <form className="px-3 text-center" onSubmit={LogIn.handleSubmit}>
                        <input className="mb-4 w-100" type="email" name="email" placeholder="Gmail" onChange={LogIn.handleChange} value={LogIn.values.email} />
                        <input className="mb-4 w-100" type="password" name="password" placeholder="Password" onChange={LogIn.handleChange} value={LogIn.values.password} />

                        {loginErrror && (
                            <p className=" text-start text-danger">
                                {loginErrror}
                            </p>
                        )}
                        <button type="submit" className="mb-4 w-50 text-white fw-medium" style={{ backgroundColor: "#8C1AF6" }}>Log In</button>
                        <p>Didn't have an accout? <span style={{ color: "#8C1AF6" }}>sign up</span></p>
                    </form>
                </div>
            </div>
        </div>
    </>
    )
}

export default Signin