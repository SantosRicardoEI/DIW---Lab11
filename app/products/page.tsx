"use client"

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
import { BASE_URL, PRODUCTS_ENDPOINT, CATEGORIES_ENDPOINT } from '@/config/urls'
import { Product, Category } from '@/models/interface'
import ProductList from '@/components/Product/ProductList'
import ProductFilters from '@/components/Product/ProductFilters'
import Checkout from '@/components/Checkout/Checkout'

export default function Page() {

    // Fetch data
    const {
        data: products,
        error: productsError,
        isLoading: productsIsLoading
    } = useSWR<Product[]>(BASE_URL + PRODUCTS_ENDPOINT, fetcher)

    const {
        data: categories,
        error: categoriesError,
        isLoading: categoriesIsLoading
    } = useSWR<Category[]>(BASE_URL + CATEGORIES_ENDPOINT, fetcher)

    // Cart states
    const [cart, setCart] = useState<Product[]>([])
    const [loaded, setLoaded] = useState<boolean>(false)

    // Filter states
    const [search, setSearch] = useState<string>("")
    const [order, setOrder] = useState<string>("name-cre")
    const [category, setCategory] = useState<string>("All")

    const all: Category = {
        id: -1,
        name: "All"
    }

    const allCategories = [all, ...(categories ?? [])]

    // On load
    useEffect(() => {
        document.title = "Products | DEISI Shop"
        setCart(JSON.parse(localStorage.getItem("cart") ?? "[]"))
        setLoaded(true)
    }, [])


    // Save cart
    useEffect(() => {
        if (loaded) {
            localStorage.setItem("cart", JSON.stringify(cart))
        }
    }, [cart, loaded])

    // Render errors
    if (productsError || categoriesError)
        return <p>Error getting data.</p>

    if (productsIsLoading || categoriesIsLoading)
        return <p>Loading data...</p>

    if (!products || products.length === 0)
        return <p>No products.</p>

    // Filter
    // A filtragem e ordenação são recalculadas em cada renderização,
    // pois dependem dos dados do SWR e dos estados search, category e order.
    const filtered = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || product.category === category)
    )

    // Sort
    filtered.sort((a, b) => {
        switch (order) {
            case "name-cre":
                return a.title.localeCompare(b.title)

            case "name-dec":
                return b.title.localeCompare(a.title)

            case "price-cre":
                return Number(a.price) - Number(b.price)

            case "price-dec":
                return Number(b.price) - Number(a.price)

            default:
                return 0
        }
    })

    // Add product to cart
    function addToCart(newProduct: Product) {
        setCart(prev => [...prev, newProduct])
    }

    // Remove product from cart
    function removeFromCart(index: number) {
        setCart(prev => prev.filter((_, i) => i !== index))
    }

    // Reset cart
    function resetCart() {
        setCart([])
    }

    // Render page
    return (
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-10">

            {/* Products section */}
            <section className="flex flex-col gap-4">

                <div className="flex justify-between items-center">

                    <h2>Products</h2>

                    <a href="#checkout" className="btn-secondary text-sm">
                        Cart ({cart.length})
                    </a>

                </div>

                <ProductFilters
                    categories={allCategories}
                    category={category}
                    setCategory={setCategory}
                    search={search}
                    setSearch={setSearch}
                    order={order}
                    setOrder={setOrder}
                />

                <p className="text-secondary text-sm">
                    {filtered.length} items
                </p>

                {filtered.length === 0 ? (
                    <p className="text-secondary text-center py-8">
                        No products found.
                    </p>
                ) : (
                    <ProductList
                        products={filtered}
                        addToCart={addToCart}
                    />
                )}

            </section>

            <hr className="border-border" />

            {/* Checkout section */}
            <section id="checkout" className="flex flex-col gap-4">

                <div className="flex justify-between items-center">
                    <h2>Checkout</h2>

                    {cart.length > 0 && (
                        <button
                            className="btn-danger text-sm"
                            onClick={resetCart}
                        >
                            Clear cart
                        </button>
                    )}
                </div>

                <p className="text-secondary text-sm">
                    {cart.length} items
                </p>

                {cart.length === 0 && (
                    <p className="bg-card border border-border rounded-xl p-8 text-center text-secondary">
                        Your cart is empty.
                    </p>
                )}

                <Checkout
                    products={cart}
                    removeFromCart={removeFromCart}
                    resetCart={resetCart}
                />

            </section>

        </div>
    )
}