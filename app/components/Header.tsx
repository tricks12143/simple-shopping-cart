import Link from 'next/link'
import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'

const Header = () => {
    const { loading, cartItems } = useSelector((state: any) => state.cart)
    return (
        <header>
            <nav className='flex justify-between items-center h-12 px-4 shadow-md bg-gray-800 text-white pr-7'>
                <Link href='/' className='text-lg font-bold'>
                    Shopping Cart
                </Link>
                <div>
                    <span className='cart-badge'>
                        {loading ?
                            '' :
                            cartItems ? (
                                cartItems.reduce((a: any, c: any) => a + c.qty, 0)
                            ) : <></>}
                    </span>
                    <Link href='/cart'>
                        Cart
                    </Link>
                </div>
            </nav>
        </header>
    )
}

export default Header