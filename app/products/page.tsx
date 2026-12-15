"use client"

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
import { BASE_URL, PRODUCTS_ENDPOINT, CATEGORIES_ENDPOINT } from '@/config/urls'
import { Product, Category } from '@/models/interface'
import ProductList from '@/components/Product/ProductList'
import ProductFilters from '@/components/Product/ProductFilters'
import Checkout from '@/components/Checkout/Checkout'
import Wishlist from '@/components/Product/Wishlist'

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

    // Cart & wishlist
    const [cart, setCart] = useState<Product[]>([])
    const [wishlist, setWishList] = useState<Product[]>([])
    const [loaded, setLoaded] = useState<boolean>(false)

    // Filter states
    const [search, setSearch] = useState<string>("")
    const [order, setOrder] = useState<string>("name-cre")
    const [category, setCategory] = useState<string>("All")

    // Tabs
    const [activeTab, setActiveTab] =
    useState<"products" | "wishlist" | "checkout">("products")

    const all: Category = {
        id: -1,
        name: "All"
    }

    const allCategories = [all, ...(categories ?? [])]

    // On load
    useEffect(() => {
        document.title = "Products | DEISI Shop"
        setCart(JSON.parse(localStorage.getItem("cart") ?? "[]"))
        setWishList(JSON.parse(localStorage.getItem("wishlist") ?? "[]"))
        setLoaded(true)
    }, [])


    // Save cart
    useEffect(() => {
        if (loaded) {
            localStorage.setItem("cart", JSON.stringify(cart))
            localStorage.setItem("wishlist", JSON.stringify(wishlist))
        }
    }, [cart, wishlist,loaded])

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

    function addToWishList(newProduct: Product) {
        if (!wishlist.some(product => product.id === newProduct.id)) {
            setWishList([...wishlist, newProduct])
        }
    }

    function removeFromWishlist(oldProduct: Product) {
        setWishList(wishlist.filter(product => product.id !== oldProduct.id))
    }

    // Render page
    return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-6">

        {/* Navigation */}
        <nav className="flex flex-wrap gap-2 justify-center">

            <button
                className={activeTab === "products"
                    ? "btn-primary"
                    : "btn-secondary"}
                onClick={() => setActiveTab("products")}
            >
                Products
            </button>

            <button
                className={activeTab === "wishlist"
                    ? "btn-primary"
                    : "btn-secondary"}
                onClick={() => setActiveTab("wishlist")}
            >
                ♡ Wishlist ({wishlist.length})
            </button>

            <button
                className={activeTab === "checkout"
                    ? "btn-primary"
                    : "btn-secondary"}
                onClick={() => setActiveTab("checkout")}
            >
                Cart ({cart.length})
            </button>

        </nav>

        <hr className="border-border" />

        {/* Products */}
        {activeTab === "products" && (
            <section className="flex flex-col gap-4">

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
                        addToWishList={addToWishList}
                        removeFromWishlist={removeFromWishlist}
                        wishlist={wishlist}
                        
                    />
                )}

            </section>
        )}

        {/* Wishlist */}
        {activeTab === "wishlist" && (
            <section className="flex flex-col gap-4">

                <h2>Your wishlist</h2>

                <Wishlist
                    products={wishlist}
                    addToCart={addToCart}
                    removeFromWishlist={removeFromWishlist}
                />

            </section>
        )}

        {/* Checkout */}
        {activeTab === "checkout" && (
            <section className="flex flex-col gap-4">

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

                <Checkout
                    products={cart}
                    removeFromCart={removeFromCart}
                    resetCart={resetCart}
                />

            </section>
        )}

    </div>
)
}