import type { Product, GalleryImage } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Sunset Peonies',
    price: 45.00,
    imageUrls: [
      'https://picsum.photos/id/1080/800/800', 
      'https://picsum.photos/id/1080/800/800?grayscale',
      'https://picsum.photos/id/1080/800/800?blur=2'
    ],
    description: 'A vibrant bouquet of ten coral and pink peonies, reminiscent of a warm summer sunset. Perfect for adding a splash of color to any room.',
    type: 'Peony',
    color: 'Pink'
  },
  {
    id: 2,
    name: 'Ivory Roses',
    price: 55.00,
    imageUrls: [
      'https://picsum.photos/id/1015/800/800',
      'https://picsum.photos/id/1015/800/800?grayscale',
      'https://picsum.photos/id/1015/800/800?blur=2'
    ],
    description: 'An elegant and timeless bunch of a dozen long-stemmed ivory roses. Symbolizing purity and grace, they make a classic gift for any occasion.',
    type: 'Rose',
    color: 'White'
  },
  {
    id: 3,
    name: 'Wildflower Medley',
    price: 38.00,
    imageUrls: [
      'https://picsum.photos/id/1025/800/800',
      'https://picsum.photos/id/1025/800/800?grayscale'
    ],
    description: 'A rustic and charming mix of seasonal wildflowers, including daisies, lavender, and cornflowers. It brings the beauty of a meadow indoors.',
    type: 'Mixed',
    color: 'Multi-color'
  },
  {
    id: 4,
    name: 'Crimson Tulips',
    price: 42.00,
    imageUrls: [
      'https://picsum.photos/id/106/800/800',
      'https://picsum.photos/id/106/800/800?grayscale'
    ],
    description: 'A passionate and bold bunch of twenty deep red tulips. Their sleek form and rich color express deep love and affection.',
    type: 'Tulip',
    color: 'Red'
  },
  {
    id: 5,
    name: 'Lilac & Lavender',
    price: 48.00,
    imageUrls: [
      'https://picsum.photos/id/102/800/800',
      'https://picsum.photos/id/102/800/800?grayscale'
    ],
    description: 'A fragrant and soothing bouquet combining fresh lilac stems with aromatic lavender. Its calming scent is perfect for creating a relaxing atmosphere.',
    type: 'Mixed',
    color: 'Purple'
  },
  {
    id: 6,
    name: 'Golden Sunflowers',
    price: 35.00,
    imageUrls: [
      'https://picsum.photos/id/111/800/800',
      'https://picsum.photos/id/111/800/800?grayscale'
    ],
    description: 'A cheerful and bright bunch of five large sunflowers. These happy flowers are sure to bring a smile and a touch of sunshine to anyone\'s day.',
    type: 'Sunflower',
    color: 'Yellow'
  },
  {
    id: 7,
    name: 'Blush Pink Roses',
    price: 52.00,
    imageUrls: [
      'https://picsum.photos/id/1016/800/800',
      'https://picsum.photos/id/1016/800/800?grayscale'
    ],
    description: 'A delicate and romantic dozen of blush pink roses, perfect for expressing admiration and gentle emotions.',
    type: 'Rose',
    color: 'Pink'
  },
  {
    id: 8,
    name: 'Arctic White Tulips',
    price: 40.00,
    imageUrls: [
      'https://picsum.photos/id/1011/800/800',
      'https://picsum.photos/id/1011/800/800?grayscale'
    ],
    description: 'A pristine bunch of twenty crisp white tulips, symbolizing forgiveness and new beginnings.',
    type: 'Tulip',
    color: 'White'
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: 'https://picsum.photos/id/10/800/600', alt: 'Abstract floral arrangement', description: 'A study in light and shadow with delicate petals.' },
  { id: 2, src: 'https://picsum.photos/id/42/800/1200', alt: 'Single rose closeup', description: 'The intricate texture of a single, perfect rose.' },
  { id: 3, src: 'https://picsum.photos/id/75/800/600', alt: 'Bouquet in a vase', description: 'Classic elegance captured in a simple vase.' },
  { id: 4, src: 'https://picsum.photos/id/146/1200/800', alt: 'Field of wildflowers', description: 'The untamed beauty of a sun-drenched wildflower meadow.' },
  { id: 5, src: 'https://picsum.photos/id/202/800/600', alt: 'Dried flower arrangement', description: 'Everlasting beauty in a composition of dried florals.' },
  { id: 6, src: 'https://picsum.photos/id/305/800/1000', alt: 'Minimalist tulip display', description: 'A modern and clean presentation of spring tulips.' },
  { id: 7, src: 'https://picsum.photos/id/326/1200/800', alt: 'Vibrant wedding bouquet', description: 'A cascade of color perfect for a celebration.' },
  { id: 8, src: 'https://picsum.photos/id/367/800/600', alt: 'Dark and moody florals', description: 'A dramatic and atmospheric floral still life.' },
];