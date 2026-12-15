import { Product } from '@/models/interface'
import ProductCard from '../Product/ProductCard'
import CheckoutForm from '@/components/Checkout/CheckoutForm'

export default function Checkout({
    products,
    removeFromCart,
    resetCart
}: {
    products: Product[],
    removeFromCart?: (i: number) => void,
    resetCart: () => void
}) {
    return (
        <div className="flex flex-col gap-6 w-full">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product, i) => (
                    <ProductCard
                        key={i}
                        product={product}
                        removeFromCart={removeFromCart
                            ? () => removeFromCart(i)
                            : undefined
                        }
                    />
                ))}
            </div>

            <CheckoutForm
                products={products}
                resetCart={resetCart}
            />

        </div>
    )
}