import Link from 'next/link'
import React from 'react'

const NewProduct = () => {
  return (
    <div className='my-20 bg-gradient-to-r from-blue-700 to-black h-[70vh]'>
        <div className='flex flex-col justify-center items-center h-full w-full'>
            <h1 className='text-3xl md:text-4xl text-gray-100 font-bold'>
                Our New Arrivals
            </h1>
            <p className='text-sm text-gray-400'>
                The new product is arriving soon...
            </p>
            <p className='my-10'>
                <Link 
                href='#'
                className='bg-orange-800 text-gray-100 px-20 py-3 font-semibold rounded-xl hover:bg-orange-700 transition-all duration-500'
                >
                    Show New Arrivals
                </Link>
            </p>
        </div>
    </div>
  )
}

export default NewProduct