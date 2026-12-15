import Link from 'next/link'
import { Product } from '@/models/interface'
import { BASE_URL } from '@/config/urls'

export default function ProductCard({
    product,
    addToCart,
    removeFromCart,
    addToWishList,
    removeFromWishlist,
    isWishlisted = false
}: {
    product: Product,
    addToCart?: (product: Product) => void,
    removeFromCart?: () => void,
    addToWishList?: (product: Product) => void,
    removeFromWishlist?: (product: Product) => void,
    isWishlisted?: boolean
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

            <div className="flex gap-2">

                <Link
                    href={`/products/${product.id}`}
                    className="btn-secondary flex-1 flex items-center justify-center text-sm px-2 whitespace-nowrap"
                >
                    + Info
                </Link>

                {addToCart && (
                    <button
                        className="flex-1 text-sm px-2 whitespace-nowrap"
                        onClick={() => addToCart(product)}
                    >
                        Add to cart
                    </button>
                )}

                {removeFromCart && (
                    <button
                        className="btn-danger flex-1 text-sm px-2"
                        onClick={removeFromCart}
                    >
                        Remove
                    </button>
                )}

                {(addToWishList || removeFromWishlist) && (
                <button
                    className={`${isWishlisted ? "btn-primary" : "btn-secondary"} px-3 text-lg leading-none`}
                    onClick={() => {
                        if (isWishlisted) {
                            removeFromWishlist?.(product)
                        } else {
                            addToWishList?.(product)
                        }
                    }}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={isWishlisted}
                >
                    {isWishlisted ? "♥" : "♡"}
                </button>
            )}

            </div>

        </article>
    )
}