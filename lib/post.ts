import { BASE_URL, BUY_ENDPOINT } from "@/config/urls"
import { Product, BuyResponseSchema } from '@/models/interface'

export const buy = (
    name: string,
    student: boolean,
    coupon: string,
    products: Product[],
    resetCart: () => void
): Promise<BuyResponseSchema> => {

    return fetch("/api/buy", {
        method: "POST",
        body: JSON.stringify({
            products: products.map(product => product.id),
            name: name,
            student: student,
            coupon: coupon
        }),
        headers: {
            "Content-Type": "application/json"
        }
    }).then(response => {
        if (!response.ok) {
            throw new Error(response.statusText)
        }

        return response.json()

    }).then((response: BuyResponseSchema) => {
        resetCart()

        return response
    })
}