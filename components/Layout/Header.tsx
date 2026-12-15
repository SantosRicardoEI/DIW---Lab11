import React from 'react'
import Link from 'next/link'
import {TITLE} from '@/config/strings'
import Image from 'next/image'

export default function 
() {
  return (
    <div className='flex flex-row justify-center'>
        <div className='bg-header text-white flex flex-row justify-between items-center w-full p-4 shrink-0'>
            <Link href='/' className='flex flex-row items-center gap-4'>
                <Image src={"/deisi2.png"} alt="DEISI" width={130} height={130} className="brightness-0 invert"></Image>
                <h2>{TITLE}</h2>
            </Link>
            <nav className='flex flex-row gap-4'>
                <Link href='/'>Home</Link>
                <Link href='/products'>Products</Link>
                <Link href='/products/#checkout'>Checkout</Link>
                <Link href='/wishlist'>Wishlist</Link>
            </nav>
        </div>
    </div>
  )
}
