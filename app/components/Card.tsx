import Image from 'next/image'
import React from 'react'
import { data } from '@/app/utils/data'
import ProductItem from './ProductItem';

const Card = () => {
    const {products} = data;
    return (
        <div className='mx-5'>
            <div className='max-w-6xl mx-auto mt-20'>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                    {products.map((product) => (
                        <ProductItem key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>

    )
}

export default Card