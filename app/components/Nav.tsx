import Link from 'next/link';
import {HiColorSwatch} from 'react-icons/hi';

const Nav = () => {
  return (
    <div className='min:h-15 max-w-full mx-auto shadow-2xl'>
        <div className='flex flex-col md:flex-row justify-between items-center h-full'>
            <div>
                <HiColorSwatch size={30} className='text-orange-800 mx-5' />
            </div>
            <div className='flex flex-col md:flex-row w-full justify-around items-center'>
                <Link href='#'>
                    Home
                </Link>
                <Link href='#'>
                    About
                </Link>
                <Link href='#'>
                    Gallery
                </Link>
                <Link href='#'>
                    Products
                </Link>
            </div>
            <div className='text-orange-700 text-xl font-semibold mx-5'>My Shop</div>
        </div>
    </div>
  )
}

export default Nav