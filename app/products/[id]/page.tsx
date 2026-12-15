"use client"

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { BASE_URL, PRODUCT_ENDPOINT } from '@/config/urls'
import { Product } from '@/models/interface'
import ProductDetail from '@/components/Product/ProductDetail'
import {useEffect} from 'react'

export default function Page() {

    const id = useParams().id

    const { data: product, error, isLoading } =
        useSWR<Product>(BASE_URL + PRODUCT_ENDPOINT + id, fetcher)

    useEffect(() => {
        document.title = product
            ? `${product.title} | DEISI Shop`
            : "Product | DEISI Shop"
    }, [product])

    // Render errors
    if (error) return <p>Error getting data.</p>
    if (isLoading) return <p>Loading data...</p>
    if (!product) return <p>Product not found.</p>

    // Render page
    return (
        <div className="max-w-6xl mx-auto w-full flex flex-col gap-6">

            <Link
                href="/products"
                className="btn-secondary self-start"
            >
                ← Back to products
            </Link>

            <ProductDetail product={product} />

        </div>
    )
}