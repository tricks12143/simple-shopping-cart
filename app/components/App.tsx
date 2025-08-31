'use client'

import { useEffect } from "react"
import CartSidebar from "./CartSidebar"
import Header from "./Header"
import { useDispatch } from "react-redux"
import { hideLoading } from "../redux/slices/cartSlice"

const App = ({
    children,
  }:{children: any}) => {
    const dispatch = useDispatch()
    useEffect(() => {
      dispatch(hideLoading())
    }, [dispatch])
  return (
    <div>
        <div className="mr-35">
            <Header />
            <main className="p-4">
                {children}
            </main>
        </div>
        <CartSidebar />
    </div>
  )
}

export default App