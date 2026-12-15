"use client"

import { Product, BuyResponseSchema } from '@/models/interface'
import { buy } from '@/lib/post'
import { useState } from 'react'
import OrderConfirmation from '../Cart/OrderConfirmation'

export default function CheckoutForm({
    products,
    resetCart
}: {
    products: Product[],
    resetCart: () => void
}) {

    // Form states
    const [name, setName] = useState<string>("")
    const [student, setStudent] = useState<boolean>(false)
    const [coupon, setCoupon] = useState<string>("")
    const [buyResponse, setBuyResponse] = useState<BuyResponseSchema>()

    // Calculate total
    const total = products.reduce((sum, product) =>
        sum + Number(product.price), 0
    )

    // Complete purchase
    async function handleBuy() {
        try {
            const response = await buy(
                name,
                student,
                coupon,
                products,
                resetCart
            )

            setBuyResponse(response)

        } catch (error) {
            console.log("Error completing purchase!", error)
        }
    }

    return (
        <div className="flex flex-col gap-6">

            {/* Checkout form */}
            <form
                className="bg-card border border-border rounded-xl p-6 flex flex-col gap-4"
                onSubmit={e => {
                    e.preventDefault()
                    handleBuy()
                }}
            >
                <h2>Checkout details</h2>

                <label className="flex flex-col gap-2">
                    Full name

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                </label>

                <label className="flex flex-col gap-2">
                    Discount coupon

                    <input
                        type="text"
                        placeholder="Enter coupon code (optional)"
                        value={coupon}
                        onChange={e => setCoupon(e.target.value)}
                    />
                </label>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={student}
                        onChange={e => setStudent(e.target.checked)}
                        className="accent-primary"
                    />

                    I am a student
                </label>

                <hr className="border-border" />

                {/* Order total */}
                <div className="flex flex-wrap justify-between items-center gap-4">

                    <div>
                        <h3>Order total</h3>

                        <p className="text-secondary text-sm">
                            Before discounts
                        </p>

                        <p className="text-price text-2xl font-bold">
                            {total.toFixed(2)} €
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={products.length === 0}
                        className="bg-primary hover:bg-primary-hover text-white"
                    >
                        Complete purchase
                    </button>

                </div>

            </form>

            {buyResponse && (
                <OrderConfirmation response={buyResponse} />
            )}

        </div>
    )
}