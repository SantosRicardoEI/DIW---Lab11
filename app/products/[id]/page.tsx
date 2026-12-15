"use client"
import React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {fetcher} from '@/lib/fetcher'
import useSWR from 'swr'
import { BASE_URL,PRODUCT_ENDPOINT } from '@/config/urls'
import {Product} from '@/models/interface'
import ProductDetail from '@/components/Product/ProductDetail'

export default function page() {

    const id = useParams().id
    const {data: product, error, isLoading} = useSWR<Product>(BASE_URL+PRODUCT_ENDPOINT+id,fetcher)

    // Render errors
    if (error) return <p>Error getting data.</p>
    if (isLoading) return <p>Loading data...</p>
    if (!product) return <p>No products.</p>

    // Render Page
    return (
        <div className='flex flex-col gap-4'>
            <Link href='/products'>
                <button>← Back to products</button>
            </Link>
            <ProductDetail product={product}/>
        </div>
    )
}
