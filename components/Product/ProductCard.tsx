import Link from 'next/link'
import { Product } from '@/models/interface'
import { BASE_URL } from '@/config/urls'

export default function ProductCard({
    product,
    addToCart,
    removeFromCart
}: {
    product: Product,
    addToCart?: (product: Product) => void,
    removeFromCart?: () => void
}) {
    return (
        <article className="h-full bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md hover:border-primary transition-all flex flex-col gap-3">

            <img
                src={BASE_URL + product.image}
                alt={product.title}
                className="w-full h-48 object-contain"
            />

            <span className="bg-accent text-primary text-xs rounded-full px-3 py-1 self-start">
                {product.category}
            </span>

            <h3 className="line-clamp-2 h-14">{product.title}</h3>

            <p className="text-price text-xl font-bold mt-auto">
                {product.price} €
            </p>

            <Link href={`/products/${product.id}`} className="btn-secondary">
                + Info
            </Link>

            {addToCart && (
                <button onClick={() => addToCart(product)}>
                    Add to cart
                </button>
            )}

            {removeFromCart && (
                <button className="btn-danger" onClick={removeFromCart}>
                    Remove from cart
                </button>
            )}

        </article>
    )
}