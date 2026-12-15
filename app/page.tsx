import { TITLE, DESCRIPTION } from '@/config/strings'
import Link from 'next/link'
import ProductCarousel from '@/components/Product/ProductCaroussel'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: "Home | DEISI Shop"
}

export default function Home() {
    return (
        <div>

            <section className=" p-12 text-center flex flex-col items-center gap-6">
                <span className="text-sm uppercase tracking-widest">
                    Welcome to {TITLE}
                </span>

                <h1 className="text-4xl md:text-5xl">
                    Find your next favourite product.
                </h1>

                <p className="max-w-lg">
                  {DESCRIPTION}
                </p>

                <Link
                    href="/products"
                    className="btn-primary px-6 py-3"
                >
                    Explore products →
                </Link>
            </section>

            <section className="flex flex-col gap-6 py-6">
                <ProductCarousel />
            </section>
        </div>
    )
}