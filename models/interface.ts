export interface Rating {
    rate: number;
    count: number;
}

export interface Product {
    id: number;
    title: string;
    price: string;
    description: string;
    category: string;
    image: string;
    rating: Rating;
}
export interface Category {
    id: number;
    name: string;
}

export interface BuyRequestSchema {
    id: number,
    student: string,
    coupon: string,
    name: string
}

export interface BuyResponseSchema {
    totalCost: string,
    reference: string,
    message: string,
    error: string
}

export interface errorSchema {
    error: string
}

export interface FilterCardProps {
    type: string
    setType: (value: string) => void
    setSearch: (value: string) => void
    setSort: (value: string) => void
}

export interface ProductFiltersProps {
    categories: Category[]
    category: string
    setCategory: (value: string) => void
    search: string
    setSearch: (value: string) => void
    order: string
    setOrder: (value: string) => void
}