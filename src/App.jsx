import { useEffect, useState } from "react"
import { Route, Routes } from "react-router-dom"
import axios from "axios"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"
import Cart from "./pages/Cart"
import { ref, onValue } from "firebase/database"
import { database } from "./Firebase"
import Favourite from "./pages/Favourite"
import Shipping from "./pages/Shipping"
import Orders from "./pages/Orders"




function App() {
  const [products, setProducts] = useState([])
  const [user, setuser] = useState(() => {
    const savedUser = localStorage.getItem("loguser")
    return savedUser ? JSON.parse(savedUser) : null
  })

  useEffect(() => {
    if (!user?.id) return

    const userRef = ref(database, `users/${user.id}`)

    const unsubscribe = onValue(userRef, (snapshot) => {
      if (snapshot.exists()) {
        setuser({
          id: user.id,
          ...snapshot.val()
        })
      }
    })

    return unsubscribe
  }, [user?.id])

  useEffect(() => {
    axios
      .get("https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err))
  }, [])

  useEffect(() => {
    if (user) {
      const { password, ...loguser } = user
      localStorage.setItem("loguser", JSON.stringify(loguser))
    } else {
      localStorage.removeItem("loguser")
    }
  }, [user])
  useEffect(() => {
    if (!user) return

    let timer

    const logout = () => {
      setuser(null)
    }

    const resetTimer = () => {
      clearTimeout(timer)
      timer = setTimeout(logout, 7 * 60 * 1000)
    }

    const events = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "click"
    ]

    events.forEach((event) => {
      window.addEventListener(event, resetTimer)
    })

    resetTimer()

    return () => {
      clearTimeout(timer)

      events.forEach((event) => {
        window.removeEventListener(event, resetTimer)
      })
    }
  }, [user])


  console.log(user)

  return (
    <>
      <Routes>
        <Route path="/" element={<Home products={products} user={user} />} />
        <Route path="/products" element={<Products products={products} user={user} />} />
        <Route path="/login" element={<Signin setuser={setuser} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Cart" element={<Cart user={user} />} />
        <Route path="/favourite" element={<Favourite user={user} />} />
        <Route path="/shipping" element={<Shipping user={user} />} />
        <Route path="/order" element={<Orders/>} user={user} />

      </Routes>
    </>
  )
}

export default App
