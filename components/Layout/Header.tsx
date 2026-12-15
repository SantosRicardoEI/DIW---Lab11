import React from 'react'
import Link from 'next/link'
import {TITLE} from '@/config/strings'

export default function 
() {
  return (
    <div className='flex flex-row justify-center'>
        <div className='bg-header text-white flex flex-row justify-between items-center w-full p-4 shrink-0'>
            <Link href='/'>
                <h2>{TITLE}</h2>
            </Link>
            <nav className='flex flex-row gap-4'>
                <Link href='/'>Home</Link>
                <Link href='/products'>Products</Link>
            </nav>
        </div>
    </div>
  )
}
