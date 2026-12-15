import { Product } from '@/models/interface'
import ProductCard from './ProductCard'

export default function ProductList({
    products,
    addToCart
}: {
    products: Product[],
    addToCart?: (product: Product) => void
}) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                />
            ))}
        </div>
    )
}