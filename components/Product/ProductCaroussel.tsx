"use client"

import useSWR from 'swr'
import { Product } from '@/models/interface'
import { BASE_URL, PRODUCTS_ENDPOINT } from '@/config/urls'
import { fetcher } from '@/lib/fetcher'
import ProductCard from './ProductCard'

export default function ProductCarousel() {

    const { data: products, error, isLoading } =
        useSWR<Product[]>(BASE_URL + PRODUCTS_ENDPOINT, fetcher)

    if (error || isLoading || !products?.length) return null

    return (
        <div className="w-full overflow-hidden">
            <div className="carousel-track flex items-stretch w-max">
                {[...products, ...products].map((product, i) => (
                    <div key={i} className="w-64 shrink-0 pr-4">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    )
}