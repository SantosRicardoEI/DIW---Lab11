"use client"
import React from 'react'
import {fetcher} from '@/lib/fetcher'
import useSWR from 'swr'
import {BASE_URL, PRODUCTS_ENDPOINT, CATEGORIES_ENDPOINT} from '@/config/urls'
import {Product, Category} from '@/models/interface'
import ProductList from '@/components/Product/ProductList'
import ProductFilters from '@/components/Product/ProductFilters'
import {useState, useEffect} from 'react'
import Checkout from '@/components/Checkout/Checkout'

export default function Page() {

  // Fetch data
  const {data: products, error: productsError, isLoading: productsIsLoading} = useSWR<Product[]>(BASE_URL+PRODUCTS_ENDPOINT,fetcher)
  const {data: categories, error: categoriesError, isLoading: categoriesIsLoading} = useSWR<Category[]>(BASE_URL+CATEGORIES_ENDPOINT,fetcher)

  // Variables
  const [cart, setCart] = useState<Product[]>([])
  const [loaded, setLoaded] = useState<boolean>(false)

  //  Filter Variables
  const [search, setSearch] = useState<string>("")
  const [order, setOrder] = useState<string>("name-cre")
    const all: Category = {
    id: -1,
    name: "All"
  }
  const [category, setCategory] = useState<string>("All")
  const allCategories = [all, ...(categories ?? [])]

  // Effects
  useEffect(() => {
    if (!loaded) {
        setCart(JSON.parse(localStorage.getItem("cart") ?? ""))
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
        localStorage.setItem("cart", JSON.stringify(cart))
    }
  }, [cart])

  // Render errors
  if (productsError || categoriesError) return <p>Error getting data.</p>
  if (productsIsLoading || categoriesIsLoading) return <p>Loading data...</p>
  if (!products || products.length === 0) return <p>No products.</p>

  // Filter (não preciso de useEffect porque esta variavel é derivada de variaveis que usam useState, filtered é sempre recalculado)
  const filtered = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || product.category === category)
  )
  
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

  function addToCart(newProduct: Product) {
    setCart([...cart,newProduct])
  }

  function removeFromCart(index: number) {
    setCart(cart.filter((product,i)=> (i!==index)))
  }

  // Render page
  return (
    <div className='flex flex-col gap-4 items-center'>

        <h2>Products</h2>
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
        <ProductList products={filtered} addToCart={addToCart}/>

        <h2 id='checkout'>Checkout</h2>
        <p className="text-secondary text-sm">
            {cart.length} items
        </p>
        <Checkout 
            products={cart}
            removeFromCart={removeFromCart}
            resetCart={() => setCart([])}
            />
    </div>
  )
}
