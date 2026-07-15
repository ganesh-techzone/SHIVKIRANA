import type { Product, StoreHours } from '../types'

export const storeInfo = {
  name: 'Shiv Kirana Store',
  nameLocal: 'शिव किराणा स्टोअर',
  owner: 'Kishor More',
  tagline: 'Brahmangaon, Maharashtra',
  phoneDisplay: '+91 88062 79053',
  phoneRaw: '+918806279053',
  whatsappRaw: '918806279053',
  email: 'hello@shivkiranastore.example.com',
  address: 'Main Bazar Road, near Hanuman Mandir, Brahmangaon, Maharashtra',
  mapQuery: 'Shiv Kirana Store, Brahmangaon, Maharashtra',
  establishedYear: 1998,
}

export const storeHours: StoreHours[] = [
  { days: 'Monday – Saturday', hours: '7:00 AM – 9:30 PM' },
  { days: 'Sunday', hours: '7:30 AM – 1:00 PM, 4:00 – 9:00 PM' },
]

export const products: Product[] = [
  { id: 'chicken-masala', nameKey: 'products.items.chickenMasala', category: 'masala', unit: '100 g', price: 68, signature: true },
  { id: 'mutton-masala', nameKey: 'products.items.muttonMasala', category: 'masala', unit: '100 g', price: 74, signature: true },
  { id: 'kolhapuri-masala', nameKey: 'products.items.kolhapuriMasala', category: 'masala', unit: '100 g', price: 62 },
  { id: 'goda-masala', nameKey: 'products.items.godaMasala', category: 'masala', unit: '100 g', price: 54 },
  { id: 'basmati-rice', nameKey: 'products.items.basmatiRice', category: 'grains', unit: '1 kg', price: 118 },
  { id: 'ambemohar-rice', nameKey: 'products.items.ambemoharRice', category: 'grains', unit: '1 kg', price: 84 },
  { id: 'jowar-flour', nameKey: 'products.items.jowarFlour', category: 'grains', unit: '1 kg', price: 46 },
  { id: 'toor-dal', nameKey: 'products.items.toorDal', category: 'pulses', unit: '1 kg', price: 156 },
  { id: 'chana-dal', nameKey: 'products.items.chanaDal', category: 'pulses', unit: '1 kg', price: 92 },
  { id: 'moong-dal', nameKey: 'products.items.moongDal', category: 'pulses', unit: '1 kg', price: 128 },
  { id: 'groundnut-oil', nameKey: 'products.items.groundnutOil', category: 'oil-ghee', unit: '1 L', price: 187 },
  { id: 'cow-ghee', nameKey: 'products.items.cowGhee', category: 'oil-ghee', unit: '500 ml', price: 342 },
  { id: 'wheat-atta', nameKey: 'products.items.wheatAtta', category: 'essentials', unit: '5 kg', price: 214 },
  { id: 'sugar', nameKey: 'products.items.sugar', category: 'essentials', unit: '1 kg', price: 44 },
  { id: 'tea-leaves', nameKey: 'products.items.teaLeaves', category: 'essentials', unit: '250 g', price: 96 },
  { id: 'chivda', nameKey: 'products.items.chivda', category: 'snacks', unit: '200 g', price: 58 },
  { id: 'shankarpali', nameKey: 'products.items.shankarpali', category: 'snacks', unit: '200 g', price: 52 },
]
