import React from 'react'
import { BASE_URL } from '@/config/urls'
import {Product} from '@/models/interface'

export default function ProductDetail({ product, addToCart }: { product: Product, addToCart? : () => void }) {
    // Render component
    return (
        <div className="max-w-5xl mx-auto bg-card border border-border rounded-xl shadow-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-8">

            <img
                src={BASE_URL + product.image}
                alt={product.title}
                className="w-full h-80 object-contain"
            />

            <div className="flex flex-col gap-4">

                <span className="bg-accent text-primary text-sm px-3 py-1 rounded-full self-start">
                    {product.category}
                </span>

                <h1>{product.title}</h1>

                <p className="text-secondary text-sm">
                    <span className="text-rating">★</span> {product.rating.rate}
                    {" "}({product.rating.count} avaliações)
                </p>

                <p className="text-price text-3xl font-bold">
                    {product.price} €
                </p>

                <hr className="border-border" />

                <h3>Descrição</h3>

                <p className="text-secondary leading-relaxed">
                    {product.description}
                </p>

                <button className="mt-auto">
                    Adicionar ao carrinho
                </button>

            </div>

        </div>
    )
}
