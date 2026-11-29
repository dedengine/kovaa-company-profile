import type { CategoryId } from './categories'

export type Lang = 'id' | 'en'
export type Localized = Record<Lang, string>

export interface Product {
  id: string
  slug: string
  category: CategoryId
  name: Localized
  description: Localized
  /** Relative path under public/ */
  image: string
  alt: Localized
}

export const products: Product[] = [
  {
    id: 'commercial-interior-fit-out-1',
    slug: 'commercial-interior-fit-out-1',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 1', en: 'Commercial Interior & Fit-Out 1' },
    description: {
      id: 'Meja resepsionis dengan finishing biru-putih, laci penyimpanan, dan panel samping kokoh untuk area depan toko atau kantor.',
      en: 'Reception desk with a blue-and-white finish, built-in drawers, and a solid side panel for a store or office front area.',
    },
    image: '/products/commercial-interior-fit-out-1.webp',
    alt: {
      id: 'Meja resepsionis KOVAA dengan laci dan panel samping biru-putih',
      en: 'KOVAA reception desk with drawers and a blue-and-white side panel',
    },
  },
  {
    id: 'commercial-interior-fit-out-2',
    slug: 'commercial-interior-fit-out-2',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 2', en: 'Commercial Interior & Fit-Out 2' },
    description: {
      id: 'Kabinet gantung dengan pintu biru, ruang terbuka, dan kunci untuk area kerja yang rapi.',
      en: 'Overhead cabinet with blue doors, open storage niches, and a lock for a tidy work area.',
    },
    image: '/products/commercial-interior-fit-out-2.webp',
    alt: {
      id: 'Kabinet gantung KOVAA dengan pintu biru dan ruang terbuka',
      en: 'KOVAA overhead cabinet with blue doors and open storage',
    },
  },
  {
    id: 'commercial-interior-fit-out-3',
    slug: 'commercial-interior-fit-out-3',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 3', en: 'Commercial Interior & Fit-Out 3' },
    description: {
      id: 'Pengerjaan panel dinding kayu vertikal dan cermin dengan pencahayaan tersembunyi untuk ruangan yang rapi dan hangat.',
      en: 'Timber slat wall panels and mirrors with concealed lighting for a neat, warm interior room.',
    },
    image: '/products/commercial-interior-fit-out-3.webp',
    alt: {
      id: 'Panel dinding kayu dan cermin pada proyek interior komersial KOVAA',
      en: 'Timber wall panels and mirrors in a KOVAA commercial interior project',
    },
  },
  {
    id: 'commercial-interior-fit-out-4',
    slug: 'commercial-interior-fit-out-4',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 4', en: 'Commercial Interior & Fit-Out 4' },
    description: {
      id: 'Area kerja kolaboratif dengan bangku booth, meja kayu, dan plafon kayu yang nyaman untuk tim.',
      en: 'Collaborative work area with banquette seating, wooden tables, and a timber ceiling for a comfortable team space.',
    },
    image: '/products/commercial-interior-fit-out-4.webp',
    alt: {
      id: 'Area kerja dengan bangku booth hijau dan meja kayu oleh KOVAA',
      en: 'Work area with green banquette seating and wooden tables by KOVAA',
    },
  },
  {
    id: 'commercial-interior-fit-out-5',
    slug: 'commercial-interior-fit-out-5',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 5', en: 'Commercial Interior & Fit-Out 5' },
    description: {
      id: 'Proses pemasangan furnitur ritel berwarna hijau dan kuning oleh tim di lokasi proyek.',
      en: 'On-site installation of a green-and-yellow retail fixture by the project team.',
    },
    image: '/products/commercial-interior-fit-out-5.webp',
    alt: {
      id: 'Tim KOVAA memasang furnitur ritel hijau dan kuning di lokasi proyek',
      en: 'KOVAA team installing green and yellow retail fixtures on site',
    },
  },
  {
    id: 'commercial-interior-fit-out-6',
    slug: 'commercial-interior-fit-out-6',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 6', en: 'Commercial Interior & Fit-Out 6' },
    description: {
      id: 'Pemasangan partisi kaca berbingkai hitam dan penataan meja untuk ruang meeting yang terang.',
      en: 'Installation of black-framed glass partitions and table setup for a bright meeting room.',
    },
    image: '/products/commercial-interior-fit-out-6.webp',
    alt: {
      id: 'Partisi kaca berbingkai hitam dan meja ruang meeting oleh KOVAA',
      en: 'Black-framed glass partitions and meeting tables by KOVAA',
    },
  },
  {
    id: 'commercial-interior-fit-out-7',
    slug: 'commercial-interior-fit-out-7',
    category: 'rak-supermarket',
    name: { id: 'Commercial Interior & Fit-Out 7', en: 'Commercial Interior & Fit-Out 7' },
    description: {
      id: 'Fit-out area dapur komersial dengan meja stainless, backsplash ubin hitam, dan hood exhaust.',
      en: 'Commercial kitchen fit-out with stainless counters, a black tile backsplash, and an exhaust hood.',
    },
    image: '/products/commercial-interior-fit-out-7.webp',
    alt: {
      id: 'Dapur komersial dengan meja stainless dan hood exhaust oleh KOVAA',
      en: 'Commercial kitchen with stainless counters and exhaust hood by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-1',
    slug: 'custom-furniture-backwall-1',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 1', en: 'Custom Furniture & Backwall 1' },
    description: {
      id: 'Wastafel sanitari dengan cermin berbingkai hitam dan counter kayu untuk area toilet komersial.',
      en: 'Sanitary wash station with black-framed mirrors and a timber-fronted counter for a commercial restroom.',
    },
    image: '/products/custom-furniture-backwall-1.webp',
    alt: {
      id: 'Deretan wastafel dan cermin berbingkai hitam oleh KOVAA',
      en: 'A row of washbasins and black-framed mirrors by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-2',
    slug: 'custom-furniture-backwall-2',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 2', en: 'Custom Furniture & Backwall 2' },
    description: {
      id: 'Meja rias panjang dengan cermin lampu dan cermin berdiri untuk area grooming.',
      en: 'Long vanity counter with lit mirrors and full-length mirrors for a grooming area.',
    },
    image: '/products/custom-furniture-backwall-2.webp',
    alt: {
      id: 'Meja rias dengan cermin lampu dan cermin berdiri oleh KOVAA',
      en: 'Vanity counter with lit mirrors and full-length mirrors by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-3',
    slug: 'custom-furniture-backwall-3',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 3', en: 'Custom Furniture & Backwall 3' },
    description: {
      id: 'Backwall display lengkung dengan cahaya tersembunyi dan meja marmer untuk area layanan premium.',
      en: 'Arched illuminated backwall display with a marble counter for a premium service area.',
    },
    image: '/products/custom-furniture-backwall-3.webp',
    alt: {
      id: 'Backwall lengkung bercahaya dengan meja marmer oleh KOVAA',
      en: 'Illuminated arched backwall with a marble counter by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-4',
    slug: 'custom-furniture-backwall-4',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 4', en: 'Custom Furniture & Backwall 4' },
    description: {
      id: 'Pintu kaca showroom dengan signage gantung dan rak display di sekitarnya.',
      en: 'Showroom glass door with a hanging sign and display shelving around it.',
    },
    image: '/products/custom-furniture-backwall-4.webp',
    alt: {
      id: 'Pintu kaca showroom dengan signage Tutup oleh KOVAA',
      en: 'Showroom glass door with a Closed sign by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-5',
    slug: 'custom-furniture-backwall-5',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 5', en: 'Custom Furniture & Backwall 5' },
    description: {
      id: 'Rak besi hitam multilayer dengan rak terang untuk menyusun produk di area display.',
      en: 'Black steel multi-tier shelving with light shelves for product display.',
    },
    image: '/products/custom-furniture-backwall-5.webp',
    alt: {
      id: 'Rak besi hitam bertingkat untuk display produk oleh KOVAA',
      en: 'Black steel multi-tier display shelving by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-6',
    slug: 'custom-furniture-backwall-6',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 6', en: 'Custom Furniture & Backwall 6' },
    description: {
      id: 'Signage akrilik SABOON REFILL STATION dengan logo dan kunci pemasangan.',
      en: 'Acrylic SABOON REFILL STATION signage with logo and standoff mounts.',
    },
    image: '/products/custom-furniture-backwall-6.webp',
    alt: {
      id: 'Signage akrilik SABOON REFILL STATION oleh KOVAA',
      en: 'SABOON REFILL STATION acrylic signage by KOVAA',
    },
  },
  {
    id: 'custom-furniture-backwall-7',
    slug: 'custom-furniture-backwall-7',
    category: 'rak-dinding-serbaguna',
    name: { id: 'Custom Furniture & Backwall 7', en: 'Custom Furniture & Backwall 7' },
    description: {
      id: 'Backwall kayu vertikal dengan logo timbul Eagle Kidz untuk area children church.',
      en: 'Timber slat backwall with a raised Eagle Kidz logo for a children church area.',
    },
    image: '/products/custom-furniture-backwall-7.webp',
    alt: {
      id: 'Backwall kayu dengan logo Eagle Kidz oleh KOVAA',
      en: 'Timber slat backwall with the Eagle Kidz logo by KOVAA',
    },
  },
  {
    id: 'booth-exhibition-event-setup-1',
    slug: 'booth-exhibition-event-setup-1',
    category: 'drawer',
    name: { id: 'Booth Exhibition & Event Setup 1', en: 'Booth Exhibition & Event Setup 1' },
    description: {
      id: 'Booth parfum melingkar dengan kanopi bercahaya, signage BON PARFUMEUR, dan meja display untuk area mall.',
      en: 'Circular perfume booth with an illuminated canopy, BON PARFUMEUR signage, and display counters for a mall area.',
    },
    image: '/products/booth-exhibition-event-setup-1.webp',
    alt: {
      id: 'Booth BON PARFUMEUR dengan kanopi dan meja display oleh KOVAA',
      en: 'BON PARFUMEUR booth with canopy and display counters by KOVAA',
    },
  },
  {
    id: 'booth-exhibition-event-setup-2',
    slug: 'booth-exhibition-event-setup-2',
    category: 'drawer',
    name: { id: 'Booth Exhibition & Event Setup 2', en: 'Booth Exhibition & Event Setup 2' },
    description: {
      id: 'Booth pameran COLLISTAR dengan signage menyala, panel iklan backlit, dan lampu linear saat pemasangan.',
      en: 'COLLISTAR exhibition booth with lit signage, backlit advertising panels, and linear lights during installation.',
    },
    image: '/products/booth-exhibition-event-setup-2.webp',
    alt: {
      id: 'Booth COLLISTAR dengan panel backlit oleh KOVAA',
      en: 'COLLISTAR booth with backlit panels by KOVAA',
    },
  },
  {
    id: 'booth-exhibition-event-setup-3',
    slug: 'booth-exhibition-event-setup-3',
    category: 'drawer',
    name: { id: 'Booth Exhibition & Event Setup 3', en: 'Booth Exhibition & Event Setup 3' },
    description: {
      id: 'Booth interaktif berbentuk kubus dengan garis cahaya biru dan grafis Touch, pass, on di area atrium.',
      en: 'Interactive cube booth with blue light strips and Touch, pass, on graphics in an atrium area.',
    },
    image: '/products/booth-exhibition-event-setup-3.webp',
    alt: {
      id: 'Booth kubus dengan garis cahaya biru oleh KOVAA',
      en: 'Cube booth with blue light strips by KOVAA',
    },
  },  {
    id: 'rak-display-sayur-buah',
    slug: 'rak-display-sayur-buah',
    category: 'rak-sayur-buah',
    name: { id: 'Rak Sayur & Buah', en: 'Fruit & Veg Shelf' },
    description: {
      id: 'Rak display kayu khusus sayur dan buah, tampilan segar dan mudah dijangkau pembeli.',
      en: 'Wooden display shelf designed for fresh fruit and vegetable presentation.',
    },
    image: '/products/rak-display-sayur-buah.png',
    alt: {
      id: 'Rak display kayu untuk sayur dan buah',
      en: 'Wooden display shelf for fruit and vegetables',
    },
  },
]
