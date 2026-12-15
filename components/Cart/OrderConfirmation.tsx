import { BuyResponseSchema } from '@/models/interface'

export default function OrderConfirmation({
    response
}: {
    response: BuyResponseSchema
}) {
    return (
        <div className="bg-accent border border-primary-border rounded-xl p-6 flex flex-col gap-2">

            <h2 className="text-primary">
                Order confirmation
            </h2>

            <p>{response.message}</p>

            <p>Reference: {response.reference}</p>

            <p className="text-price text-2xl font-bold">
                Total: {response.totalCost} €
            </p>

        </div>
    )
}