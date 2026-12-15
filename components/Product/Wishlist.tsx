import React from 'react'
import ProductList from '@/components/Product/ProductList'
import { Product } from '@/models/interface'

export default function Wishlist({products, addToCart, removeFromWishlist}: {products: Product[], addToCart: (product: Product) => void, removeFromWishlist: (product: Product) => void}) {
  return (
    <div className='flex flex-col gap-4'>
        <p className="text-secondary text-sm">
            {products.length} items
        </p>
            
        {products.length === 0 ? (
            <p className="text-secondary text-center py-8">
                No products found.
            </p>
        ) : (
            <ProductList
                products={products}
                addToCart={addToCart}
                removeFromWishlist={removeFromWishlist}
                wishlist={products}
                
            />
        )}
    </div>
  )
}
