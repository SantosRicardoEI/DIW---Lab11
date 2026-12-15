import { BASE_URL } from '@/config/urls'
import { Product } from '@/models/interface'

export default function ProductDetail({
    product,
    addToCart
}: {
    product: Product,
    addToCart?: () => void
}) {
    return (
        <article className="max-w-6xl mx-auto bg-card border border-border rounded-2xl shadow-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Product image */}
            <div className="flex items-center justify-center bg-white rounded-xl border border-border p-8">
                <img
                    src={BASE_URL + product.image}
                    alt={product.title}
                    className="w-full h-72 md:h-96 object-contain"
                />
            </div>

            {/* Product details */}
            <div className="flex flex-col gap-5 justify-center">

                <span className="bg-accent text-primary text-xs px-3 py-1 rounded-full self-start">
                    {product.category}
                </span>

                <h1 className="text-3xl leading-tight">
                    {product.title}
                </h1>

                <div className="flex items-center gap-2 text-sm">
                    <span className="text-rating">★★★★★</span>

                    <span className="font-medium">
                        {product.rating.rate}
                    </span>

                    <span className="text-secondary">
                        ({product.rating.count} reviews)
                    </span>
                </div>

                <p className="text-price text-4xl font-bold">
                    {Number(product.price).toFixed(2)} €
                </p>

                <hr className="border-border" />

                <section className="flex flex-col gap-2">
                    <h3>Description</h3>

                    <p className="text-secondary leading-relaxed">
                        {product.description}
                    </p>
                </section>

                {addToCart && (
                    <button
                        className="btn-primary w-full mt-4"
                        onClick={addToCart}
                    >
                        Add to cart
                    </button>
                )}

            </div>

        </article>
    )
}