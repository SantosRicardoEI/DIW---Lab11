import { Product } from '@/models/interface'
import ProductCard from './ProductCard'

export default function ProductList({
    products,
    addToCart,
    addToWishList,
    removeFromWishlist,
    wishlist
}: {
    products: Product[],
    addToCart?: (product: Product) => void,
    addToWishList?: (product: Product) => void,
    removeFromWishlist?: (product: Product) => void,
    wishlist?: Product[]
}) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                    addToWishList={addToWishList}
                    removeFromWishlist={removeFromWishlist}
                    isWishlisted={wishlist?.some(p => p.id === product.id) ?? false}
                />
            ))}
        </div>
    )
}