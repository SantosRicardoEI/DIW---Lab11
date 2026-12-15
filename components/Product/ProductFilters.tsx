import React from 'react'
import { Category, ProductFiltersProps } from '@/models/interface'


export default function ProductFilters({categories, category, setCategory, search, setSearch, order, setOrder}: ProductFiltersProps) {
    // Render component
    return (
        <div className="flex flex-wrap gap-4">

            <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Pesquisar produtos..."
                className="flex-1"
            />

            <select
                value={category}
                onChange={e => setCategory(e.target.value)}
            >
                {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>
                        {cat.name}
                    </option>
                ))}
            </select>

            <select
                value={order}
                onChange={e => setOrder(e.target.value)}
            >
                <option value="name-cre">Name: A-Z</option>
                <option value="name-dec">Name: Z-A</option>
                <option value="price-cre">Price: ascending</option>
                <option value="price-dec">Price: descending</option>
            </select>

        </div>
    )
}
