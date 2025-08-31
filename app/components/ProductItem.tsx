import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import ProductRate from './ProductRate'
import AddToCart from './AddToCart'

export type product = {
    id: string,
    name: string,
    image: string,
    price: number,
    brand: string,
    countInStock: number,
    rating: number,
    numReviews: number,
    description: string
}

const ProductItem = ({ product }: { product: product }) => {
    return (
        <div className='card'>
            <Link href={`/product/${product.id}`}>
                <Image
                    src={product.image}
                    width={400}
                    height={400}
                    alt={product.name}
                    className='rounded shadow object-cover h-96 w-full'
                />
            </Link>
            <div className='flex flex-col items-center justify p-5'>
                <Link href={`/product/${product.id}`}>
                    <h2 className='text-lg'>
                        {product.name}
                    </h2>
                </Link>
                <ProductRate rate={product.rating} count={product.numReviews} />
                <p className='mb-2'>
                    {product.brand}
                </p>
                <p>
                    ${product.price}
                </p>
                <AddToCart 
                    showQty={false}
                    product={product}
                    redirect={false}
                    increasePerClick={true}
                />
            </div>
        </div>
    )
}

export default ProductItem