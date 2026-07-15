export type ProductCategory =
  | 'masala'
  | 'grains'
  | 'pulses'
  | 'oil-ghee'
  | 'essentials'
  | 'snacks'

export interface Product {
  id: string
  nameKey: string
  category: ProductCategory
  unit: string
  price: number
  signature?: boolean
}

export interface StoreHours {
  days: string
  hours: string
}

export interface NavLink {
  to: string
  labelKey: string
}
